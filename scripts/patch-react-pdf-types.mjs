import { readFileSync, writeFileSync } from "node:fs";

const dependencyDir = new URL("../node_modules/@react-pdf/", import.meta.url);

function manifest(name, expectedVersion) {
  const path = new URL(`${name}/package.json`, dependencyDir);
  const data = JSON.parse(readFileSync(path, "utf8"));
  if (data.version !== expectedVersion) {
    throw new Error(
      `Periksa patch deklarasi @react-pdf/${name}@${data.version}.`,
    );
  }
  return { path, data };
}

const renderer = manifest("renderer", "4.9.2");
manifest("types", "2.15.0");

const rendererTypes = new URL("renderer/lib/react-pdf.d.ts", dependencyDir);
const declaration = readFileSync(rendererTypes, "utf8");
if (!declaration.includes("export = ReactPDF;")) {
  throw new Error("Format deklarasi renderer berubah. Periksa patch.");
}

// Deklarasi dengan `export =` memakai format CJS meski runtime-nya ESM.
const declarationPath = "./lib/react-pdf.d.cts";
writeFileSync(new URL(declarationPath, renderer.path), declaration);
if (renderer.data.types !== declarationPath) {
  renderer.data.types = declarationPath;
  writeFileSync(renderer.path, `${JSON.stringify(renderer.data, null, 2)}\n`);
}

const primitiveSource = new URL("primitives/lib/index.d.ts", dependencyDir);
const literals = new Map(
  Array.from(
    readFileSync(primitiveSource, "utf8").matchAll(
      /^declare const (\w+) = ("[^"]+");$/gm,
    ),
    ([, name, literal]) => [name, literal],
  ),
);
const primitiveTypes = new URL("types/primitive.d.ts", dependencyDir);
const primitiveDeclaration = readFileSync(primitiveTypes, "utf8");

// isolatedModules memerlukan literal string di anggota enum deklarasi.
const corrected = primitiveDeclaration
  .replace(/^import \* as P from '@react-pdf\/primitives';\n\n/, "")
  .replace(/P\.(\w+)/g, (_, name) => {
    const literal = literals.get(name);
    if (!literal) throw new Error(`Literal Primitive.${name} tidak ditemukan.`);
    return literal;
  });

if (corrected !== primitiveDeclaration)
  writeFileSync(primitiveTypes, corrected);
