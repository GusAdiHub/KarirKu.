import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

async function expectEducationPdf(
  page: Page,
  testInfo: TestInfo,
  readingOrder: string[],
  excludedText: string[] = [],
) {
  const link = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    link.click(),
  ]);
  const filename = "cv_Nadia Fiktif.pdf";
  expect(download.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(filename);
  await download.saveAs(path);
  expect((await readFile(path)).subarray(0, 5).toString()).toBe("%PDF-");

  if (process.platform === "darwin") {
    const expected = testInfo.outputPath("ekspektasi-pendidikan.json");
    await writeFile(
      expected,
      JSON.stringify({
        filename,
        minPages: 1,
        readingOrder,
        links: [],
        excludedText,
      }),
    );
    const { stdout } = await promisify(execFile)(
      "swift",
      [resolve("scripts/verify-classic-pdf.swift"), path, expected],
      { timeout: 45_000 },
    );
    console.log(stdout.trim());
  }
}

test("dua entri pendidikan disunting, dimuat ulang dengan ID tetap, dan dihapus satu per satu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const education = page.getByRole("region", {
    name: "Pendidikan",
    exact: true,
  });
  const add = education.getByRole("button", { name: "Tambah pendidikan" });
  const institution = education.getByRole("textbox", {
    name: "Institusi",
    exact: true,
  });
  const status = page.getByRole("main").getByRole("status");
  await add.click();
  await expect(institution).toBeFocused();
  await institution.fill("SD Contoh");
  await education
    .getByRole("textbox", { name: "Jenjang atau gelar", exact: true })
    .fill("SD");
  await education
    .getByRole("textbox", { name: "Tanggal mulai", exact: true })
    .fill("2014");
  await education
    .getByRole("textbox", { name: "Tanggal lulus", exact: true })
    .fill("2020-06");
  await education
    .getByRole("textbox", { name: "Deskripsi pendidikan", exact: true })
    .fill("Deskripsi sintetis.");
  const first = education.getByRole("button", {
    name: "SD Contoh",
    exact: true,
  });
  const firstId = await first.getAttribute("aria-controls");
  await add.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(institution).toHaveCount(1);
  await expect(institution).toBeFocused();
  await institution.fill("Kampus Sintetis B");
  await education
    .getByRole("textbox", { name: "IPK (opsional)", exact: true })
    .fill("3,75 / 4,00");
  const second = education.getByRole("button", {
    name: "Kampus Sintetis B",
    exact: true,
  });
  const secondId = await second.getAttribute("aria-controls");
  expect(firstId).toBeTruthy();
  expect(secondId).toBeTruthy();
  expect(firstId).not.toBe(secondId);
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(first).toHaveAttribute("aria-controls", firstId!);
  await expect(second).toHaveAttribute("aria-controls", secondId!);
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(second).toHaveAttribute("aria-expanded", "false");
  await expect(
    education.getByRole("textbox", { name: "Jenjang atau gelar", exact: true }),
  ).toHaveValue("SD");
  await expect(
    education.getByRole("textbox", { name: "Jurusan (opsional)", exact: true }),
  ).toHaveValue("");
  await expect(
    education.getByRole("textbox", { name: "Tanggal mulai", exact: true }),
  ).toHaveValue("2014");
  await expect(
    education.getByRole("textbox", { name: "Tanggal lulus", exact: true }),
  ).toHaveValue("2020-06");
  await expect(
    education.getByRole("textbox", { name: "IPK (opsional)", exact: true }),
  ).toHaveValue("");
  await expect(
    education.getByRole("textbox", {
      name: "Deskripsi pendidikan",
      exact: true,
    }),
  ).toHaveValue("Deskripsi sintetis.");
  await education.getByRole("button", { name: "Hapus pendidikan" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Batal" }).click();
  await expect(first).toBeVisible();
  await education.getByRole("button", { name: "Hapus pendidikan" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(first).toHaveCount(0);
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(
    education.getByRole("textbox", { name: "IPK (opsional)", exact: true }),
  ).toHaveValue("3,75 / 4,00");
  await expect(first).toHaveCount(0);
});

test("tanggal pendidikan yang belum valid tetap bisa diperbaiki dan tidak masuk ke draf", async ({
  page,
}) => {
  await page.goto("/builder");
  const education = page.getByRole("region", {
    name: "Pendidikan",
    exact: true,
  });
  const status = page.getByRole("main").getByRole("status");
  await education.getByRole("button", { name: "Tambah pendidikan" }).click();
  const entry = education.getByRole("button", { name: "Pendidikan 1" });
  const start = education.getByRole("textbox", {
    name: "Tanggal mulai",
    exact: true,
  });
  await start.fill("2022");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await start.fill("2022-13");
  await expect(start).toHaveAttribute("aria-invalid", "true");
  await expect(start).toHaveAccessibleDescription(
    /Perubahan ini belum disimpan/,
  );
  await entry.click();
  await entry.click();
  await expect(start).toHaveValue("2022-13");
  await page.reload();
  await entry.click();
  await expect(start).toHaveValue("2022");
  await start.fill("2022-12");
  await expect(start).not.toHaveAttribute("aria-invalid", "true");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await entry.click();
  await expect(start).toHaveValue("2022-12");
});

test("status pendidikan berjalan bertahan setelah muat ulang dan tampil di PDF tanpa tanggal lulus", async ({
  page,
}, testInfo) => {
  test.setTimeout(60_000);
  await page.goto("/builder");
  const education = page.getByRole("region", {
    name: "Pendidikan",
    exact: true,
  });
  const add = education.getByRole("button", { name: "Tambah pendidikan" });
  const institution = education.getByRole("textbox", {
    name: "Institusi",
    exact: true,
  });
  const start = education.getByRole("textbox", {
    name: "Tanggal mulai",
    exact: true,
  });
  const end = education.getByRole("textbox", {
    name: "Tanggal lulus",
    exact: true,
  });
  const current = education.getByRole("checkbox", {
    name: "Masih menempuh pendidikan",
    exact: true,
  });
  const status = page.getByRole("main").getByRole("status");

  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Nadia Fiktif");
  await add.click();
  await institution.fill("SMA Contoh");
  const level = education.getByRole("textbox", {
    name: "Jenjang atau gelar",
    exact: true,
  });
  await level.fill("SMA");
  await start.fill("2023");
  await end.fill("2027-06");
  await end.fill("2027-13");
  await expect(end).toHaveAttribute("aria-invalid", "true");
  await current.check();
  await expect(end).toBeHidden();
  await expect(
    page.getByText("1 kolom perlu diperbaiki.", { exact: false }),
  ).toBeHidden();
  await expect(status).toHaveText("Tersimpan di perangkat");

  await page.reload();
  await education
    .getByRole("button", { name: "SMA Contoh", exact: true })
    .click();
  await expect(current).toBeChecked();
  await expect(end).toBeHidden();
  await expect(start).toHaveValue("2023");
  await current.uncheck();
  await expect(end).toHaveValue("2027-06");
  await current.check();

  await add.click();
  await institution.fill("Institut Uji");
  await level.fill("S1");
  await current.check();
  await expect(start).toHaveValue("");
  await expect(status).toHaveText("Tersimpan di perangkat");

  await expectEducationPdf(
    page,
    testInfo,
    [
      "Pendidikan",
      "SMA Contoh",
      "SMA · 2023 – Sekarang",
      "Institut Uji",
      "S1 · Masih menempuh pendidikan",
    ],
    ["2027-06", "2027-13", "Masih bekerja"],
  );
});

test("pendidikan yang ditambahkan dari kuliah dulu dapat diurutkan ulang tanpa kehilangan data", async ({
  page,
}, testInfo) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Nadia Fiktif");
  const section = page.getByRole("region", { name: "Pendidikan", exact: true });
  const add = section.getByRole("button", { name: "Tambah pendidikan" });
  const headers = section.getByRole("button", {
    name: /^(Universitas Uji|SD Contoh|SMA Contoh)$/,
  });
  const institution = section.getByRole("textbox", {
    name: "Institusi",
    exact: true,
  });
  const level = section.getByRole("textbox", {
    name: "Jenjang atau gelar",
    exact: true,
  });
  for (const [name, degree] of [
    ["Universitas Uji", "S1"],
    ["SD Contoh", "SD"],
    ["SMA Contoh", "SMA"],
  ]) {
    await add.click();
    await institution.fill(name);
    await level.fill(degree);
  }

  await expect(headers).toHaveText([
    "Universitas Uji",
    "SD Contoh",
    "SMA Contoh",
  ]);
  const down = section.getByRole("button", {
    name: "Turunkan Universitas Uji",
  });
  const up = section.getByRole("button", { name: "Naikkan Universitas Uji" });
  await expect(up).toHaveText("↑");
  await expect(down).toHaveText("↓");
  const headingBox = await headers.first().boundingBox();
  const arrowBox = await up.boundingBox();
  expect(headingBox).not.toBeNull();
  expect(arrowBox).not.toBeNull();
  expect(arrowBox!.x).toBeGreaterThanOrEqual(headingBox!.x + headingBox!.width);
  expect(arrowBox!.y).toBeCloseTo(headingBox!.y);
  await down.focus();
  await down.press("Enter");
  await expect(headers).toHaveText([
    "SD Contoh",
    "Universitas Uji",
    "SMA Contoh",
  ]);
  await expect(down).toBeFocused();
  await up.click();
  await expect(headers).toHaveText([
    "Universitas Uji",
    "SD Contoh",
    "SMA Contoh",
  ]);
  await down.press("Enter");
  await expect(headers).toHaveText([
    "SD Contoh",
    "Universitas Uji",
    "SMA Contoh",
  ]);
  await down.press("Enter");
  await expect(down).toHaveAttribute("aria-disabled", "true");
  await expect(headers).toHaveText([
    "SD Contoh",
    "SMA Contoh",
    "Universitas Uji",
  ]);
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );

  await page.reload();
  await expect(headers).toHaveText([
    "SD Contoh",
    "SMA Contoh",
    "Universitas Uji",
  ]);
  await section
    .getByRole("button", { name: "Universitas Uji", exact: true })
    .click();
  await expect(level).toHaveValue("S1");
  await expectEducationPdf(page, testInfo, [
    "Pendidikan",
    "SD Contoh",
    "SMA Contoh",
    "Universitas Uji",
    "S1",
  ]);
});
