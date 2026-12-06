import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test.use({ channel: "chromium" });

test("pengaturan ukuran Classic memperbarui PDF pratinjau dan bertahan setelah muat ulang", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Ayu Fiktif");
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill("Ringkasan sintetis untuk menguji pengaturan dokumen Classic.");

  const download = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const preview = page.getByRole("link", {
    name: "Buka pratinjau di tab baru",
  });
  await expect(download).toHaveAttribute("download", "cv_Ayu Fiktif.pdf");
  await expect(preview).toHaveAttribute("href", /^blob:/);
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();

  const size = page.getByRole("combobox", { name: "Ukuran teks" });
  const margin = page.getByRole("combobox", { name: "Margin" });
  const spacing = page.getByRole("combobox", { name: "Spasi baris" });
  for (const [control, initial, value] of [
    [size, "11", "12"],
    [margin, "16", "20"],
    [spacing, "1.35", "1.5"],
  ] as const) {
    await expect(control).toHaveValue(initial);
    const previous = await preview.getAttribute("href");
    await control.selectOption(value);
    await expect(preview).not.toHaveAttribute("href", previous ?? "");
    const source = (await preview.getAttribute("href"))?.split("#")[0];
    expect(source).toMatch(/^blob:/);
    await expect(download).toHaveAttribute("href", source ?? "");
  }

  await expect(
    page.getByRole("combobox", { name: "Preset warna" }),
  ).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  await expect(size).toHaveValue("12");
  await expect(margin).toHaveValue("20");
  await expect(spacing).toHaveValue("1.5");
});

test("ukuran kertas mengikuti draf saat ekspor, muat ulang, dan ganti template", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Ayu Fiktif");
  await page
    .getByRole("textbox", { name: "Domisili", exact: true })
    .fill("Makassar");
  const appearance = page.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  const size = page.getByRole("combobox", {
    name: "Ukuran kertas",
    exact: true,
  });
  const download = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const preview = page.getByRole("link", {
    name: "Buka pratinjau di tab baru",
  });

  await appearance.click();
  await expect(size).toHaveValue("A4");
  for (const [paper, width, height] of [
    ["A4", 595.28, 841.89],
    ["F4", 595.28, 935.43],
    ["Letter", 612, 792],
  ] as const) {
    await size.selectOption(paper);
    await expect(download).toHaveAttribute("href", /^blob:/);
    const source = await download.getAttribute("href");
    await expect(preview).toHaveAttribute("href", `${source}#view=FitH`);
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      download.click(),
    ]);
    const path = testInfo.outputPath(`${paper}-${file.suggestedFilename()}`);
    await file.saveAs(path);
    const pdf = (await readFile(path)).toString("latin1");
    const pages = [...pdf.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g)];
    expect(pages.length).toBeGreaterThan(0);
    for (const [, pageWidth, pageHeight] of pages) {
      expect(Number(pageWidth)).toBeCloseTo(width, 1);
      expect(Number(pageHeight)).toBeCloseTo(height, 1);
    }
  }

  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await appearance.click();
  await expect(size).toHaveValue("Letter");
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await page.getByRole("radio", { name: "Harbor", exact: true }).check();
  await appearance.click();
  await expect(size).toHaveValue("Letter");
  await expect(page.getByTitle("Pratinjau PDF CV Harbor")).toBeVisible();
  const [harbor] = await Promise.all([
    page.waitForEvent("download"),
    download.click(),
  ]);
  const path = testInfo.outputPath("Harbor-Letter.pdf");
  await harbor.saveAs(path);
  expect((await readFile(path)).toString("latin1")).toContain(
    "/MediaBox [0 0 612 792]",
  );
});
