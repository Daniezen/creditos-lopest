import {
  cnShellRecipes as r,
  cnSkipLinkRecipes,
} from "@/design-system/recipes/casa-negocio";

import { AppBottomNav } from "./app-bottom-nav";
import { AppRail } from "./app-rail";
import { PageHeading } from "./page-heading";
import type { ModuleUser } from "./user-avatar";

interface AppShellProps {
  children: React.ReactNode;
  user: ModuleUser;
  version: string | null;
  /**
   * `modulo`: Casa y Negocio (lienzo ground, centred column; each tab draws
   * its own header). `app`: every other page (app canvas, the page keeps its
   * own padding, a page title where the topbar used to be).
   */
  variant: "modulo" | "app";
}

/**
 * Frame of the whole app (`Main.dc.html`): dark folded rail on the left from
 * 768 px, dark bottom bar below it, and no topbar. Landmarks: the rail (`nav`,
 * from 768 px), `main`, the bottom bar (`nav`, below 768 px; only one of the
 * two navigations is ever displayed), and a skip link to `main` as the first
 * Tab stop. Server component; the navigations and the page title are client
 * islands.
 */
export function AppShell({ children, user, version, variant }: AppShellProps) {
  const modulo = variant === "modulo";
  return (
    <div className={modulo ? r.root : r.rootApp}>
      {/* First Tab stop: past the rail straight to the page. */}
      <a href="#contenido" className={cnSkipLinkRecipes.link}>
        Saltar al contenido
      </a>
      <AppRail user={user} version={version} />
      <main
        id="contenido"
        tabIndex={-1}
        className={modulo ? r.main : r.mainApp}
      >
        {modulo ? (
          <div className={r.column}>{children}</div>
        ) : (
          <>
            <PageHeading />
            {children}
          </>
        )}
      </main>
      <AppBottomNav version={version} />
    </div>
  );
}
