// Rewrites modern CSS (cascade layers, oklch, color-mix, nesting) so older phone browsers render the layout.
import postcss from "postcss";
import cascadeLayers from "@csstools/postcss-cascade-layers";
import { transform } from "lightningcss";

const targets = { chrome: 79 << 16, safari: 13 << 16, firefox: 78 << 16, samsung: 12 << 16 };

export async function legacyCss(css, filename = "style.css") {
  const unlayered = (await postcss([cascadeLayers()]).process(css, { from: undefined })).css;
  return transform({ filename, code: Buffer.from(unlayered), minify: true, targets }).code.toString();
}

// CLI: node scripts/legacy-css.mjs file.css [...]
if (import.meta.url === `file://${process.argv[1]}`) {
  const { readFile, writeFile } = await import("node:fs/promises");
  for (const f of process.argv.slice(2)) {
    await writeFile(f, await legacyCss(await readFile(f, "utf8"), f));
    console.log("legacy css:", f);
  }
}
