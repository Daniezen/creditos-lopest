import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

import { dashboardNavigation, destinosNavegacion } from "@/config/navigation";

import {
  buildRailEntries,
  buildRailItems,
  CASA_HREF,
  CASA_NEGOCIO_HREF,
  isRailItemActive,
  NEGOCIO_HREF,
  splitMobileItems,
} from "./rail-items";

/**
 * One frame for the whole app (30-nov-2026): the dark rail and no topbar
 * wrap every authenticated page, Casa y Negocio in its `modulo` variant and
 * the rest in `app`. These checks read the app tree.
 */
const APP = join(__dirname, "..", "..", "app");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const appFiles = files(APP).filter((path) => /\.(tsx?|jsx?)$/.test(path));
const rel = (path: string) => relative(APP, path).split(sep).join("/");
const source = (path: string) => readFileSync(path, "utf8");

describe("one app frame", () => {
  it("wraps both route groups, each in its variant", () => {
    const importers = appFiles
      .filter((path) => /components\/app-shell\/app-shell/.test(source(path)))
      .map(rel)
      .sort();
    expect(importers).toEqual([
      "(casa-negocio)/layout.tsx",
      "(dashboard)/layout.tsx",
    ]);
    expect(source(join(APP, "(casa-negocio)", "layout.tsx"))).toMatch(
      /variant="modulo"/,
    );
    expect(source(join(APP, "(dashboard)", "layout.tsx"))).toMatch(
      /variant="app"/,
    );
  });

  it("has no Reportes page any more", () => {
    expect(
      appFiles
        .map(rel)
        .filter((path) => /(^|\/)(reportes|analytics)\//.test(path)),
    ).toEqual([]);
  });

  it("serves the Negocio and Casa pages from the module group, and nothing else from it", () => {
    const pages = appFiles
      .filter((path) => path.endsWith(`${sep}page.tsx`))
      .map(rel);
    const delGrupo = pages.filter((path) => path.startsWith("(casa-negocio)/"));
    expect(delGrupo.length).toBeGreaterThan(0);
    expect(
      delGrupo.every((path) =>
        /^\(casa-negocio\)\/(negocio|casa)\//.test(path),
      ),
    ).toBe(true);
    expect(
      pages.filter(
        (path) =>
          /(^|\/)(negocio|casa)\//.test(path) &&
          !path.startsWith("(casa-negocio)/"),
      ),
    ).toEqual([]);
  });

  it("guards the module with the same requireUser as the rest of the app, then casa_negocio.ver", () => {
    const layout = source(join(APP, "(casa-negocio)", "layout.tsx"));
    expect(layout).toMatch(/await requireUser\(\)/);
    expect(layout).toMatch(
      /capacidades\.has\("VER"\) \? children : <NoAccess \/>/,
    );
  });
});

describe("rail destinations", () => {
  const items = buildRailItems();

  it("are the app sidebar's, in its order, with Casa y Negocio unfolded into its two modules", () => {
    expect(items.map((item) => item.href)).toEqual(
      destinosNavegacion().map((item) => item.href),
    );
    expect(items.slice(-2).map((item) => item.href)).toEqual([
      NEGOCIO_HREF,
      CASA_HREF,
    ]);
    expect(items.some((item) => item.href === "/casa-negocio")).toBe(false);
  });

  it("use the canvas' short names and glyphs", () => {
    expect(items.map((item) => item.shortLabel)).toEqual([
      "Simulador",
      "Clientes",
      "Créditos",
      "Transferir",
      "Negocio",
      "Casa",
    ]);
    expect(items.every((item) => item.glyph)).toBe(true);
  });

  it("keep a destination added to the sidebar tomorrow, with its own icon and name", () => {
    const extra = {
      ...dashboardNavigation[0],
      href: "/nuevo",
      label: "Nuevo módulo",
    };
    const withExtra = buildRailItems([...dashboardNavigation, extra]);
    expect(withExtra.find((item) => item.href === "/nuevo")).toMatchObject({
      shortLabel: "Nuevo módulo",
      glyph: null,
    });
  });

  it("mark the active item on its page and below it, not on a prefix lookalike", () => {
    expect(isRailItemActive(CASA_HREF, "/casa")).toBe(true);
    expect(isRailItemActive(CASA_HREF, "/casa/arqueo")).toBe(true);
    expect(isRailItemActive(CASA_HREF, "/casa-negocio")).toBe(false);
    expect(isRailItemActive(NEGOCIO_HREF, "/negocio/resumen")).toBe(true);
    expect(isRailItemActive("/creditos", "/creditos-viejos")).toBe(false);
    expect(isRailItemActive("/creditos", null)).toBe(false);
  });

  it("split for the phone bar: Créditos, Negocio, Casa, Clientes; the rest in «Más»", () => {
    const { primary, more } = splitMobileItems(items);
    expect(primary.map((item) => item.shortLabel)).toEqual([
      "Créditos",
      "Negocio",
      "Casa",
      "Clientes",
    ]);
    expect(more.map((item) => item.href)).toEqual([
      "/simulador",
      "/transferencias",
    ]);
  });

  it("keep Casa y Negocio as a group in the rail, unfolding Negocio and Casa", () => {
    const entries = buildRailEntries();
    const grupo = entries.find((entry) => entry.href === CASA_NEGOCIO_HREF);
    expect(grupo?.kind).toBe("group");
    expect(
      grupo?.kind === "group" ? grupo.children.map((c) => c.shortLabel) : [],
    ).toEqual(["Negocio", "Casa"]);
    expect(
      entries
        .filter((entry) => entry.kind === "link")
        .map((entry) => entry.href),
    ).not.toContain(NEGOCIO_HREF);
  });
});

describe("app sidebar group", () => {
  it("Casa y Negocio no lleva a una página: despliega Negocio y Casa", () => {
    const grupo = dashboardNavigation.find(
      (item) => item.label === "Casa y Negocio",
    )!;
    expect(grupo.children?.map((child) => [child.label, child.href])).toEqual([
      ["Negocio", "/negocio"],
      ["Casa", "/casa"],
    ]);
    expect(destinosNavegacion().map((item) => item.href)).not.toContain(
      grupo.href,
    );
  });
});
