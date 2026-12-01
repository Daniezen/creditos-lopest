/**
 * View models of the Casa and Negocio tabs, from a plain month read (no
 * database): equations, book grouping, fijos/sobres with their avisos,
 * running balance walked back from the account cards, «sin cuenta» rows and
 * read-only mode.
 */
import { describe, expect, it } from "vitest";

import { construirVistaCasa, fechaPorDefecto, mesesVecinos } from "../vista-casa";
import { TODAS, construirVistaNegocio } from "../vista-negocio";
import { V, cuenta, mes } from "./vistas.fixture";

describe("construirVistaCasa", () => {
  const vista = construirVistaCasa(mes());

  it("computes the casa equation: entró − fijos − variables = hoy", () => {
    expect(vista.ecuacion).toEqual({ entro: 3_400_000, fijos: 1_787_000, variables: 186_000, hoy: 1_427_000 });
  });

  it("groups the book by day, newest first, with the business retiro appearing on its own", () => {
    expect(vista.libro.map((d) => d.fecha)).toEqual(["2026-12-08", "2026-12-05", "2026-12-01"]);
    expect(vista.libro[2]).toMatchObject({ dia: 1, semana: "mar" });
    const retiro = vista.libro[2].filas[0];
    expect(retiro).toMatchObject({ clase: "retiro", nombre: "Retiro del negocio", detalle: "Bancolombia → Cuenta casa", monto: 3_000_000, editable: null });
    expect(vista.libro[1].filas.map((f) => f.nombre).sort()).toEqual(["Arriendo", "Gasolina · Tanqueo"]);
    // The detail goes with the name; the account stays as the subline.
    expect(vista.libro[1].filas.find((f) => f.nombre.startsWith("Gasolina"))?.detalle).toBe("Cuenta casa");
    expect(vista.libro[0].filas[0]).toMatchObject({ clase: "ingreso", nombre: "Regalo", monto: 400_000 });
    expect(vista.libro[0].filas[0].editable?.version).toBe(V);
  });

  it("leaves business-only movements out of the household book", () => {
    const nombres = vista.libro.flatMap((d) => d.filas.map((f) => f.nombre));
    expect(nombres).not.toContain("Gasto del negocio");
    expect(nombres).not.toContain("Traslado");
  });

  it("lists fijos as paid, overdue (with the aviso beside it), upcoming and not this month", () => {
    expect(vista.fijos.map((f) => [f.nombre, f.estado, f.detalle])).toEqual([
      ["Arriendo", "pagado", "Pagado el 5"],
      ["Seguros Bolo", "vencido", "Venció el 15"],
      ["Internet y TV", "porVenir", "Vence el 28"],
      ["SOAT Bolo", "noToca", "En agosto"],
    ]);
    expect(vista.fijos[1].avisos).toEqual([{ nivel: "problema", texto: "Seguros Bolo sin pagar desde el 15 · $ 170.000" }]);
    expect(vista.fijos[0].avisos).toEqual([]);
  });

  it("offers the unpaid fijos as chips, overdue first by due day", () => {
    expect(vista.formulario.pendientes).toEqual([
      { categoriaId: "seguros", nombre: "Seguros Bolo", pendiente: 170_000, vencido: true },
      { categoriaId: "internet", nombre: "Internet y TV", pendiente: 120_000, vencido: false },
    ]);
  });

  it("raises the envelope aviso near the cap and words the select options", () => {
    const gasolina = vista.sobres.find((s) => s.id === "gasolina")!;
    expect(gasolina).toMatchObject({ nivel: "CERCA", queda: 14_000, ancho: 93 });
    expect(gasolina.avisos[0]).toMatchObject({ nivel: "atencion" });
    expect(vista.sobres.find((s) => s.id === "mercado")!.avisos).toEqual([]);
    expect(vista.formulario.sobres.map((o) => o.etiqueta)).toEqual(["Gasolina · quedan $ 14.000", "Mercado · quedan $ 2.700.000"]);
  });

  it("honours a rule switched off in Configuración", () => {
    const apagada = construirVistaCasa(
      mes({ configuracion: { metaAsignacionCasa: null, metaAhorro: null, cuentaAhorroId: null, version: V, reglas: [{ codigo: "FIJO_VENCIDO_SIN_PAGAR", activa: false, umbral: null, version: V }] } }),
    );
    expect(apagada.fijos.find((f) => f.id === "seguros")!.avisos).toEqual([]);
  });

  it("is read-only without ANOTAR and flags the missing household account", () => {
    const lectura = construirVistaCasa(mes({ usuario: { id: "u3", nombre: "Madre", capacidades: ["VER"] } }));
    expect(lectura.puedeAnotar).toBe(false);
    const sinCuentas = construirVistaCasa(mes({ cuentas: [cuenta("banco", "Bancolombia", "NEGOCIO", 0)], movimientos: [] }));
    expect(sinCuentas.sinCuentas).toBe(true);
    expect(sinCuentas.libro).toEqual([]);
  });
});

describe("construirVistaNegocio", () => {
  const vista = construirVistaNegocio(mes());

  it("computes the business equation from interest collected", () => {
    expect(vista.ecuacion).toEqual({ intereses: 215_000, gastos: 45_000, perdidos: 0, ganancia: 170_000, aCasa: 3_000_000, reinvertido: -2_830_000 });
  });

  it("mixes automatic and manual rows, newest first", () => {
    expect(vista.libro.map((f) => [f.dia, f.origen, f.tipo])).toEqual([
      [15, "auto", "Cuota 9"],
      [14, "auto", "Préstamo entregado"],
      [12, "manual", "Traslado"],
      [11, "auto", "Cuota 4"],
      [10, "manual", "Gasto del negocio"],
      [1, "manual", "Retiro a la casa"],
    ]);
  });

  it("walks the running balance back from the month-end balances", () => {
    const saldo = Object.fromEntries(vista.libro.map((f) => [f.key, f.saldo]));
    // Rows without account move nothing and show no balance.
    expect(saldo["cobro:ev2"]).toBeNull();
    expect(saldo["desembolso:c3"]).toBeNull();
    const [, , traslado, cuota, gasto, retiro] = vista.libro;
    expect(traslado.saldo).toBe(11_000_000);
    expect(traslado).toMatchObject({ efecto: 0, montoNeutral: 500_000, efectoPorCuenta: { efectivo: -500_000, banco: 500_000 } });
    expect(cuota.saldo).toBe(11_000_000);
    expect(gasto.saldo).toBe(10_525_000);
    expect(retiro.saldo).toBe(10_570_000);
    // Per account: Bancolombia ends at 10 M, so before the traslado it had 9,5 M.
    expect(traslado.saldoPorCuenta).toEqual({ efectivo: 1_000_000, banco: 10_000_000 });
    expect(cuota.saldoPorCuenta).toEqual({ banco: 9_500_000 });
    expect(retiro.saldoPorCuenta).toEqual({ banco: 9_025_000 });
  });

  it("asks where an unassigned cobro entered and where a disbursement came from, and marks others' loans", () => {
    const cobro = vista.libro.find((f) => f.key === "cobro:ev2")!;
    expect(cobro.asignacion).toEqual({ clase: "cobro", eventoFinancieroId: "ev2", creditoId: null, version: null, pregunta: "¿Dónde entró?" });
    expect(cobro.dueno).toBe("de María");
    expect(cobro.cuentaTexto).toBe("Sin cuenta");
    const desembolso = vista.libro.find((f) => f.key === "desembolso:c3")!;
    expect(desembolso.asignacion?.pregunta).toBe("¿De dónde salió?");
    expect(vista.libro.find((f) => f.key === "cobro:ev1")!.asignacion).toBeNull();
  });

  it("shows the accounts as filters with their counting status", () => {
    expect(vista.filtros.map((f) => [f.id, f.saldo, f.detalle, f.tono])).toEqual([
      [TODAS, 11_000_000, "2 cuentas", "neutral"],
      ["banco", 10_000_000, "Sin contar hace 19 días", "atencion"],
      ["efectivo", 1_000_000, "Faltan $ 50.000", "problema"],
    ]);
  });

  it("lists every pending assignment of any month, oldest first", () => {
    const datos = mes();
    const pendientes = construirVistaNegocio({
      ...datos,
      sinCuenta: { cobros: [datos.cobros[1]], desembolsos: [datos.desembolsos[0]] },
    }).sinCuenta;
    expect(pendientes.map((p) => [p.key, p.signo])).toEqual([
      ["desembolso:c3", -1],
      ["cobro:ev2", 1],
    ]);
  });

  it("starts the picker on the account most used this month", () => {
    expect(vista.sugerida).toEqual({ cobro: "banco", desembolso: "banco" });
  });

  it("flags a month without business accounts", () => {
    const sin = construirVistaNegocio(mes({ cuentas: [cuenta("casa", "Cuenta casa", "CASA", 0)] }));
    expect(sin.sinCuentas).toBe(true);
    expect(sin.filtros).toHaveLength(1);
  });
});

describe("helpers", () => {
  it("defaults the form date to today, or the last day of a past month", () => {
    expect(fechaPorDefecto("2026-12", "2026-12-20")).toBe("2026-12-20");
    expect(fechaPorDefecto("2026-11", "2026-12-20")).toBe("2026-11-30");
  });

  it("never offers a month after the current one", () => {
    expect(mesesVecinos("2026-12", "2026-12-20")).toEqual({ anterior: "2026-11", siguiente: null });
    expect(mesesVecinos("2026-10", "2026-12-20")).toEqual({ anterior: "2026-09", siguiente: "2026-11" });
  });
});

describe("formularios antes del inicio", () => {
  it("antes del primer día no ofrecen anotar y dicen desde cuándo", () => {
    const datos = mes({ hoy: "2026-11-30" });
    for (const vista of [construirVistaCasa(datos), construirVistaNegocio(datos)]) {
      expect(vista.puedeAnotar).toBe(false);
      expect(vista.seAnotaDesde).toBe("2026-12-01");
    }
  });

  it("desde el inicio sí, y una cuenta que abre después de hoy no se ofrece", () => {
    const base = mes();
    const futura = cuenta("futura", "Futura", "CASA", 0, { fechaSaldoInicial: "2099-01-01" });
    const casa = construirVistaCasa({ ...base, cuentas: [...base.cuentas, futura] });
    expect(casa.seAnotaDesde).toBeNull();
    expect(casa.formulario.cuentas.map((c) => c.id)).not.toContain("futura");
  });
});
