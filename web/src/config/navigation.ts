import {
  ArrowRightLeft,
  BarChart3,
  Calculator,
  Briefcase,
  CreditCard,
  House,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/**
 * Configuración central de navegación del dashboard.
 *
 * Regla:
 * - El sidebar contiene módulos principales.
 * - Las reglas de autorización viven en las rutas/acciones de servidor.
 * - Transferencias se muestra como módulo; usuarios sin permiso quedan
 *   bloqueados por el guard de /transferencias.
 * - Casa y Negocio es un grupo: no lleva a ninguna página, despliega sus dos
 *   módulos (Negocio y Casa), que siguen conectados por debajo. Su layout
 *   exige `casa_negocio.ver` y, sin ella, muestra «sin acceso».
 */
export interface DashboardNavItem {
  label: string;
  href: string;
  description?: string;
  disabled?: boolean;
  icon: LucideIcon;
  /**
   * A group: the item only unfolds these destinations and is not a link
   * itself (its `href` is just its key).
   */
  children?: DashboardNavItem[];
}

export const dashboardNavigation: DashboardNavItem[] = [
  {
    label: "Simulador de créditos",
    href: "/simulador",
    description: "Cronogramas, intereses, capital y saldo proyectado.",
    icon: Calculator,
  },
  {
    label: "Clientes",
    href: "/clientes",
    description: "Perfiles, contacto y documentos.",
    icon: Users,
  },
  {
    label: "Créditos",
    href: "/creditos",
    description: "Biblioteca y gestión de créditos.",
    icon: CreditCard,
  },
  {
    label: "Transferencias",
    href: "/transferencias",
    description: "Mover clientes completos o créditos individuales entre cuentas.",
    icon: ArrowRightLeft,
  },
  {
    label: "Reportes",
    href: "/reportes",
    description: "Panel de reportes e indicadores financieros.",
    icon: BarChart3,
  },
  {
    label: "Casa y Negocio",
    href: "/casa-negocio",
    description: "La plata del negocio y de la casa, mes a mes.",
    icon: Wallet,
    children: [
      { label: "Negocio", href: "/negocio", description: "Ganancia, cobros, cuentas y arqueo del negocio.", icon: Briefcase },
      { label: "Casa", href: "/casa", description: "Gastos, sobres, ahorro y arqueo de la casa.", icon: House },
    ],
  },
];

/** Every real destination, groups unfolded, in sidebar order. */
export function destinosNavegacion(items: readonly DashboardNavItem[] = dashboardNavigation): DashboardNavItem[] {
  return items.flatMap((item) => (item.children ? item.children : [item]));
}

/** A destination is active on its own page and on any page below it. */
export function esDestinoActivo(href: string, pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
