import { describe, expect, it, vi } from "vitest";

import { capacidadesDe, esAdministrador } from "../capacidades";

describe("capacidadesDe", () => {
  it("gives an ADMIN every capability without reading cn_permisos", async () => {
    const findMany = vi.fn();
    const caps = await capacidadesDe({ cnPermiso: { findMany } } as never, "u1", ["ADMIN"]);
    expect([...caps].sort()).toEqual(["ANOTAR", "CONFIGURAR", "CONTAR", "VER"]);
    expect(findMany).not.toHaveBeenCalled();
  });

  it("gives anyone else exactly their grants", async () => {
    const findMany = vi.fn().mockResolvedValue([{ capacidad: "VER" }]);
    const caps = await capacidadesDe({ cnPermiso: { findMany } } as never, "u2", ["OPERADOR"]);
    expect([...caps]).toEqual(["VER"]);
  });

  it("recognises the admin role only", () => {
    expect(esAdministrador(["OPERADOR", "ADMIN"])).toBe(true);
    expect(esAdministrador(["OPERADOR"])).toBe(false);
  });
});
