import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

const name = "Sari Fiktif";
const filename = "CV_Sari_Fiktif.pdf";
const university = "Kampus Sintetis";
const organization = "Komunitas Sintetis";
const portfolio = "https://example.com/portofolio-lulusan";
const paragraphs = Array.from(
  { length: 32 },
  (_, index) =>
    `Catatan kuliah ${String(index + 1).padStart(2, "0")}. ${"Mendokumentasikan kerja kelompok dan menyusun rangkuman dari materi kuliah. ".repeat(3).trim()}`,
);

test.use({ channel: "chromium" });

test("Graduate bisa dipilih, tersimpan, dan mengunduh PDF multihalaman tanpa pengalaman kerja", async ({
  page,
}, testInfo) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const contentPanel = page.getByRole("button", {
    name: "Konten",
    exact: true,
  });
  const templatePanel = page.getByRole("button", {
    name: "Template",
    exact: true,
  });
  const classic = page.getByRole("radio", { name: "Classic", exact: true });
  const graduate = page.getByRole("radio", { name: "Graduate", exact: true });
  const fullName = page.getByRole("textbox", {
    name: "Nama lengkap",
    exact: true,
  });

  await fullName.fill(name);
  await page
    .getByRole("textbox", { name: "Tautan portofolio", exact: true })
    .fill(portfolio);
  await page
    .getByRole("button", { name: "Tambah pendidikan", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Institusi", exact: true })
    .fill(university);
  await page
    .getByRole("textbox", { name: "Deskripsi pendidikan", exact: true })
    .fill(paragraphs.join("\n\n"));
  await page
    .getByRole("button", { name: "Tambah organisasi", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama organisasi", exact: true })
    .fill(organization);

  await templatePanel.click();
  await expect(classic).toBeChecked();
  await classic.press("ArrowDown");
  await expect(graduate).toBeChecked();

  const preview = page.getByTitle("Pratinjau PDF CV Graduate");
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  await expect(preview).toBeVisible({ timeout: 15_000 });
  await expect(downloadLink).toHaveAttribute("download", filename);
  const source = (await preview.getAttribute("src"))?.split("#")[0];
  if (!source) throw new Error("Penampil PDF Graduate tidak memiliki URL.");
  await expect(downloadLink).toHaveAttribute("href", source);
  const previewBytes = await page.evaluate(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("PDF pratinjau tidak dapat dibaca.");
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, source);
  const event = page.waitForEvent("download");
  await downloadLink.click();
  const download = await event;
  expect(download.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(filename);
  await download.saveAs(path);
  const downloaded = await readFile(path);
  expect(downloaded.equals(Buffer.from(previewBytes))).toBe(true);
  const raw = downloaded.toString("latin1");
  expect(raw).toMatch(/\/Count (?:[2-9]|\d{2,})\b/);
  expect(raw).toContain(portfolio);

  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await expect(fullName).toHaveValue(name);
  await templatePanel.click();
  await expect(graduate).toBeChecked();
  await classic.check();
  await expect(page.getByTitle("Pratinjau PDF CV Classic")).toBeVisible();
  await contentPanel.click();
  await expect(fullName).toHaveValue(name);
  await expect(
    page.getByRole("button", { name: university, exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: organization, exact: true }),
  ).toBeVisible();

  const expectedFile = testInfo.outputPath("ekspektasi-graduate.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 2,
      leftAlignedName: { text: name, marginMm: 16 },
      readingOrder: [
        name,
        "Pendidikan",
        university,
        ...paragraphs,
        "Organisasi",
        organization,
      ],
      links: [portfolio],
      excludedText: ["Pengalaman Kerja", "Sertifikasi", "IPK"],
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
