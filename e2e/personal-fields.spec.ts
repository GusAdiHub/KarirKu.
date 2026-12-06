import { expect, test } from "@playwright/test";

test("data pribadi dan ringkasan tersimpan dengan kolom opsional kosong", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  const summary = page.getByLabel("Ringkasan", { exact: true });
  const email = page.getByLabel("Email", { exact: true });
  const name = page.getByLabel("Nama lengkap", { exact: true });
  const profile = page.getByLabel("Tautan tambahan (opsional)", {
    exact: true,
  });
  const text = "Ringkasan sintetis.\nBaris kedua.";
  await expect(status).toHaveText("Belum ada draf tersimpan");
  await email.fill("uji@example.com");
  await profile.fill("https://example.com/katalog-usaha");
  await summary.fill(text);
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(email).toHaveValue("uji@example.com");
  await expect(summary).toHaveValue(text);
  await expect(name).toHaveValue("");
  await expect(profile).toHaveValue("https://example.com/katalog-usaha");
  await email.fill("");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await expect(email).toHaveValue("");
  await expect(summary).toHaveValue(text);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("email dan tautan tidak valid dapat diperbaiki tanpa menghapus nilai tersimpan", async ({
  page,
}) => {
  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  const email = page.getByLabel("Email", { exact: true });
  const portfolio = page.getByLabel("Tautan portofolio", { exact: true });
  await email.fill("awal@example.com");
  await portfolio.fill("https://example.com/portofolio");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await email.fill("alamat-kurang-lengkap");
  await portfolio.fill("/tautan-relatif");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(portfolio).toHaveAccessibleDescription(/HTTP atau HTTPS/);
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await page.getByRole("button", { name: "Konten", exact: true }).click();
  await expect(email).toHaveValue("alamat-kurang-lengkap");
  await expect(portfolio).toHaveValue("/tautan-relatif");
  await page.reload();
  await expect(email).toHaveValue("awal@example.com");
  await expect(portfolio).toHaveValue("https://example.com/portofolio");
  await email.fill("baru@example.com");
  await expect(email).not.toHaveAttribute("aria-invalid", "true");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(email).toHaveValue("baru@example.com");
});
