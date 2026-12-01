"use client";

import { useState } from "react";

import { anotarMovimientoAction } from "@/app/(casa-negocio)/_acciones/casa";
import {
  cnCardRecipes,
  cnFormRecipes,
} from "@/design-system/recipes/casa-negocio-libros";
import type { VistaCasa } from "@/server/casa-negocio/vista-casa";

import { formatMoney } from "../shared/format";
import { Notice } from "../shared/notice";
import { avisoSinSaldo } from "./aviso-salida";
import {
  CampoFecha,
  CampoMonto,
  CampoSelect,
  CampoTexto,
  EstadoLinea,
  useEnvio,
  type Opcion,
} from "./campos";
import { formaDe, montoInicial, montoNumero, payloadDe } from "./formas";

type TipoCasa = "GASTO_FIJO" | "GASTO_VARIABLE" | "INGRESO_CASA" | "TRASLADO";

const TIPOS: { id: TipoCasa; label: string }[] = [
  { id: "GASTO_FIJO", label: "Fijo" },
  { id: "GASTO_VARIABLE", label: "Variable" },
  { id: "INGRESO_CASA", label: "Ingreso" },
  { id: "TRASLADO", label: "Traslado" },
];

export interface AnotarCasaProps {
  formulario: VistaCasa["formulario"];
  /** Today: no movement may be dated after it. */
  hoy: string;
  /** Fixed expense to start on (the «Pagar» link of a month mark: `?categoria=`). */
  fijoInicial?: string;
}

/**
 * «Anotar en la casa» (`Casa.dc.html`): Fijo / Variable / Ingreso, then the
 * fields in the canvas order (what, amount, account, date) and «Anotar»
 * bottom right.
 *
 * UNPAID FIJOS. They lead the «Gasto fijo» list, under «Sin pagar este mes»
 * (what is still owed pre-fills «Monto»), and the first one is chosen on open; the ones
 * already paid follow under «Ya pagados». One select instead of a row of
 * chips (the father found the chips noisy, 30-nov-2026): the list stays one
 * control on a phone and the form's height does not depend on how many
 * fijos are pending.
 */
export function AnotarCasa({ formulario, hoy, fijoInicial }: AnotarCasaProps) {
  const inicial =
    formulario.pendientes.find((p) => p.categoriaId === fijoInicial) ??
    formulario.pendientes[0];
  const [tipo, setTipo] = useState<TipoCasa>("GASTO_FIJO");
  const [categoriaId, setCategoriaId] = useState(
    inicial?.categoriaId ?? formulario.fijos[0]?.id ?? "",
  );
  const [monto, setMonto] = useState(
    inicial ? montoInicial(inicial.pendiente) : "",
  );
  const [cuentaId, setCuentaId] = useState(formulario.cuentas[0]?.id ?? "");
  // Traslado only: where the money lands (another household account).
  const [destinoId, setDestinoId] = useState(formulario.cuentas[1]?.id ?? "");
  const [fecha, setFecha] = useState(formulario.fechaPorDefecto);
  const [nota, setNota] = useState("");
  const { pendiente, estado, enviar, limpiarCampo, reiniciar, formRef } =
    useEnvio<{ saldoOrigenDespues: number | null }>();

  const forma = formaDe(tipo, "CASA");
  const destinos = formulario.cuentas.filter((c) => c.id !== cuentaId);
  const opciones =
    tipo === "GASTO_FIJO"
      ? opcionesFijos(formulario)
      : formulario.sobres.map((o) => ({ value: o.id, label: o.etiqueta }));
  const totalPendiente = formulario.pendientes.reduce(
    (suma, p) => suma + p.pendiente,
    0,
  );
  const cuenta = formulario.cuentas.find((c) => c.id === cuentaId);
  const aviso =
    formulario.avisoSinSaldo && forma.sale
      ? avisoSinSaldo(cuenta, montoNumero(monto))
      : null;
  const e = estado.campos;

  function cambiarTipo(nuevo: TipoCasa) {
    setTipo(nuevo);
    reiniciar();
    if (nuevo === "GASTO_FIJO") {
      const p = formulario.pendientes[0];
      setCategoriaId(p?.categoriaId ?? formulario.fijos[0]?.id ?? "");
      setMonto(p ? montoInicial(p.pendiente) : "");
    } else {
      setCategoriaId(
        nuevo === "GASTO_VARIABLE" ? (formulario.sobres[0]?.id ?? "") : "",
      );
      setMonto("");
    }
  }

  function elegirCategoria(id: string) {
    setCategoriaId(id);
    limpiarCampo("categoriaId");
    if (tipo !== "GASTO_FIJO") return;
    const pend = formulario.pendientes.find((p) => p.categoriaId === id);
    const fijo = formulario.fijos.find((f) => f.id === id);
    const sugerido = pend?.pendiente ?? fijo?.monto ?? null;
    if (sugerido) setMonto(montoInicial(sugerido));
  }

  function anotar(ev: React.FormEvent) {
    ev.preventDefault();
    const valores = {
      tipo,
      fecha,
      monto,
      cuentaOrigenId: cuentaId,
      cuentaDestinoId: tipo === "TRASLADO" ? destinoId : cuentaId,
      categoriaId,
      nota,
    };
    enviar(
      (operationKey) =>
        anotarMovimientoAction({ operationKey, ...payloadDe(valores) }),
      () => {
        setMonto("");
        setNota("");
      },
    );
  }

  return (
    <section aria-labelledby="anotar-casa" className={cnCardRecipes.card}>
      <form ref={formRef} onSubmit={anotar} noValidate className="contents">
        <div className={cnCardRecipes.head}>
          <h2 id="anotar-casa" className={cnCardRecipes.title}>
            Anotar en la casa
          </h2>
          <div
            role="group"
            aria-label="Tipo"
            className={cnFormRecipes.segmented}
          >
            {TIPOS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tipo === t.id}
                className={`${cnFormRecipes.segment} ${cnFormRecipes.segmentCasa}`}
                onClick={() => cambiarTipo(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tipo === "GASTO_FIJO" ? (
          <p className={cnCardRecipes.hint}>
            {formulario.pendientes.length === 0
              ? "Todos los fijos del mes están pagados."
              : `${formulario.pendientes.length === 1 ? "1 fijo sin pagar" : `${formulario.pendientes.length} fijos sin pagar`} este mes · ${formatMoney(totalPendiente)}`}
          </p>
        ) : null}

        <div className={cnFormRecipes.fields}>
          {forma.categoria ? (
            <CampoSelect
              label={forma.categoria.label}
              name="categoriaId"
              value={categoriaId}
              onChange={elegirCategoria}
              opciones={opciones}
              vacio={
                opciones.length === 0 ? "No hay gastos configurados" : undefined
              }
              error={e.categoriaId}
            />
          ) : tipo === "TRASLADO" ? null : (
            <CampoTexto
              label={forma.nota!.label}
              name="nota"
              value={nota}
              onChange={(v) => {
                setNota(v);
                limpiarCampo("nota");
              }}
              placeholder={forma.nota!.placeholder}
              sugerencias={forma.nota!.sugerencias}
              error={e.nota}
            />
          )}
          <CampoMonto
            value={monto}
            onChange={(v) => {
              setMonto(v);
              limpiarCampo("monto");
            }}
            error={e.monto}
          />
          <CampoSelect
            label={(forma.origen ?? forma.destino)!.label}
            name="cuenta"
            value={cuentaId}
            onChange={(id) => {
              setCuentaId(id);
              // A traslado cannot land where it left: move the destination away.
              if (id === destinoId)
                setDestinoId(
                  formulario.cuentas.find((c) => c.id !== id)?.id ?? "",
                );
            }}
            opciones={formulario.cuentas.map((c) => ({
              value: c.id,
              label: c.nombre,
            }))}
            error={
              e.cuentaOrigenId ||
              (tipo === "TRASLADO" ? undefined : e.cuentaDestinoId)
            }
          />
          {tipo === "TRASLADO" ? (
            <CampoSelect
              label={forma.destino!.label}
              name="cuentaDestino"
              value={destinoId}
              onChange={setDestinoId}
              opciones={destinos.map((c) => ({ value: c.id, label: c.nombre }))}
              vacio={
                destinos.length === 0
                  ? "Hace falta otra cuenta de la casa"
                  : undefined
              }
              error={e.cuentaDestinoId}
            />
          ) : null}
          <CampoFecha
            value={fecha}
            onChange={(v) => {
              setFecha(v);
              limpiarCampo("fecha");
            }}
            hoy={hoy}
            desde={cuenta?.desde}
            error={e.fecha}
          />
          {forma.nota && (forma.categoria || tipo === "TRASLADO") ? (
            // «Detalle» of an expense (luces, árbol…) or the traslado's note.
            <CampoTexto
              label={forma.nota.label}
              name="nota"
              value={nota}
              onChange={(v) => {
                setNota(v);
                limpiarCampo("nota");
              }}
              placeholder={forma.nota.placeholder}
              error={e.nota}
            />
          ) : null}
        </div>

        {aviso ? <Notice level="problema">{aviso}</Notice> : null}

        <div className={cnFormRecipes.footer}>
          <EstadoLinea estado={estado} />
          <button
            type="submit"
            className={cnFormRecipes.submit}
            disabled={pendiente}
            aria-busy={pendiente}
          >
            {pendiente ? "Anotando…" : "Anotar"}
          </button>
        </div>
      </form>
    </section>
  );
}

/**
 * «Gasto fijo» options: unpaid ones first («vencido» once their day
 * passed), then the paid ones.
 */
function opcionesFijos(formulario: AnotarCasaProps["formulario"]): Opcion[] {
  const pendientes = new Map(
    formulario.pendientes.map((p) => [p.categoriaId, p]),
  );
  const sinPagar: Opcion[] = formulario.pendientes.map((p) => ({
    value: p.categoriaId,
    // Short on purpose: the select is a quarter of the row and the amount
    // already fills «Monto».
    label: p.vencido ? `${p.nombre} · vencido` : p.nombre,
    grupo: "Sin pagar este mes",
  }));
  const pagados: Opcion[] = formulario.fijos
    .filter((f) => !pendientes.has(f.id))
    .map((f) => ({
      value: f.id,
      label: f.etiqueta,
      grupo: sinPagar.length > 0 ? "Ya pagados" : undefined,
    }));
  return [...sinPagar, ...pagados];
}
