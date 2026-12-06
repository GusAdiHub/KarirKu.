import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

test("pengalaman kerja dan magang tersimpan terpisah dan dapat dihapus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const section = page.getByRole("region", {
    name: "Pengalaman kerja dan magang",
  });
  const add = section.getByRole("button", { name: "Tambah pengalaman" });
  const field = (name: string) =>
    section.getByRole("textbox", { name, exact: true });
  const status = page.getByRole("main").getByRole("status");
  const outcomes = "Pencapaian sintetis pertama.\nPencapaian sintetis kedua.";
  await add.click();
  await expect(field("Perusahaan atau instansi")).toBeFocused();
  await field("Perusahaan atau instansi").fill("Perusahaan Sintetis A");
  await field("Jabatan").fill("Staf");
  await field("Pencapaian").fill(outcomes);
  const first = section.getByRole("button", { name: "Perusahaan Sintetis A" });
  await add.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await field("Perusahaan atau instansi").fill("Perusahaan Sintetis B");
  await field("Jenis kerja").fill("Magang");
  const second = section.getByRole("button", { name: "Perusahaan Sintetis B" });
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(field("Jenis kerja")).toHaveValue("Magang");
  await expect(field("Tanggal mulai magang")).toBeVisible();
  await expect(field("Tanggal selesai magang")).toBeVisible();
  await first.click();
  await expect(field("Jabatan")).toHaveValue("Staf");
  await expect(field("Pencapaian")).toHaveValue(outcomes);
  await section.getByRole("button", { name: "Hapus pengalaman" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(second).toBeVisible();
  await expect(first).toHaveCount(0);
});

test("status masih bekerja dan tanggal dengan ketelitian berbeda bertahan setelah reload", async ({
  page,
}) => {
  await page.goto("/builder");
  const section = page.getByRole("region", {
    name: "Pengalaman kerja dan magang",
  });
  const heading = section.getByRole("button", {
    name: "Pengalaman kerja dan magang 1",
    exact: true,
  });
  const start = section.getByRole("textbox", { name: "Tanggal mulai kerja" });
  const end = section.getByRole("textbox", { name: "Tanggal akhir kerja" });
  const current = section.getByRole("checkbox", {
    name: "Masih bekerja di sini",
  });
  const status = page.getByRole("main").getByRole("status");
  await section.getByRole("button", { name: "Tambah pengalaman" }).click();
  await start.fill("2020");
  await end.fill("2024-06");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await end.fill("2024-13");
  await expect(end).toHaveAccessibleDescription(/Perubahan ini belum disimpan/);
  await current.check();
  await expect(end).toBeHidden();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await heading.click();
  await expect(start).toHaveValue("2020");
  await expect(current).toBeChecked();
  await expect(end).toBeHidden();
  await current.uncheck();
  await expect(end).toHaveValue("2024-06");
});

test("Tambah magang menyimpan isian lengkap dan periode di PDF", async ({
  page,
}, testInfo) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Nadia Fiktif");
  const section = page.getByRole("region", {
    name: "Pengalaman kerja dan magang",
  });
  const field = (name: string) =>
    section.getByRole("textbox", { name, exact: true });
  const status = page.getByRole("main").getByRole("status");
  await section
    .getByRole("button", { name: "Tambah magang", exact: true })
    .click();
  await expect(field("Perusahaan atau instansi")).toBeFocused();
  await expect(field("Jenis kerja")).toHaveValue("Magang");
  await field("Perusahaan atau instansi").fill("Studio Uji");
  await field("Peran magang").fill("Desainer Junior");
  await field("Lokasi").fill("Makassar");
  const start = field("Tanggal mulai magang");
  const end = field("Tanggal selesai magang");
  const startCalendar = section.getByLabel("Kalender tanggal mulai magang", {
    exact: true,
  });
  const endCalendar = section.getByLabel("Kalender tanggal selesai magang", {
    exact: true,
  });
  const dateBox = await start.boundingBox();
  const calendarBox = await startCalendar.boundingBox();
  expect(calendarBox!.x).toBeGreaterThan(dateBox!.x + dateBox!.width);
  expect(calendarBox!.y).toBeCloseTo(dateBox!.y);

  await start.fill("2024-06");
  await expect(startCalendar).toHaveValue("");
  await start.fill("2024-06-31");
  await expect(start).toHaveAttribute("aria-invalid", "true");
  await startCalendar.fill("2024-06-15");
  await expect(start).toHaveValue("2024-06-15");
  await expect(start).not.toHaveAttribute("aria-invalid", "true");
  await end.fill("2024-08-31");
  await expect(endCalendar).toHaveValue("2024-08-31");
  await endCalendar.fill("2024-08-30");
  await field("Deskripsi magang").fill("Menyiapkan prototipe halaman awal.");
  await field("Pencapaian").fill("Mendokumentasikan dua komponen.");
  const current = section.getByRole("checkbox", {
    name: "Masih magang di sini",
    exact: true,
  });
  await current.check();
  await expect(end).toBeHidden();
  await expect(endCalendar).toBeHidden();
  await current.uncheck();
  await expect(end).toHaveValue("2024-08-30");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await section
    .getByRole("button", { name: "Studio Uji", exact: true })
    .click();
  await expect(start).toHaveValue("2024-06-15");
  await expect(end).toHaveValue("2024-08-30");
  await expect(startCalendar).toHaveValue("2024-06-15");
  await expect(field("Pencapaian")).toHaveValue(
    "Mendokumentasikan dua komponen.",
  );

  await section
    .getByRole("button", { name: "Tambah magang", exact: true })
    .click();
  await field("Perusahaan atau instansi").fill("Studio Uji Berjalan");
  await startCalendar.filter({ visible: true }).fill("2026-08-03");
  await current.check();

  await section
    .getByRole("button", { name: "Tambah magang", exact: true })
    .click();
  await field("Perusahaan atau instansi").fill("Studio Uji Arsip");
  await start.fill("2022");
  await end.fill("2023-04");

  await page
    .getByRole("group", { name: "Mode editor" })
    .getByRole("button", { name: "Pratinjau", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Pratinjau CV" }),
  ).toBeVisible();
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  const preview = page.getByTitle(/^Pratinjau PDF CV /);
  await expect(preview).toBeVisible();
  const previewUrl = await preview.getAttribute("src");
  await expect(downloadLink).toHaveAttribute("href", previewUrl!.split("#")[0]);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    downloadLink.click(),
  ]);
  const filename = "cv_Nadia Fiktif.pdf";
  expect(download.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(filename);
  await download.saveAs(path);
  expect((await readFile(path)).subarray(0, 5).toString()).toBe("%PDF-");
  if (process.platform === "darwin") {
    const expected = testInfo.outputPath("ekspektasi-magang.json");
    await writeFile(
      expected,
      JSON.stringify({
        filename,
        minPages: 1,
        readingOrder: [
          "Pengalaman Magang",
          "Desainer Junior · Studio Uji",
          "Makassar · 15 Juni 2024 – 30 Agustus 2024",
          "Menyiapkan prototipe halaman awal.",
          "Mendokumentasikan dua komponen.",
          "Studio Uji Berjalan",
          "03 Agustus 2026 – sekarang",
          "Studio Uji Arsip",
          "2022 – April 2023",
        ],
        links: [],
        excludedText: ["Pengalaman Kerja", "2024-06-15", "2026-08-03"],
      }),
    );
    const { stdout } = await promisify(execFile)(
      "swift",
      [resolve("scripts/verify-classic-pdf.swift"), path, expected],
      { timeout: 45_000 },
    );
    console.log(stdout.trim());
  }
});
