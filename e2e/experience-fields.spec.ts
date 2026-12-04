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
  await expect(field("Perusahaan")).toBeFocused();
  await field("Perusahaan").fill("Perusahaan Sintetis A");
  await field("Jabatan").fill("Staf");
  await field("Pencapaian").fill(outcomes);
  const first = section.getByRole("button", { name: "Perusahaan Sintetis A" });
  await add.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await field("Perusahaan").fill("Perusahaan Sintetis B");
  await field("Jenis kerja").fill("Magang");
  const second = section.getByRole("button", { name: "Perusahaan Sintetis B" });
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(field("Jenis kerja")).toHaveValue("Magang");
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
