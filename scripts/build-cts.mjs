import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const distDir = resolve(import.meta.dirname, "..", "dist");

// tsc only emits ESM `.d.ts`; the `require` export conditions need CJS `.d.cts`
// whose relative specifiers point at other `.d.cts` files.
const relativeSpecifier = /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]+)\.js\2/g;

// `unplugin` v3 is ESM-only; in `.d.cts` under `moduleResolution: node16`,
// type-only imports from it require an explicit `resolution-mode` attribute.
const esmOnlyTypeImport = /^(import\s+type\s+[^;]+?\bfrom\s+)(['"])(unplugin(?:\/[^'"]+)?)\2(\s*;?)$/gm;

let count = 0;

for (const entry of readdirSync(distDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".d.ts")) {
    continue;
  }

  const dtsPath = resolve(entry.parentPath, entry.name);
  const dctsName = entry.name.replace(/\.d\.ts$/, ".d.cts");
  const mapPath = `${dtsPath}.map`;

  const source = readFileSync(dtsPath, "utf8")
    .replace(relativeSpecifier, "$1$2$3.cjs$2")
    .replace(esmOnlyTypeImport, "$1$2$3$2 with { 'resolution-mode': 'import' }$4")
    .replace(/\/\/# sourceMappingURL=[^\r\n]*/, `//# sourceMappingURL=${dctsName}.map`);
  writeFileSync(resolve(entry.parentPath, dctsName), source);

  if (existsSync(mapPath)) {
    const map = JSON.parse(readFileSync(mapPath, "utf8"));
    map.file = basename(dctsName);
    writeFileSync(resolve(entry.parentPath, `${dctsName}.map`), JSON.stringify(map));
  }

  count++;
}

console.log(`Generated ${count} .d.cts files`);
