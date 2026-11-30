import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({ pathname: "/creditos" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));
vi.mock("next-auth/react", () => ({ signOut: vi.fn() }));

import { AppRail } from "./app-rail";

const user = { nombre: "Daniel", image: null, roleNames: ["Administrador"] };
const render = (pathname: string) => {
  nav.pathname = pathname;
  return renderToStaticMarkup(<AppRail user={user} version="1.0.0" />);
};

describe("app rail", () => {
  it("has a «+» for Crear, closed, and no section titles", () => {
    const html = render("/creditos");
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*aria-label="Crear"/);
    expect(html).not.toContain(">Navegación<");
    expect(html).not.toContain(">Crear<");
    // The quick actions live in the menu, not in the rail.
    expect(html).not.toContain('href="/creditos/nuevo"');
  });

  it("shows Casa y Negocio as one item, named after the module you are in", () => {
    expect(render("/creditos")).toContain("Casa y Negocio</span>");
    const enCasa = render("/casa/movimientos");
    expect(enCasa).toContain('aria-label="Casa y Negocio: Casa"');
    expect(enCasa).not.toContain('href="/negocio"');
  });
});
