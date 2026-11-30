import { CreditCard, UserPlus, type LucideIcon } from "lucide-react";

import {
  dashboardNavigation,
  destinosNavegacion,
  esDestinoActivo,
  type DashboardNavItem,
} from "@/config/navigation";

/**
 * Destinations of the app rail (`Sidebar.dc.html`) and of the phone bottom
 * bar (`TableroMovil.dc.html`), the one navigation of the whole app since
 * 30-nov-2026 (the white sidebar and the topbar are gone).
 *
 * SOURCE OF TRUTH. The destinations and their order are `config/navigation.ts`.
 * This file only adds the rail's short label and the canvas glyph for each
 * href. A module added there tomorrow appears here with its own lucide icon
 * and full label until it gets a canvas glyph, so nothing can drift.
 *
 * GROUPS. «Casa y Negocio» is a group in `config/navigation.ts`: the rail
 * draws it as one item that opens a menu beside the rail with Negocio and
 * Casa. The phone bar has room for both, so there the group is unfolded
 * into its two modules.
 *
 * Authorization is not decided here: every destination keeps its own server
 * guard.
 */

/** The group key of Casa y Negocio (not a page). */
export const CASA_NEGOCIO_HREF = "/casa-negocio";
export const NEGOCIO_HREF = "/negocio";
export const CASA_HREF = "/casa";

export interface RailItem {
  href: string;
  /** Full name, for assistive technology and tooltips. */
  label: string;
  /** Name under the icon (the canvas uses short words). */
  shortLabel: string;
  /** Canvas glyph (24×24, stroke), or null to draw `icon` instead. */
  glyph: string | null;
  icon: LucideIcon;
  /** One line under the name in a rail menu (the modules of a group). */
  description?: string;
}

/** A rail entry: a destination, or a group that unfolds its destinations. */
export type RailEntry =
  | (RailItem & { kind: "link" })
  | (RailItem & { kind: "group"; children: RailItem[] });

/** Canvas glyphs and short labels by href, copied from `Sidebar.dc.html`. */
const CANVAS: Record<string, { shortLabel: string; glyph: string }> = {
  "/simulador": {
    shortLabel: "Simulador",
    glyph:
      "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2",
  },
  "/clientes": {
    shortLabel: "Clientes",
    glyph:
      "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 19v-1a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8",
  },
  "/creditos": {
    shortLabel: "Créditos",
    glyph:
      "M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 10v4M18 10v4",
  },
  "/transferencias": {
    shortLabel: "Transferir",
    glyph: "M7 7h13l-3-3M17 17H4l3 3",
  },
  [CASA_NEGOCIO_HREF]: {
    shortLabel: "Casa y Negocio",
    glyph:
      "M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7zM4 7l11-3v3M16 13.5h.01",
  },
  [NEGOCIO_HREF]: {
    shortLabel: "Negocio",
    glyph: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  },
  [CASA_HREF]: {
    shortLabel: "Casa",
    glyph: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M10 21v-6h4v6",
  },
};

/** Glyph of the «Más» entry of the phone bar and of sign-out. */
export const MORE_GLYPH = "M5 12h.01M12 12h.01M19 12h.01";
export const SIGN_OUT_GLYPH =
  "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9";

/** «Crear»: the quick actions behind the rail's «+» (and atop the phone's «Más»). */
export const CREATE_ITEMS: readonly RailItem[] = [
  {
    href: "/creditos/nuevo",
    label: "Nuevo crédito",
    shortLabel: "Crédito",
    glyph: null,
    icon: CreditCard,
  },
  {
    href: "/clientes/nuevo",
    label: "Nuevo cliente",
    shortLabel: "Cliente",
    glyph: null,
    icon: UserPlus,
  },
];

function toRailItem(item: DashboardNavItem): RailItem {
  const canvas = CANVAS[item.href];
  return {
    href: item.href,
    label: item.label,
    shortLabel: canvas?.shortLabel ?? item.label,
    glyph: canvas?.glyph ?? null,
    icon: item.icon,
    description: item.description,
  };
}

/** Rail entries: the app navigation, in its order, groups kept as groups. */
export function buildRailEntries(
  navigation: readonly DashboardNavItem[] = dashboardNavigation,
): RailEntry[] {
  return navigation
    .filter((item) => !item.disabled)
    .map((item): RailEntry =>
      item.children
        ? {
            ...toRailItem(item),
            kind: "group",
            children: item.children.filter((c) => !c.disabled).map(toRailItem),
          }
        : { ...toRailItem(item), kind: "link" },
    );
}

/** Every destination, groups unfolded (the phone bar and its «Más» sheet). */
export function buildRailItems(
  navigation: readonly DashboardNavItem[] = dashboardNavigation,
): RailItem[] {
  return destinosNavegacion(navigation)
    .filter((item) => !item.disabled)
    .map(toRailItem);
}

/** An item is active on its own page and on any page below it. */
export function isRailItemActive(
  href: string,
  pathname: string | null,
): boolean {
  return esDestinoActivo(href, pathname);
}

/**
 * A «Crear» action is the active page only on its own form; the list it
 * belongs to («Créditos») stays the active destination too.
 */
export function isCreateItemActive(
  href: string,
  pathname: string | null,
): boolean {
  return Boolean(pathname?.startsWith(href));
}

/**
 * The phone bar shows four destinations plus «Más» (`TableroMovil.dc.html`):
 * Créditos, Negocio, Casa and Clientes; everything else goes into «Más».
 */
const MOBILE_PRIMARY: readonly string[] = [
  "/creditos",
  NEGOCIO_HREF,
  CASA_HREF,
  "/clientes",
];

export function splitMobileItems(items: readonly RailItem[]): {
  primary: RailItem[];
  more: RailItem[];
} {
  const primary = MOBILE_PRIMARY.map((href) =>
    items.find((item) => item.href === href),
  ).filter((item): item is RailItem => Boolean(item));
  const more = items.filter((item) => !MOBILE_PRIMARY.includes(item.href));
  return { primary, more };
}
