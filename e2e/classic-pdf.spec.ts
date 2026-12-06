import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

const name = "Ayu Fiktif";
const filename = "cv_Ayu Fiktif.pdf";
const unicode = "Zoë, café, Łódź, ășț, Việt, résumé, €.";
const portfolio = "https://example.com/portofolio-sintetis";
const repository = "https://example.com/repositori-sintetis";
const unsafeLink = "javascript:void(0)";
const paragraphs = Array.from({ length: 40 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return `Catatan sintetis ${number}. ${"Mencatat alur kerja serta merangkum hasil kegiatan dengan dokumen pendukung. ".repeat(3).trim()} Akhir catatan ${number}.`;
});

test("Classic dengan Noto Sans tetap menempatkan nama dan kontak sebelum isi", async ({
  page,
}, testInfo) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("ayu@example.com");
  await page
    .getByRole("textbox", { name: "Tautan portofolio", exact: true })
    .fill(portfolio);
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill(unicode);
  await page
    .getByRole("button", { name: "Tambah magang", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Peran magang", exact: true })
    .fill("Peran Magang Sintetis");
  await page
    .getByRole("button", { name: "Tambah pengalaman", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Jabatan", exact: true })
    .fill("Jabatan Sintetis");
  await page
    .getByRole("button", { name: "Tambah pendidikan", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Institusi", exact: true })
    .fill("Kampus Sintetis");
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Font dokumen", exact: true })
    .selectOption("Noto Sans");

  const download = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const started = page.waitForEvent("download");
  await download.click();
  const file = await started;
  const path = testInfo.outputPath(filename);
  await file.saveAs(path);
  expect((await readFile(path)).toString("latin1")).toContain(
    "+NotoSans-Regular",
  );

  const expectedFile = testInfo.outputPath("ekspektasi-urutan.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 1,
      centeredName: name,
      readingOrder: [
        name,
        "ayu@example.com",
        portfolio,
        "Ringkasan",
        unicode,
        "Pengalaman Kerja",
        "Jabatan Sintetis",
        "Pengalaman Magang",
        "Peran Magang Sintetis",
        "Pendidikan",
        "Kampus Sintetis",
      ],
      links: [portfolio],
      excludedText: ["Sertifikasi"],
    }),
  );
  if (process.platform === "darwin") {
    const { stdout } = await promisify(execFile)(
      "swift",
      [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
      { timeout: 45_000 },
    );
    console.log(stdout.trim());
  } else {
    testInfo.annotations.push({
      type: "PDFKit",
      description: "Ekstraksi PDFKit memerlukan macOS.",
    });
  }
});

test.use({ channel: "chromium" });

test("PDF Classic multihalaman dari unduhan sesuai dengan pratinjau dan terbaca sesuai urutan", async ({
  page,
}, testInfo) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");

  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("ayu@example.com");
  await page
    .getByRole("textbox", { name: "Tautan portofolio", exact: true })
    .fill(portfolio);
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill(unicode);

  await page.getByRole("button", { name: "Tambah pengalaman" }).click();
  await page
    .getByRole("textbox", { name: "Jabatan", exact: true })
    .fill("Jabatan Sintetis");
  await page
    .getByRole("textbox", { name: "Deskripsi pekerjaan", exact: true })
    .fill(paragraphs.join("\n\n"));
  await page.getByRole("button", { name: "Tambah pendidikan" }).click();
  await page
    .getByRole("textbox", { name: "Institusi", exact: true })
    .fill("Kampus Sintetis");
  await page.getByRole("button", { name: "Tambah proyek" }).click();
  await page
    .getByRole("textbox", { name: "Nama proyek", exact: true })
    .fill("Proyek Uji");
  await page
    .getByRole("textbox", { name: "Tautan pendukung (opsional)", exact: true })
    .fill(repository);
  const unsafe = page.getByRole("textbox", {
    name: "Tautan proyek",
    exact: true,
  });
  await unsafe.fill(unsafeLink);
  await expect(unsafe).toHaveAttribute("aria-invalid", "true");

  const preview = page.getByTitle("Pratinjau PDF CV Classic");
  await expect(preview).toBeVisible();
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  await expect(downloadLink).toHaveAttribute("download", filename);
  const source = await preview.getAttribute("src");
  if (!source) throw new Error("Penampil PDF Classic tidak memiliki URL.");
  expect(await downloadLink.getAttribute("href")).toBe(source.split("#")[0]);

  const previewBytes = Buffer.from(
    await page.evaluate(async (url) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("PDF pratinjau tidak dapat dibaca.");
      return Array.from(new Uint8Array(await response.arrayBuffer()));
    }, source),
  );
  const event = page.waitForEvent("download");
  await downloadLink.click();
  const download = await event;
  expect(download.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(filename);
  await download.saveAs(path);
  const downloaded = await readFile(path);
  expect(downloaded.equals(previewBytes)).toBe(true);

  const raw = downloaded.toString("latin1");
  expect(raw).toMatch(/^%PDF-/);
  const pageCount = Number(raw.match(/\/Count (\d+)/)?.[1]);
  expect(pageCount).toBeGreaterThan(1);
  expect(raw.match(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/g)).toHaveLength(
    pageCount,
  );
  expect(raw).toContain(portfolio);
  expect(raw).toContain(repository);
  expect(raw).not.toContain(unsafeLink);
  console.log(
    `Chromium lulus: ${pageCount} halaman A4, PDF unduhan identik dengan sumber penampil pratinjau.`,
  );

  const expectedFile = testInfo.outputPath("ekspektasi-classic.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 2,
      centeredName: name,
      readingOrder: [
        name,
        "ayu@example.com",
        "Ringkasan",
        unicode,
        "Pengalaman Kerja",
        "Jabatan Sintetis",
        ...paragraphs,
        "Pendidikan",
        "Kampus Sintetis",
        "Proyek",
        "Proyek Uji",
      ],
      links: [portfolio, repository],
      excludedText: [
        "Pengalaman Magang",
        "Organisasi",
        "Sertifikasi",
        unsafeLink,
      ],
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
