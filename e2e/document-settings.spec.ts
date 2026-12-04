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
  await expect(download).toHaveAttribute("download", "CV_Ayu_Fiktif.pdf");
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
