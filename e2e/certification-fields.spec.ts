import { expect, test } from "@playwright/test";

test("sertifikasi dapat ditambah, disunting dan dihapus dengan masa berlaku opsional", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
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
  await expect(field("Tanggal kedaluwarsa (opsional)")).toHaveValue("2028-06");
  await field("Tanggal kedaluwarsa (opsional)").fill("");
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
