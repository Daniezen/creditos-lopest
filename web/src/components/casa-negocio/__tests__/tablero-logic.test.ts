import { describe, expect, it } from "vitest";

import { demoTablero } from "../fixtures/canvas-noviembre";
import { QUICK_ENTRY_KINDS, quickEntryFields } from "../header/quick-entry";
import {
  CASA_NEGOCIO_TABS,
  MODULOS_CN,
  gruposDe,
  moduloDe,
} from "../header/tabs";
import { formatMoney } from "../shared/format";
import { calendarCells } from "../tablero/calendar-grid";
import { envelopeFillPct, envelopeState } from "../tablero/envelope-state";
import { moneyPathSteps } from "../tablero/money-path-geometry";
import type { QuickEntryOptions } from "../types";

describe("formatMoney / formatMoney", () => {
  it("writes pesos as the canvas does, with a true minus sign", () => {
    expect(formatMoney(1_787_000)).toBe("$ 1.787.000");
    expect(formatMoney(-1_499_000)).toBe("−$ 1.499.000");
    expect(formatMoney(0)).toBe("$ 0");
    expect(formatMoney(6_240_000)).toBe("$ 6.240.000");
    expect(formatMoney(1_735_912.5)).toBe("$ 1.735.912,50");
    expect(formatMoney(186_400_000)).toBe("$ 186.400.000");
  });
});

describe("calendarCells", () => {
  it("starts November 2026 (a Sunday) after six blanks and keeps whole weeks", () => {
    const cells = calendarCells(2026, 11);
    expect(cells.slice(0, 7)).toEqual([null, null, null, null, null, null, 1]);
    expect(cells.filter((cell) => cell !== null)).toHaveLength(30);
    expect(cells.length % 7).toBe(0);
    expect(cells.includes(30)).toBe(true);
  });

  it("handles a month that starts on Monday and a leap February", () => {
    expect(calendarCells(2027, 2)[0]).toBe(1);
    expect(calendarCells(2028, 2).filter(Boolean)).toHaveLength(29);
  });
});

describe("envelopeState", () => {
  it("is fine below the threshold, near from 90 % and past over the cap", () => {
    expect(envelopeState(1_210_000, 2_700_000)).toBe("ok");
    expect(envelopeState(186_000, 200_000)).toBe("cerca");
    expect(envelopeState(200_000, 200_000)).toBe("cerca");
    expect(envelopeState(72_000, 50_000)).toBe("pasado");
    expect(envelopeState(80, 100, 0.8)).toBe("cerca");
  });

  it("treats a zero cap sensibly and never overflows the bar", () => {
    expect(envelopeState(0, 0)).toBe("ok");
    expect(envelopeState(1, 0)).toBe("pasado");
    expect(envelopeFillPct(72_000, 50_000)).toBe(100);
    expect(envelopeFillPct(312_000, 470_000)).toBe(66);
  });
});

describe("moneyPathSteps", () => {
  const steps = moneyPathSteps(demoTablero.moneyPath);
  const base = 16_040_000;

  it("totals the canvas month", () => {
    expect(steps.map((step) => step.total)).toEqual([base, base, 5_500_000]);
    expect(steps[1].note).toBe("Incluye gastos por $ 180.000");
  });

  it("puts step 3 right under «A la casa», as wide as it, with the teal arrow at its centre", () => {
    const beforeHouse = (3_000_000 + 180_000) / base;
    expect(steps[2].offsetPct).toBeCloseTo(beforeHouse * 100, 6);
    expect(steps[2].widthPct).toBeCloseTo((5_500_000 / base) * 100, 6);
    expect(steps[1].arrow).toEqual({
      atPct: expect.closeTo((beforeHouse + 2_750_000 / base) * 100, 6),
      tone: "casa",
    });
  });

  it("captions only parts of at least 5 % and drops empty ones", () => {
    const gastos = steps[1].parts.find((part) => part.key === "gastos");
    expect(gastos?.showLabel).toBe(false);
    expect(steps[2].parts.map((part) => [part.key, part.showLabel])).toEqual([
      ["fijos", true],
      ["variables", true],
      ["sobra", true],
    ]);
    const noExpenses = moneyPathSteps({
      ...demoTablero.moneyPath,
      left: { ...demoTablero.moneyPath.left, expenses: 0 },
    });
    expect(noExpenses[1].parts.map((part) => part.key)).not.toContain("gastos");
    expect(noExpenses[1].note).toBeUndefined();
  });

  it("flags an overspent house and widens step 3 to what was used", () => {
    const over = moneyPathSteps({
      ...demoTablero.moneyPath,
      house: { fixed: 4_000_000, variable: 2_000_000, surplus: -500_000 },
    });
    expect(over[2]).toMatchObject({
      note: "Faltaron $ 500.000",
      noteTone: "problem",
    });
    expect(over[2].widthPct).toBeCloseTo((6_000_000 / base) * 100, 6);
    expect(over[2].parts.map((part) => part.key)).toEqual([
      "fijos",
      "variables",
    ]);
  });
});

describe("quick entry", () => {
  const o = (prefix: string) => [
    { value: `${prefix}-1`, label: `${prefix} 1` },
  ];
  const options: QuickEntryOptions = {
    categoriasCasa: o("cat"),
    origenesIngresoCasa: o("ing"),
    conceptosNegocio: o("con"),
    origenesAporte: o("apo"),
    cuentasNegocio: o("neg"),
    cuentasCasa: o("casa"),
    cuentasTodas: o("todas"),
    saldos: {},
    nombresCuenta: {},
    avisoSinSaldo: true,
  };

  it("offers the six movement types of the spec", () => {
    expect(QUICK_ENTRY_KINDS.map((def) => def.label)).toEqual([
      "Gasto de la casa",
      "Ingreso de la casa",
      "Gasto del negocio",
      "Aporte",
      "A la casa",
      "Traslado",
    ]);
  });

  it("draws each type's two fields from the right lists", () => {
    const sources = Object.fromEntries(
      QUICK_ENTRY_KINDS.map(({ kind }) => [
        kind,
        quickEntryFields(kind, options).map(
          (f) => `${f.name}:${f.options[0].value}`,
        ),
      ]),
    );
    expect(sources).toEqual({
      gastoCasa: ["categoria:cat-1", "cuentaOrigen:casa-1"],
      ingresoCasa: ["origen:ing-1", "cuentaDestino:casa-1"],
      gastoNegocio: ["concepto:con-1", "cuentaOrigen:neg-1"],
      aporte: ["origen:apo-1", "cuentaDestino:neg-1"],
      retiro: ["cuentaOrigen:neg-1", "cuentaDestino:casa-1"],
      traslado: ["cuentaOrigen:todas-1", "cuentaDestino:todas-1"],
    });
  });
});

describe("tabs", () => {
  const etiquetas = (modulo: keyof typeof MODULOS_CN) =>
    MODULOS_CN[modulo].grupos.map((group) => group.map((tab) => tab.label));

  it("each module keeps the canvas grouping: to look │ to write down │ Configuración", () => {
    expect(etiquetas("negocio")).toEqual([
      ["Tablero", "Resumen"],
      ["Movimientos", "Arqueo"],
      ["Configuración"],
    ]);
    expect(etiquetas("casa")).toEqual([
      ["Tablero"],
      ["Movimientos", "Ahorro", "Arqueo"],
      ["Configuración"],
    ]);
    expect(
      CASA_NEGOCIO_TABS.filter((tab) => tab.identity).map(
        (tab) => tab.identity,
      ),
    ).toEqual(["negocio", "casa", "ahorro"]);
  });

  it("a tab id is its path, and its module is the first segment", () => {
    for (const tab of CASA_NEGOCIO_TABS) expect(tab.href).toBe(`/${tab.id}`);
    expect(moduloDe("casa/ahorro")).toBe("casa");
    expect(moduloDe("negocio")).toBe("negocio");
    expect(gruposDe("casa/arqueo")).toBe(MODULOS_CN.casa.grupos);
  });
});
