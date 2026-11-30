"use client";

import { useId, useState } from "react";

import { cambiarInicioAction } from "@/app/(casa-negocio)/_acciones/configuracion";
import { cnConfigRecipes as r } from "@/design-system/recipes/casa-negocio-configuracion";
import { NOMBRES_MES } from "@/features/casa-negocio/domain/dates";

import { useAccion } from "./use-accion";

/** «1 de diciembre de 2026». */
export function fechaLarga(dia: string): string {
  const [y, m, d] = dia.split("-").map(Number);
  return `${d} de ${NOMBRES_MES[m - 1]} de ${y}`;
}

/**
 * «Casa y Negocio empieza el…» (top of both Configuraciones). Before that day
 * every tab shows «empieza el…» and nothing can be written; from it, all of
 * the module works. Moving it earlier lets the father write down past months;
 * the opening balances of the accounts are then the balances of that day.
 * Saved on change of the date (the server refuses a later date once anything
 * is written before it).
 */
export function Inicio({ inicio, puedeConfigurar }: { inicio: string | null; puedeConfigurar: boolean }) {
  const [valor, setValor] = useState(inicio ?? "");
  const [base, setBase] = useState(inicio);
  const accion = useAccion();
  const errorId = useId();
  if (base !== inicio) {
    setBase(inicio);
    setValor(inicio ?? "");
  }
  if (!inicio) return null;

  return (
    <section aria-labelledby="cn-config-inicio" className={r.section}>
      <div className={r.sectionHead}>
        <h2 id="cn-config-inicio" className={r.sectionTitle}>
          Inicio
        </h2>
        {puedeConfigurar ? (
          <label className={r.metaLabel}>
            Casa y Negocio empieza el
            <input
              type="date"
              className={r.inicioInput}
              value={valor}
              aria-invalid={accion.error ? true : undefined}
              aria-describedby={accion.error ? errorId : undefined}
              aria-busy={accion.pendiente || undefined}
              onChange={(e) => {
                const nueva = e.target.value;
                setValor(nueva);
                if (nueva && nueva !== inicio) accion.ejecutar(() => cambiarInicioAction({ fecha: nueva }));
              }}
            />
            {accion.error ? (
              <span id={errorId} role="alert" className={r.inlineError}>
                {accion.error}
              </span>
            ) : null}
          </label>
        ) : (
          <span className={r.metaLabel}>
            Casa y Negocio empieza el<span className={r.metaValue}>{fechaLarga(inicio)}</span>
          </span>
        )}
      </div>
      <p className={r.hint}>
        Antes de ese día no se anota nada y las pestañas solo lo avisan. Los saldos iniciales de las cuentas son los de ese día; si
        lo adelantas (por ejemplo al 1 de noviembre), revisa esos saldos.
      </p>
    </section>
  );
}
