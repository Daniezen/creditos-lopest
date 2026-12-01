import {
  cnCardRecipes,
  cnCasaRecipes,
} from "@/design-system/recipes/casa-negocio-libros";
import type { MovimientoAhorroVista } from "@/server/casa-negocio/vista-ahorro";

import { formatMoney } from "../shared/format";

/**
 * «Movimientos del ahorro»: every movement of the month that enters or
 * leaves the savings account (cierres, traslados, expenses paid from it),
 * newest first, so the balance in the ring can be followed line by line.
 */
export function MovimientosAhorro({
  movimientos,
  cuenta,
  nombreMes,
}: {
  movimientos: MovimientoAhorroVista[];
  cuenta: string;
  nombreMes: string;
}) {
  return (
    <section
      aria-labelledby="cn-ahorro-movimientos"
      className={cnCardRecipes.card}
    >
      <div className={cnCardRecipes.head}>
        <h2 id="cn-ahorro-movimientos" className={cnCardRecipes.title}>
          Movimientos del ahorro
        </h2>
        <span className={cnCardRecipes.hint}>
          {cuenta} · {nombreMes}
        </span>
      </div>
      {movimientos.length === 0 ? (
        <p className={cnCardRecipes.hint}>
          Nada entró ni salió del ahorro en {nombreMes}.
        </p>
      ) : (
        <ul className="m-0 list-none p-0">
          {movimientos.map((m) => (
            <li key={m.id} className={cnCasaRecipes.row}>
              <span className={cnCasaRecipes.rowSub}>
                {m.fecha.slice(8, 10)}/{m.fecha.slice(5, 7)}
              </span>
              <div className={cnCasaRecipes.rowBody}>
                <div className={cnCasaRecipes.rowName}>{m.nombre}</div>
                <div className={cnCasaRecipes.rowSub}>{m.detalle}</div>
              </div>
              <span
                className={`${cnCasaRecipes.rowAmount} ${m.monto > 0 ? cnCasaRecipes.amountIn : cnCasaRecipes.amountOut}`}
              >
                {m.monto > 0
                  ? `+${formatMoney(m.monto)}`
                  : formatMoney(m.monto)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
