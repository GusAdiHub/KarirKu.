import { expect, test } from "@playwright/test";

test.use({ channel: "chromium" });

test("sebelas template menampilkan draf yang sama dan mengekspos pengaturan sesuai dukungan", async ({
  page,
}) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const name = page.getByRole("textbox", { name: "Nama lengkap", exact: true });
  const summary = page.getByRole("textbox", { name: "Ringkasan", exact: true });
  const panels = page.getByRole("group", { name: "Bagian editor" });
  const content = panels.getByRole("button", { name: "Konten", exact: true });
  const templates = panels.getByRole("button", {
    name: "Template",
    exact: true,
  });
  const appearance = panels.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  const download = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const stored = page.getByRole("main").getByRole("status");
  await name.fill("Ayu Fiktif");
  await summary.fill("Ringkasan sintetis dengan karakter Việt dan Łódź.");

  for (const [template, color, photo] of [
    ["Classic", false, false],
    ["Graduate", false, false],
    ["Nordic", true, false],
    ["Executive", true, false],
    ["Horizon", true, true],
    ["Metro", true, false],
    ["Harbor", true, true],
    ["Studio", true, true],
    ["Pop", true, true],
    ["Collage", true, true],
    ["Gallery", true, true],
  ] as const) {
    await templates.click();
    await page.getByRole("radio", { name: template, exact: true }).check();
    const preview = page.getByTitle(`Pratinjau PDF CV ${template}`);
    await expect(preview).toBeVisible();
    const source = await preview.getAttribute("src");
    expect(source).toBeTruthy();
    const url = source!.split("#")[0];
    if (template === "Studio") {
      await page
        .getByRole("button", { name: "Unduh PDF", exact: true })
        .click();
      const options = page.getByRole("group", {
        name: "Pilihan unduhan PDF",
      });
      await expect(
        options.getByRole("link", { name: "Unduh PDF Softcopy", exact: true }),
      ).toHaveAttribute("href", url);
      await page.keyboard.press("Escape");
      await expect(options).toBeHidden();
    } else {
      await expect(download).toHaveAttribute("href", url);
    }
    await appearance.click();
    await expect(
      page.getByRole("combobox", { name: "Font dokumen", exact: true }),
    ).toHaveValue("Inter");
    await expect(
      page.getByRole("combobox", { name: "Preset warna", exact: true }),
    ).toHaveCount(color ? 1 : 0);
    await expect(page.getByLabel("Pilih foto", { exact: true })).toHaveCount(
      photo ? 1 : 0,
    );
    await content.click();
    await expect(name).toHaveValue("Ayu Fiktif");
    await expect(summary).toHaveValue(
      "Ringkasan sintetis dengan karakter Việt dan Łódź.",
    );
  }

  await expect(stored).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(name).toHaveValue("Ayu Fiktif");
  await expect(page.getByTitle("Pratinjau PDF CV Gallery")).toBeVisible();
});
