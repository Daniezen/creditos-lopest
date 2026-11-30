"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Section {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

/**
 * Title of a page outside Casa y Negocio, now that the topbar is gone: the
 * back arrow (on detail and form pages), the page name as its `h1` and one
 * line saying what it is for. It scrolls with the page instead of sitting in
 * a bar, and the account moved to the rail's avatar.
 *
 * Pages that draw their own `h1` (Novedades) get nothing here.
 */
export function PageHeading() {
  const section = sectionOf(usePathname() ?? "");
  if (!section) return null;

  return (
    <header className="flex items-center gap-3 px-4 pt-6 sm:px-6 lg:px-10">
      {section.backHref ? (
        <Link
          href={section.backHref}
          aria-label={section.backLabel ?? "Volver"}
          title={section.backLabel ?? "Volver"}
          className="inline-flex size-10 flex-none items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-primary)] text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus-soft)]"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
      ) : null}
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-[var(--font-weight-heading)] tracking-tight text-[var(--color-text-primary)]">
          {section.title}
        </h1>
        <p className="truncate text-sm text-[var(--color-text-secondary)]">
          {section.description}
        </p>
      </div>
    </header>
  );
}

/** The old topbar's titles, by path. */
export function sectionOf(pathname: string): Section | null {
  const clientEdit = pathname.match(/^\/clientes\/([^/]+)\/editar/);
  if (clientEdit)
    return {
      title: "Editar cliente",
      description: "Actualiza la información principal y de contacto.",
      backHref: `/clientes/${clientEdit[1]}`,
      backLabel: "Volver al cliente",
    };
  if (pathname.startsWith("/clientes/nuevo"))
    return {
      title: "Nuevo cliente",
      description: "Registra un cliente y su información principal.",
      backHref: "/clientes",
      backLabel: "Volver a clientes",
    };
  if (/^\/clientes\/[^/]+$/.test(pathname))
    return {
      title: "Detalle del cliente",
      description: "Información, cartera y documentos asociados.",
      backHref: "/clientes",
      backLabel: "Volver a clientes",
    };
  const creditEdit = pathname.match(/^\/creditos\/([^/]+)\/editar/);
  if (creditEdit)
    return {
      title: "Editar crédito",
      description: "Ajusta la información permitida del crédito.",
      backHref: `/creditos/${creditEdit[1]}`,
      backLabel: "Volver al crédito",
    };
  if (pathname.startsWith("/creditos/nuevo"))
    return {
      title: "Nuevo crédito",
      description: "Define las condiciones y el cronograma inicial.",
      backHref: "/creditos",
      backLabel: "Volver a créditos",
    };
  if (/^\/creditos\/[^/]+$/.test(pathname))
    return {
      title: "Detalle del crédito",
      description: "Consulta cronograma, pagos, abonos y movimientos.",
      backHref: "/creditos",
      backLabel: "Volver a créditos",
    };
  if (pathname.startsWith("/transferencias"))
    return {
      title: "Transferencias de cartera",
      description: "Mueve clientes o créditos entre cuentas autorizadas.",
    };
  if (pathname.startsWith("/creditos"))
    return {
      title: "Créditos",
      description: "Consulta y administra la cartera de créditos.",
    };
  if (pathname.startsWith("/clientes"))
    return {
      title: "Clientes",
      description: "Gestiona clientes, contacto y cartera asociada.",
    };
  if (pathname.startsWith("/simulador"))
    return {
      title: "Simulador",
      description: "Evalúa condiciones y cronogramas de crédito.",
    };
  return null;
}
