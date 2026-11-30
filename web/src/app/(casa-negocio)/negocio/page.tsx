import type { Metadata } from "next";

import { TableroModulo } from "@/components/casa-negocio/tablero/tablero-modulo";
import type { PaginaModuloProps } from "@/server/casa-negocio/pagina";

export const metadata: Metadata = { title: "Negocio" };

/** Tablero of Negocio: the month seen from this module (see `TableroModulo`). */
export default function NegocioTableroPage({ searchParams }: PaginaModuloProps) {
  return <TableroModulo searchParams={searchParams} modulo="negocio" />;
}
