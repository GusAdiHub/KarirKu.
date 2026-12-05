import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import http from "node:http";
import https from "node:https";

const [, , address = "http://127.0.0.1:3001", socketPath] = process.argv;
const origin = new URL(address);
assert(
  ["http:", "https:"].includes(origin.protocol) &&
    origin.href === origin.origin + "/",
  "Gunakan origin HTTP atau HTTPS tanpa kredensial, path, kueri, atau fragmen.",
);
assert(!socketPath || origin.protocol === "http:", "Soket lokal memakai HTTP.");

const transport = origin.protocol === "https:" ? https : http;
const immutable = "public, max-age=31536000, immutable";

function get(path, headers = {}) {
  return new Promise((resolve, reject) => {
    const request = transport.get(
      new URL(path, origin),
      { headers, socketPath, timeout: 10_000 },
      (response) => {
        response.setEncoding("utf8");
        let body = "";
        response.on("data", (chunk) => (body += chunk));
        response.on("error", reject);
        response.on("end", () =>
          resolve({
            statusCode: response.statusCode,
            headers: response.headers,
            body,
          }),
        );
      },
    );
    request.on("timeout", () =>
      request.destroy(new Error(`Batas waktu saat memeriksa ${path}.`)),
    );
    request.on("error", reject);
  });
}

function checkHtml(response, path, status = 200) {
  assert.equal(response.statusCode, status, path);
  assert.match(response.headers["content-type"] ?? "", /^text\/html\b/, path);
  assert.equal(response.headers["x-content-type-options"], "nosniff", path);
  assert.equal(response.headers["referrer-policy"], "no-referrer", path);
  const cacheControl = (response.headers["cache-control"] ?? "")
    .split(",")
    .map((directive) => directive.trim().toLowerCase());
  assert(cacheControl.includes("no-cache"), `${path}: revalidasi cache`);
  assert(cacheControl.includes("no-transform"), `${path}: larang transformasi`);
  const directives = (response.headers["content-security-policy"] ?? "")
    .split(";")
    .map((directive) => directive.trim());
  assert(directives.includes("object-src 'none'"), `${path}: object-src`);
  assert(directives.includes("frame-src blob:"), `${path}: frame-src`);
  const scriptSource = directives
    .find((directive) => directive.startsWith("script-src "))
    ?.split(/\s+/);
  assert(scriptSource?.includes("'self'"), `${path}: script-src`);
  assert(!scriptSource.includes("'unsafe-eval'"), `${path}: unsafe-eval`);
  for (const [, attributes, script] of response.body
    .replace(/\r\n?/g, "\n")
    .matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (script && !/\ssrc\s*=/i.test(attributes)) {
      const hash = createHash("sha256").update(script).digest("base64");
      assert(scriptSource.includes(`'sha256-${hash}'`), `${path}: hash CSP`);
    }
    assert.doesNotMatch(attributes, /static\.cloudflareinsights\.com/i, path);
  }
}

const health = await get("/healthz");
assert.equal(health.statusCode, 200, "/healthz");
assert.equal(health.body, "ok\n", "/healthz");

const home = await get("/");
checkHtml(home, "/");
const routes = ["/builder", "/templates", "/templates/ats-classic"];
for (const route of routes) {
  const response = await get(route);
  checkHtml(response, route);
  if (route === "/builder") {
    assert.match(response.body, /name="robots" content="noindex, nofollow"/);
  }
}

const missing = "/karirku-uji-rute-tidak-tersedia";
checkHtml(await get(missing), missing, 404);
const redirect = await get("/builder/?asal=uji");
assert.equal(redirect.statusCode, 308, "Pengalihan /builder/");
assert.equal(redirect.headers.location, "/builder?asal=uji");

const asset = home.body.match(
  /<script[^>]+src="(\/_next\/static\/[^"]+\.js)"/,
)?.[1];
assert(asset, "Aset JavaScript beranda harus ada.");
const script = await get(asset);
assert.equal(script.statusCode, 200, asset);
assert.match(script.headers["content-type"] ?? "", /javascript/, asset);
assert.equal(script.headers["cache-control"], immutable, asset);
const partial = await get(asset, { Range: "bytes=0-7" });
assert.equal(partial.statusCode, 206, asset);
assert.equal(partial.headers["cache-control"], immutable, asset);
assert.match(partial.headers["content-range"] ?? "", /^bytes 0-7\/\d+$/, asset);

console.log(
  "Uji HTTP KarirKu lulus untuk kesehatan, rute, CSP, dan cache aset.",
);
