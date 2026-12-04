import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

const name = "Rani Fiktif";
const filename = "CV_Rani_Fiktif.pdf";
const portfolio = "https://example.com/portofolio-nordic";
const summary = "Zoë, café, Łódź, ășț, Việt, résumé, €.";
const project = "Proyek Sintetis Nordic";
const paragraphs = Array.from(
  { length: 36 },
  (_, index) =>
    `Catatan proyek ${String(index + 1).padStart(2, "0")}. ${"Menyusun berkas dan mencatat perubahan pekerjaan dalam proyek sintetis. ".repeat(3).trim()}`,
);

test.use({ channel: "chromium" });

test("Nordic memakai aksen pilihan, menyimpan pengaturan, dan mengekspor PDF panjang dari pratinjau", async ({
  page,
}, testInfo) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");

  const fullName = page.getByRole("textbox", {
    name: "Nama lengkap",
    exact: true,
  });
  const templatePanel = page.getByRole("button", {
    name: "Template",
    exact: true,
  });
  const appearancePanel = page.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  const nordic = page.getByRole("radio", { name: "Nordic", exact: true });
  const preset = page.getByRole("combobox", {
    name: "Preset warna",
    exact: true,
  });
  const hex = page.getByRole("textbox", { name: "Warna HEX", exact: true });

  await fullName.fill(name);
  await page
    .getByRole("textbox", { name: "Tautan portofolio", exact: true })
    .fill(portfolio);
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill(summary);
  await page
    .getByRole("button", { name: "Tambah proyek", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama proyek", exact: true })
    .fill(project);
  await page
    .getByRole("textbox", { name: "Deskripsi proyek", exact: true })
    .fill(paragraphs.join("\n\n"));

  await templatePanel.click();
  await nordic.check();
  const preview = page.getByTitle("Pratinjau PDF CV Nordic");
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  await expect(preview).toBeVisible({ timeout: 15_000 });
  await expect(downloadLink).toHaveAttribute("download", filename);
  const initialSource = await preview.getAttribute("src");

  await appearancePanel.click();
  await expect(hex).toHaveValue("#174D37");
  await hex.fill("#TIDAKVALID");
  await expect(hex).toHaveAttribute("aria-invalid", "true");
  await expect(preview).toHaveAttribute("src", initialSource ?? "");
  await preset.selectOption("#783345");
  await expect(hex).toHaveValue("#783345");
  await expect(hex).not.toHaveAttribute("aria-invalid", "true");
  await expect(preview).not.toHaveAttribute("src", initialSource ?? "", {
    timeout: 15_000,
  });

  const source = (await preview.getAttribute("src"))?.split("#")[0];
  if (!source) throw new Error("Penampil PDF Nordic tidak memiliki URL.");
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
  await expect(nordic).toBeChecked();
  await appearancePanel.click();
  await expect(preset).toHaveValue("#783345");

  const expectedFile = testInfo.outputPath("ekspektasi-nordic.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 2,
      leftAlignedName: { text: name, marginMm: 16 },
      firstPageColors: { Ringkasan: "#783345", [name]: "#171717" },
      readingOrder: [
        name,
        "Ringkasan",
        summary,
        "Proyek",
        project,
        ...paragraphs,
      ],
      links: [portfolio],
      excludedText: [
        "Pengalaman Kerja",
        "Pendidikan",
        "Organisasi",
        "Sertifikasi",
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
