import { expect, test } from "@playwright/test";

test("beranda responsif dan menautkan contoh Classic serta editor", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(
    page.getByRole("heading", { name: "Langkah besar dimulai dari satu CV." }),
  ).toBeVisible();

  for (const width of [320, 360, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  const sample = await page.request.get("/contoh/classic.pdf");
  expect((await sample.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.getByRole("link", { name: "Lihat template", exact: true }).click();
  await expect(page).toHaveURL(/\/templates\/?$/);
  await page
    .getByRole("link", { name: "Mulai buat CV", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/builder$/);
});

test("beranda mengenali draf dan perubahan pada showcase terpisah dari draf", async ({
  page,
}) => {
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Judul CV" })
    .fill("Draf audit sintetis");
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.goto("/");
  const openDraft = page.getByRole("link", { name: "Lanjutkan draf" });
  await expect(openDraft).toBeVisible();
  await page
    .getByRole("textbox", { name: "Nama lengkap" })
    .fill("Nama demo sintetis");
  await expect(page.getByTitle("Pratinjau dokumen Classic")).toHaveAttribute(
    "src",
    /^blob:/,
  );
  await openDraft.click();
  await expect(page.getByRole("textbox", { name: "Judul CV" })).toHaveValue(
    "Draf audit sintetis",
  );
  await expect(page.getByRole("textbox", { name: "Nama lengkap" })).toHaveValue(
    "",
  );
});
