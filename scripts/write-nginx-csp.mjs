import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const root = resolve("out");
const pages = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
  .map((entry) => relative(root, join(entry.parentPath, entry.name)))
  .sort();

if (!pages.includes("index.html") || !pages.includes("404.html")) {
  throw new Error("Ekspor statis harus memuat index.html dan 404.html.");
}

const entries = pages.map((page) => {
  const path = `/${page.split(sep).join("/")}`;
  if (!/^\/[a-zA-Z0-9_/-]+\.html$/.test(path)) {
    throw new Error(`Jalur HTML tidak didukung oleh peta CSP: ${path}`);
  }

  const html = readFileSync(join(root, page), "utf8").replace(/\r\n?/g, "\n");
  const hashes = new Set();
  for (const [, attributes, script] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (script && !/\ssrc\s*=/i.test(attributes)) {
      const hash = createHash("sha256").update(script).digest("base64");
      hashes.add(`'sha256-${hash}'`);
    }
  }

  const policy = [
    "default-src 'none'",
    ["script-src 'self' 'wasm-unsafe-eval'", ...hashes].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' blob: data:",
    "frame-src blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
  return `"${path}" "${policy}";`;
});

writeFileSync("karirku-csp.map", `${entries.join("\n")}\n`);
