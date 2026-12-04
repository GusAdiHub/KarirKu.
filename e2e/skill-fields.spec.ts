import { expect, test } from "@playwright/test";

test("kategori dan urutan keterampilan tersimpan setelah diubah dengan keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const skills = page.getByRole("region", {
    name: "Keterampilan",
    exact: true,
  });
  const add = skills.getByRole("button", { name: "Tambah keterampilan" });
  const name = skills.getByRole("textbox", { name: "Nama keterampilan" });
  const category = skills.getByRole("combobox", {
    name: "Kategori keterampilan",
  });
  const status = page.getByRole("main").getByRole("status");

  await add.click();
  await expect(name).toBeFocused();
  await name.fill("Spreadsheet sintetis");
  await expect(category.locator("option")).toHaveText([
    "Belum dikategorikan",
    "Teknis",
    "Soft skill",
    "Alat",
    "Bahasa",
  ]);
  await category.selectOption({ label: "Alat" });
  const first = skills.getByRole("button", {
    name: "Spreadsheet sintetis",
    exact: true,
  });
  const firstId = await first.getAttribute("aria-controls");

  await add.click();
  await name.fill("Bahasa sintetis");
  await category.selectOption({ label: "Bahasa" });
  const second = skills.getByRole("button", {
    name: "Bahasa sintetis",
    exact: true,
  });
  const secondId = await second.getAttribute("aria-controls");
  const up = skills.getByRole("button", { name: "Naikkan Bahasa sintetis" });
  await up.focus();
  await page.keyboard.press("Enter");
  await expect(up).toBeFocused();
  await expect(up).toBeDisabled();
  await expect(
    skills
      .getByRole("listitem")
      .first()
      .getByRole("button", { name: "Bahasa sintetis", exact: true }),
  ).toBeVisible();
  await expect(
    skills.getByText("Bahasa sintetis berpindah ke urutan 1 dari 2."),
  ).toBeAttached();
  await expect(status).toHaveText("Tersimpan di perangkat");

  await page.reload();
  await expect(
    skills
      .getByRole("listitem")
      .first()
      .getByRole("button", { name: "Bahasa sintetis", exact: true }),
  ).toBeVisible();
  await expect(second).toHaveAttribute("aria-controls", secondId!);
  await expect(first).toHaveAttribute("aria-controls", firstId!);
  await second.click();
  await expect(category).toHaveValue("languages");
  await first.click();
  await expect(category).toHaveValue("tools");
  await name.fill("Spreadsheet diperbarui");
  await category.selectOption("");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();

  await skills
    .getByRole("button", { name: "Spreadsheet diperbarui", exact: true })
    .click();
  await expect(category).toHaveValue("");
  await skills.getByRole("button", { name: "Hapus keterampilan" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(second).toBeVisible();
  await expect(skills.getByRole("listitem")).toHaveCount(1);
});
