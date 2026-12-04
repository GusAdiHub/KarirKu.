import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import type { DraftSession } from "../src/features/cv/persistence/draft-session";

declare global {
  interface Window {
    karirkuTestDraft: DraftSession;
  }
}

let script: string;

// Jalankan modul produksi di origin aplikasi, tanpa menambah rute atau kontrol uji.
test.beforeAll(async ({}, testInfo) => {
  const { build } = await import("vite");
  const outDir = testInfo.outputPath("modul-penyimpanan");
  await build({
    configFile: false,
    publicDir: false,
    logLevel: "silent",
    build: {
      outDir,
      lib: {
        entry: resolve("src/features/cv/persistence/draft-session.ts"),
        name: "KarirKuDraft",
        formats: ["iife"],
        fileName: () => "draft.js",
      },
    },
  });
  script = await readFile(join(outDir, "draft.js"), "utf8");
});

test.beforeEach(async ({ context }) => {
  await context.addInitScript({
    content:
      script +
      "\nwindow.karirkuTestDraft = KarirKuDraft.openBrowserDraft().session;",
  });
});

const status = (page: Page) =>
  page.evaluate(() => window.karirkuTestDraft.getSnapshot().status);

test("autosave bertahan saat reload dan reset menghapus draf serta foto lokal", async ({
  page,
}) => {
  await page.goto("/");
  await expect.poll(() => status(page)).toBe("empty");
  await page.evaluate(() => {
    window.karirkuTestDraft.dispatch({
      type: "updatePersonal",
      fields: { fullName: "Nama Sintetis" },
      updatedAt: new Date().toISOString(),
    });
  });
  await expect.poll(() => status(page)).toBe("saved");
  await page.reload();
  await expect.poll(() => status(page)).toBe("saved");
  expect(
    await page.evaluate(
      () => window.karirkuTestDraft.getSnapshot().resume?.personal.fullName,
    ),
  ).toBe("Nama Sintetis");

  // K-040 akan menyediakan penulis foto. Untuk reset, isi store dengan blob sintetis.
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("karirku", 1);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("photos", "readwrite");
          tx.objectStore("photos").put(new Blob(["foto sintetis"]), "foto-uji");
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error);
          };
        };
      }),
  );
  expect(await page.evaluate(() => window.karirkuTestDraft.reset(false))).toBe(
    false,
  );
  expect(await page.evaluate(() => window.karirkuTestDraft.reset(true))).toBe(
    true,
  );
  await page.reload();
  await expect.poll(() => status(page)).toBe("empty");
  expect(
    await page.evaluate(
      () => window.karirkuTestDraft.getSnapshot().resume?.personal.fullName,
    ),
  ).toBeUndefined();
  const photos = await page.evaluate(
    () =>
      new Promise<number>((resolve, reject) => {
        const request = indexedDB.open("karirku", 1);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const count = db.transaction("photos").objectStore("photos").count();
          count.onsuccess = () => {
            db.close();
            resolve(count.result);
          };
          count.onerror = () => {
            db.close();
            reject(count.error);
          };
        };
      }),
  );
  expect(photos).toBe(0);
});

test("tab lama tidak bisa menimpa draf yang disimpan atau direset tab lain", async ({
  context,
  page,
}) => {
  const other = await context.newPage();
  await Promise.all([page.goto("/"), other.goto("/")]);
  for (const tab of [page, other])
    await expect.poll(() => status(tab)).toBe("empty");
  const edit = (tab: Page, title: string) =>
    tab.evaluate(async (title) => {
      const session = window.karirkuTestDraft;
      session.dispatch({
        type: "setTitle",
        title,
        updatedAt: new Date().toISOString(),
      });
      await session.flush();
      return session.getSnapshot().issue;
    }, title);
  expect(await edit(page, "Draf pertama")).toBeNull();
  expect(await edit(other, "Draf kedua")).toBe("conflict");
  expect(await other.evaluate(() => window.karirkuTestDraft.reset(true))).toBe(
    false,
  );
  await other.reload();
  await expect.poll(() => status(other)).toBe("saved");
  expect(
    await other.evaluate(
      () => window.karirkuTestDraft.getSnapshot().resume?.title,
    ),
  ).toBe("Draf pertama");
  expect(await page.evaluate(() => window.karirkuTestDraft.reset(true))).toBe(
    true,
  );
  expect(await edit(other, "Perubahan kedaluwarsa")).toBe("conflict");
  await other.reload();
  await expect.poll(() => status(other)).toBe("empty");
});
