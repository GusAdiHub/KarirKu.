import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

const name = "Dara Fiktif";
const filename = "cv_Dara Fiktif.pdf";
const role = "Manajer Proyek Sintetis";
const portfolio = "https://example.com/portofolio-executive";
const paragraphs = Array.from(
  { length: 36 },
  (_, index) =>
    `Catatan manajemen ${String(index + 1).padStart(2, "0")}. ${"Menyusun rencana, mencatat keputusan, dan meninjau dokumen proyek sintetis. ".repeat(3).trim()}`,
);

test.use({ channel: "chromium" });

test("Executive mengekspor PDF multihalaman dengan header kontras dan isi yang utuh", async ({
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
    .getByRole("button", { name: "Tambah pengalaman", exact: true })
    .click();
  await page.getByRole("textbox", { name: "Jabatan", exact: true }).fill(role);
  await page
    .getByRole("textbox", { name: "Deskripsi pekerjaan", exact: true })
    .fill(paragraphs.join("\n\n"));

  await page.getByRole("button", { name: "Template", exact: true }).click();
  await page.getByRole("radio", { name: "Executive", exact: true }).check();
  const preview = page.getByTitle("Pratinjau PDF CV Executive");
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  await expect(preview).toBeVisible({ timeout: 15_000 });
  await expect(downloadLink).toHaveAttribute("download", filename);
  const source = (await preview.getAttribute("src"))?.split("#")[0];
  if (!source) throw new Error("Penampil PDF Executive tidak memiliki URL.");
  await expect(downloadLink).toHaveAttribute("href", source);
  const previewBytes = await page.evaluate(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("PDF pratinjau tidak dapat dibaca.");
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, source);
  const awaitedDownload = page.waitForEvent("download");
  await downloadLink.click();
  const download = await awaitedDownload;
  expect(download.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(filename);
  await download.saveAs(path);
  const downloaded = await readFile(path);
  expect(downloaded.equals(Buffer.from(previewBytes))).toBe(true);
  expect(downloaded.toString("latin1")).toMatch(/\/Count (?:[2-9]|\d{2,})\b/);

  const expectedFile = testInfo.outputPath("ekspektasi-executive.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 2,
      firstPageColors: {
        [name]: "#FFFFFF",
        [portfolio]: "#FFFFFF",
        "Pengalaman Kerja": "#23395B",
      },
      readingOrder: [name, portfolio, "Pengalaman Kerja", role, ...paragraphs],
      links: [portfolio],
      excludedText: ["Pendidikan", "Organisasi", "Sertifikasi"],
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
