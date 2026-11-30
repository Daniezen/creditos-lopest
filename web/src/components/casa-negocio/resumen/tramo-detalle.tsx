"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { cnDialogRecipes } from "@/design-system/recipes/casa-negocio-libros";
import { cnResumenRecipes as r } from "@/design-system/recipes/casa-negocio";
import type { TramoVista } from "@/server/casa-negocio/vista-resumen";

import { formatMillions, formatMoney } from "../shared/format";
import { Glyph } from "../shared/glyph";

const CHEVRON = "M9 6l6 6-6 6";
const CLOSE = "M6 6l12 12M18 6L6 18";

type Orden = "saldo" | "dias";

const plural = (n: number, uno: string, varios: string) =>
  `${n} ${n === 1 ? uno : varios}`;

/**
 * One row of «Qué tan atrasada está la cartera». With loans in it, the row
 * is a button that opens their detail in a native modal `<dialog>`: who owes,
 * how much is left, what is overdue and since when, each linking to the loan.
 * Sorted by balance (the old «mayor monto») or by days late (the old «mayor
 * atraso»), which is what Reportes' «Control de riesgo» showed.
 */
export function TramoFila({
  tramo,
  swatch,
}: {
  tramo: TramoVista;
  swatch: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const [orden, setOrden] = useState<Orden>("saldo");

  useEffect(() => {
    if (abierto && !dialog.current?.open) dialog.current?.showModal();
  }, [abierto]);

  const contenido = (
    <>
      <span aria-hidden="true" className={`${r.tramoSwatch} ${swatch}`} />
      <span className={r.tramoLabel}>{tramo.label}</span>
      <span className={r.tramoCount}>
        {plural(tramo.creditos, "crédito", "créditos")}
      </span>
      <span className={r.tramoValue}>{formatMillions(tramo.saldo)}</span>
    </>
  );

  if (tramo.detalle.length === 0)
    return <li className={r.tramoRow}>{contenido}</li>;

  const titulo = `cn-tramo-${tramo.tramo}`;
  const lista = [...tramo.detalle].sort((a, b) =>
    orden === "saldo"
      ? b.saldo - a.saldo || b.diasAtraso - a.diasAtraso
      : b.diasAtraso - a.diasAtraso || b.saldo - a.saldo,
  );

  return (
    <li>
      <button
        type="button"
        aria-haspopup="dialog"
        className={r.tramoButton}
        onClick={() => setAbierto(true)}
      >
        {contenido}
        <Glyph path={CHEVRON} className={r.tramoMore} strokeWidth={2.2} />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titulo}
        className={cnDialogRecipes.dialog}
        onClose={() => setAbierto(false)}
      >
        {abierto ? (
          <div className={cnDialogRecipes.body}>
            <div className={r.detalleHead}>
              <div>
                <h2 id={titulo} className={cnDialogRecipes.title}>
                  {tramo.label}
                </h2>
                <p className={cnDialogRecipes.text}>
                  {plural(tramo.creditos, "crédito", "créditos")} ·{" "}
                  {formatMoney(tramo.saldo)} en la calle
                </p>
              </div>
              <button
                type="button"
                aria-label="Cerrar"
                className={r.detalleClose}
                onClick={() => dialog.current?.close()}
              >
                <Glyph path={CLOSE} className="size-4" strokeWidth={2.2} />
              </button>
            </div>
            <div role="group" aria-label="Ordenar" className={r.detalleSort}>
              <button
                type="button"
                aria-pressed={orden === "saldo"}
                className={r.detalleSortOption}
                onClick={() => setOrden("saldo")}
              >
                Mayor saldo
              </button>
              <button
                type="button"
                aria-pressed={orden === "dias"}
                className={r.detalleSortOption}
                onClick={() => setOrden("dias")}
              >
                Más días de atraso
              </button>
            </div>
            <ul className={r.detalleList}>
              {lista.map((c) => (
                <li key={c.creditoId}>
                  <Link
                    href={`/creditos/${c.creditoId}`}
                    className={r.detalleItem}
                  >
                    <span className={r.detalleCliente}>{c.cliente}</span>
                    <span className={r.detalleSaldo}>
                      {formatMoney(c.saldo)}
                    </span>
                    <span className={r.detalleSub}>
                      {[
                        c.codigo,
                        c.dueno,
                        c.ultimoPago
                          ? `último pago ${diaCorto(c.ultimoPago)}`
                          : "sin pagos",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                    <span
                      className={
                        c.diasAtraso > 0 ? r.detalleVencido : r.detalleSub
                      }
                    >
                      {c.diasAtraso > 0
                        ? `${formatMoney(c.vencido)} vencido · ${plural(c.diasAtraso, "día", "días")}`
                        : "al día"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </dialog>
    </li>
  );
}

/** «12/10/2026». */
function diaCorto(dia: string): string {
  const [y, m, d] = dia.split("-");
  return `${d}/${m}/${y}`;
}
