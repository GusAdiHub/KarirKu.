import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "@playwright/test";

test("sertifikasi menyimpan tanggal dari kalender dan masa berlaku opsional", async ({
  page,
}, testInfo) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Nadia Fiktif");
  const region = page.getByRole("region", { name: "Sertifikasi", exact: true });
  const field = (name: string) =>
    region.getByRole("textbox", { name, exact: true });
  const add = region.getByRole("button", { name: "Tambah sertifikasi" });
  const status = page.getByRole("main").getByRole("status");

  await add.click();
  await expect(field("Nama sertifikasi")).toBeFocused();
  await field("Nama sertifikasi").fill("Sertifikat Sintetis A");
  await field("Penerbit").fill("Penerbit Sintetis");
  await field("Tanggal terbit").fill("2022");
  const first = region.getByRole("button", {
    name: "Sertifikat Sintetis A",
    exact: true,
  });
  await add.click();
  await field("Nama sertifikasi").fill("Sertifikat Sintetis B");
  await field("Tanggal kedaluwarsa (opsional)").fill("2028-06");
  const second = region.getByRole("button", {
    name: "Sertifikat Sintetis B",
    exact: true,
  });
  await expect(status).toHaveText("Tersimpan di perangkat");

  await page.reload();
  await first.click();
  await expect(field("Penerbit")).toHaveValue("Penerbit Sintetis");
  await expect(field("Tanggal terbit")).toHaveValue("2022");
  await expect(field("Tanggal kedaluwarsa (opsional)")).toHaveValue("");
  await expect(field("Tautan kredensial (opsional)")).toHaveValue("");
  await second.click();
  const issue = field("Tanggal terbit");
  const expiration = field("Tanggal kedaluwarsa (opsional)");
  const calendar = (label: string) =>
    region.getByLabel(label, { exact: true }).filter({ visible: true });
  const issueCalendar = calendar("Kalender tanggal terbit");
  const expirationCalendar = calendar(
    "Kalender tanggal kedaluwarsa (opsional)",
  );
  await expect(expiration).toHaveValue("2028-06");
  await expect(expirationCalendar).toHaveValue("");
  const issueBox = await issue.boundingBox();
  const calendarBox = await issueCalendar.boundingBox();
  expect(calendarBox!.x).toBeGreaterThan(issueBox!.x + issueBox!.width);
  expect(calendarBox!.y).toBeCloseTo(issueBox!.y);
  await issue.fill("2026-02-30");
  await expect(issue).toHaveAttribute("aria-invalid", "true");
  await issueCalendar.fill("2026-08-03");
  await expirationCalendar.fill("2028-06-14");
  await expect(issue).toHaveValue("2026-08-03");
  await expect(issue).not.toHaveAttribute("aria-invalid", "true");
  await expect(expiration).toHaveValue("2028-06-14");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(issueCalendar).toHaveValue("2026-08-03");
  await expect(expirationCalendar).toHaveValue("2028-06-14");

  if (process.platform === "darwin") {
    const downloadLink = page.getByRole("link", {
      name: "Unduh PDF",
      exact: true,
    });
    const downloading = page.waitForEvent("download");
    await downloadLink.click();
    const download = await downloading;
    const filename = download.suggestedFilename();
    const path = testInfo.outputPath(filename);
    await download.saveAs(path);
    const expected = testInfo.outputPath("ekspektasi-sertifikasi.json");
    await writeFile(
      expected,
      JSON.stringify({
        filename,
        minPages: 1,
        readingOrder: [
          "Sertifikasi",
          "Sertifikat Sintetis A",
          "Terbit 2022",
          "Sertifikat Sintetis B",
          "Terbit 2026-08-03",
          "Berlaku hingga 2028-06-14",
        ],
        links: [],
        excludedText: [],
      }),
    );
    const { stdout } = await promisify(execFile)(
      "swift",
      [resolve("scripts/verify-classic-pdf.swift"), path, expected],
      { timeout: 45_000 },
    );
    console.log(stdout.trim());
  }

  await expirationCalendar.fill("");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(field("Tanggal kedaluwarsa (opsional)")).toHaveValue("");

  await region.getByRole("button", { name: "Hapus sertifikasi" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(first).toBeVisible();
  await expect(second).toHaveCount(0);
});

test("tautan kredensial yang tidak valid tidak mengganti tautan tersimpan", async ({
  page,
}) => {
  await page.goto("/builder");
  const region = page.getByRole("region", { name: "Sertifikasi", exact: true });
  const link = region.getByRole("textbox", {
    name: "Tautan kredensial (opsional)",
  });
  const status = page.getByRole("main").getByRole("status");
  await region.getByRole("button", { name: "Tambah sertifikasi" }).click();
  const saved = "https://example.com/sertifikat-sintetis";
  await link.fill(saved);
  await expect(status).toHaveText("Tersimpan di perangkat");
  for (const invalid of [
    "/sertifikat-sintetis",
    "javascript:void(0)",
    "https://uji:uji@example.com/",
  ]) {
    await link.fill(invalid);
    await expect(link).toHaveAttribute("aria-invalid", "true");
    await expect(link).toHaveAccessibleDescription(
      /HTTP atau HTTPS absolut tanpa kredensial/,
    );
  }
  await page.reload();
  await region
    .getByRole("button", { name: "Sertifikasi 1", exact: true })
    .click();
  await expect(link).toHaveValue(saved);
});
