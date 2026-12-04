import { expect, test } from "@playwright/test";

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
  await institution.fill("Kampus Sintetis A");
  await education
    .getByRole("textbox", { name: "Gelar", exact: true })
    .fill("Sarjana");
  await education
    .getByRole("textbox", { name: "Tanggal mulai", exact: true })
    .fill("2020");
  await education
    .getByRole("textbox", { name: "Tanggal lulus", exact: true })
    .fill("2024-06");
  await education
    .getByRole("textbox", { name: "Deskripsi pendidikan", exact: true })
    .fill("Deskripsi sintetis.");
  const first = education.getByRole("button", { name: "Kampus Sintetis A" });
  const firstId = await first.getAttribute("aria-controls");
  await add.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(institution).toHaveCount(1);
  await expect(institution).toBeFocused();
  await institution.fill("Kampus Sintetis B");
  await education
    .getByRole("textbox", { name: "IPK (opsional)", exact: true })
    .fill("3,75 / 4,00");
  const second = education.getByRole("button", { name: "Kampus Sintetis B" });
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
    education.getByRole("textbox", { name: "Tanggal mulai", exact: true }),
  ).toHaveValue("2020");
  await expect(
    education.getByRole("textbox", { name: "Tanggal lulus", exact: true }),
  ).toHaveValue("2024-06");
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
