import { describe, expect, it } from "vitest";
import { konfigurasiSesiAdminGgs } from "./ggs-admin.server";

describe("Sesi admin GGS", () => {
  it("tidak menyimpan login melewati sesi browser", () => {
    const config = konfigurasiSesiAdminGgs("kunci-pengujian-sesi-admin-ggs");

    expect(config).not.toHaveProperty("maxAge");
    expect(config.cookie).not.toHaveProperty("maxAge");
    expect(config.cookie).not.toHaveProperty("expires");
    expect(config.cookie).toMatchObject({ httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  });
});
