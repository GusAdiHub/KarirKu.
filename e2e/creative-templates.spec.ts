import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test, type Page } from "@playwright/test";

const name = "Bima Fiktif";
const filename = "CV_Bima_Fiktif.pdf";
const portfolio = "https://example.com/a";
const summary = "Résumé sintetis, Việt dan Łódź.";
const paragraphs = Array.from(
  { length: 36 },
  (_, index) =>
    `Catatan uji ${String(index + 1).padStart(2, "0")}. ${"Mendokumentasikan alur kerja dan memeriksa hasil proyek sintetis. ".repeat(3).trim()}`,
);

test.use({ channel: "chromium" });

async function chooseTemplate(page: Page, name: string) {
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await page.getByRole("radio", { name, exact: true }).check();
}

async function previewBytes(page: Page, source: string) {
  const bytes = await page.evaluate(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("PDF pratinjau tidak dapat dibaca.");
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, source);
  return Buffer.from(bytes);
}

for (const [template, nameColor, headingColor] of [
  ["Horizon", "#171717", "#536B52"],
  ["Metro", "#171717", "#126B69"],
  ["Harbor", "#171717", "#15334C"],
  ["Studio", "#171717", "#A45138"],
  ["Pop", "#FFFFFF", "#171717"],
  ["Collage", "#171717", "#171717"],
  ["Gallery", "#171717", "#153D59"],
] as const) {
  test(`${template} mengunduh draf panjang tanpa foto dengan isi yang utuh`, async ({
    page,
  }, testInfo) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/builder");
    await page
      .getByRole("textbox", { name: "Nama lengkap", exact: true })
      .fill(name);
    await page
      .getByRole("textbox", { name: "Tautan portofolio", exact: true })
      .fill(portfolio);
    await page
      .getByRole("textbox", { name: "Ringkasan", exact: true })
      .fill(summary);
    await page
      .getByRole("button", { name: "Tambah pengalaman", exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Jabatan", exact: true })
      .fill("Peran Sintetis");
    await page
      .getByRole("textbox", { name: "Deskripsi pekerjaan", exact: true })
      .fill(paragraphs.join("\n\n"));
    await page
      .getByRole("button", { name: "Tambah magang", exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Peran magang", exact: true })
      .fill("Peran Magang Sintetis");
    await chooseTemplate(page, template);

    const preview = page.getByTitle(`Pratinjau PDF CV ${template}`);
    const downloadLink = page.getByRole("link", {
      name: "Unduh PDF",
      exact: true,
    });
    await expect(preview).toBeVisible({ timeout: 15_000 });
    await expect(downloadLink).toHaveAttribute("download", filename);
    const source = (await preview.getAttribute("src"))?.split("#")[0];
    if (!source) throw new Error("Penampil PDF tidak memiliki URL.");
    await expect(downloadLink).toHaveAttribute("href", source);
    const previewed = await previewBytes(page, source);
    const awaitedDownload = page.waitForEvent("download");
    await downloadLink.click();
    const download = await awaitedDownload;
    expect(download.suggestedFilename()).toBe(filename);
    const path = testInfo.outputPath(filename);
    await download.saveAs(path);
    const downloaded = await readFile(path);
    expect(downloaded.equals(previewed)).toBe(true);
    const raw = downloaded.toString("latin1");
    expect(raw).toMatch(/\/Count (?:[2-9]|\d{2,})\b/);
    expect(raw).not.toContain("/Subtype /Image");

    const expectedFile = testInfo.outputPath("ekspektasi.json");
    await writeFile(
      expectedFile,
      JSON.stringify({
        filename,
        minPages: 2,
        firstPageColors: {
          [name]: nameColor,
          Ringkasan: headingColor,
        },
        readingOrder: [
          ...(template === "Harbor" ? [portfolio, name] : [name, portfolio]),
          "Ringkasan",
          summary,
          "Pengalaman Kerja",
          "Peran Sintetis",
          ...paragraphs,
          "Pengalaman Magang",
          "Peran Magang Sintetis",
        ],
        links: [portfolio],
        excludedText: ["Sertifikasi"],
      }),
    );
    if (process.platform === "darwin") {
      const { stdout } = await promisify(execFile)(
        "swift",
        [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
        { timeout: 60_000 },
      );
      console.log(stdout.trim());
    } else {
      testInfo.annotations.push({
        type: "PDFKit",
        description: "Ekstraksi PDFKit memerlukan macOS.",
      });
    }
  });
}

test("foto dinormalisasi dan disimpan di perangkat, terlihat sesuai preferensi, lalu bisa dihapus", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const localOrigin = new URL(page.url()).origin;
  const external: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (
      ["http:", "https:"].includes(url.protocol) &&
      url.origin !== localOrigin
    )
      external.push(url.origin);
  });
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  await chooseTemplate(page, "Horizon");
  const appearance = page.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  await appearance.click();
  const photoSettings = page.getByRole("region", {
    name: "Foto CV",
    exact: true,
  });
  const picker = photoSettings.getByLabel("Pilih foto", { exact: true });
  await picker.setInputFiles({
    name: "palsu.png",
    mimeType: "image/png",
    buffer: Buffer.from("bukan gambar"),
  });
  await expect(photoSettings.getByRole("alert")).toHaveText(
    "Pilih foto JPEG, PNG, atau WebP.",
  );
  await picker.setInputFiles({
    name: "terlalu-besar.png",
    mimeType: "image/png",
    buffer: Buffer.alloc(5 * 1024 * 1024 + 1),
  });
  await expect(photoSettings.getByRole("alert")).toHaveText(
    "Ukuran foto maksimal 5 MB.",
  );

  const sample = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 700;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#123456";
    context.fillRect(0, 0, 1400, 700);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  await picker.setInputFiles({
    name: "foto-uji.png",
    mimeType: "image/png",
    buffer: Buffer.from(sample, "base64"),
  });
  const visibility = page.getByRole("checkbox", {
    name: "Tampilkan foto",
    exact: true,
  });
  const saved = page.getByRole("main").getByRole("status");
  await expect(visibility).toBeChecked();
  await expect(saved).toHaveText("Tersimpan di perangkat");

  async function imageInPreview() {
    const href = await page
      .getByRole("link", { name: "Buka pratinjau di tab baru" })
      .getAttribute("href");
    if (!href) return;
    try {
      return (await previewBytes(page, href.split("#")[0]))
        .toString("latin1")
        .includes("/Subtype /Image");
    } catch {
      // Blob lama dapat dicabut saat pratinjau yang terbaru siap.
      return undefined;
    }
  }

  await expect.poll(imageInPreview).toBe(true);
  const storedPhotoInfo = () =>
    page.evaluate(async () => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open("karirku", 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const blobs = await new Promise<Blob[]>((resolve, reject) => {
        const request = db.transaction("photos").objectStore("photos").getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      db.close();
      const info = await Promise.all(
        blobs.map(async (blob) => {
          const bitmap = await createImageBitmap(blob);
          const result = {
            type: blob.type,
            width: bitmap.width,
            height: bitmap.height,
          };
          bitmap.close();
          return result;
        }),
      );
      return info;
    });
  expect(await storedPhotoInfo()).toEqual([
    { type: "image/jpeg", width: 1024, height: 512 },
  ]);
  await page.reload();
  await appearance.click();
  await expect(visibility).toBeChecked();
  await expect.poll(imageInPreview).toBe(true);
  await visibility.uncheck();
  await expect.poll(imageInPreview).toBe(false);
  for (const template of ["Studio", "Pop", "Collage", "Gallery", "Harbor"]) {
    await chooseTemplate(page, template);
    await page.getByTitle(`Pratinjau PDF CV ${template}`).waitFor();
    await expect.poll(imageInPreview).toBe(true);
  }
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    downloadLink.click(),
  ]);
  const photoPdf = testInfo.outputPath(filename);
  await download.saveAs(photoPdf);
  expect((await readFile(photoPdf)).toString("latin1")).toContain(
    "/Subtype /Image",
  );

  await appearance.click();
  await visibility.uncheck();
  await expect.poll(imageInPreview).toBe(false);
  await page.reload();
  await appearance.click();
  await expect(visibility).not.toBeChecked();
  await visibility.check();
  await expect.poll(imageInPreview).toBe(true);
  await page.getByRole("button", { name: "Hapus foto", exact: true }).click();
  await expect(saved).toHaveText("Tersimpan di perangkat");
  await expect.poll(imageInPreview).toBe(false);
  expect(await storedPhotoInfo()).toEqual([]);
  expect(external).toEqual([]);
});
