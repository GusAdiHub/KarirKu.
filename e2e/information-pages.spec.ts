import { expect, test } from "@playwright/test";

test("halaman informasi terhubung lewat footer dan FAQ dapat dibuka dengan keyboard", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const footer = page.getByRole("navigation", { name: "Informasi KarirKu" });
  const feedback = footer.getByRole("link", { name: "Umpan balik (GitHub)" });
  await expect(feedback).toBeVisible();
  await expect(feedback).toHaveAttribute(
    "href",
    "https://github.com/GusAdiHub/KarirKu./issues",
  );

  for (const [label, path, heading] of [
    ["Tentang", "about", "Tentang KarirKu"],
    ["Panduan", "guide", "Panduan Menulis CV"],
    ["Privasi", "privacy", "Privasi"],
    ["Ketentuan", "terms", "Ketentuan Penggunaan"],
    ["FAQ", "faq", "Pertanyaan Umum"],
  ]) {
    await footer.getByRole("link", { name: label, exact: true }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`/${path}/?$`));
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }

  const question = page.getByText(
    "Bisakah saya membuka draf di perangkat lain?",
    { exact: true },
  );
  await question.focus();
  await page.keyboard.press("Enter");
  const privacy = page
    .getByRole("main")
    .getByRole("link", { name: "Privasi", exact: true });
  await expect(privacy).toBeVisible();
  await privacy.press("Enter");
  await expect(page).toHaveURL(/\/privacy\/?$/);
});
