import { expect, test } from "@playwright/test";

test("galeri menampilkan sebelas pratinjau nyata dan menyaring kategori dengan keyboard", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/templates");
  const gallery = page.getByRole("list", {
    name: "Daftar template",
    exact: true,
  });
  await expect(gallery.getByRole("listitem")).toHaveCount(11);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);

  const details = await gallery
    .getByRole("link", { name: /^Detail template / })
    .evaluateAll((items: HTMLAnchorElement[]) =>
      items.map((item) => item.href),
    );
  await Promise.all(
    details.map(async (detail) => {
      const response = await page.request.get(detail);
      expect(response.ok()).toBe(true);
      const html = await response.text();
      const pdf = html.match(/href="(\/contoh\/[^"]+\.pdf)"/)?.[1];
      const png = html.match(/src="(\/contoh\/[^"]+\.png)"/)?.[1];
      expect(pdf).toBeTruthy();
      expect(png).toBeTruthy();
      const [image, document] = await Promise.all([
        page.request.get(png!),
        page.request.get(pdf!),
      ]);
      expect(image.headers()["content-type"]).toContain("image/png");
      expect((await document.body()).subarray(0, 5).toString()).toBe("%PDF-");
    }),
  );

  const filter = page.getByRole("radio", { name: "Semua", exact: true });
  await filter.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("radio", { name: "ATS", exact: true }),
  ).toBeChecked();
  await expect(gallery.getByRole("listitem")).toHaveCount(2);
  await page
    .getByRole("radio", { name: "ATS", exact: true })
    .press("ArrowRight");
  await expect(
    page.getByRole("radio", { name: "Modern", exact: true }),
  ).toBeChecked();
  await expect(gallery.getByRole("listitem")).toHaveCount(5);
  await expect(
    gallery.getByRole("heading", { name: "Harbor", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("radio", { name: "Kreatif", exact: true })
    .press("Space");
  await expect(gallery.getByRole("listitem")).toHaveCount(4);
  for (const name of ["Studio", "Pop", "Collage", "Gallery"]) {
    await expect(
      gallery.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
});

test("memilih template dari detail galeri menyimpan pilihan dan mempertahankan draf", async ({
  page,
}) => {
  await page.goto("/builder");
  const title = page.getByRole("textbox", { name: "Judul CV" });
  const fullName = page.getByRole("textbox", {
    name: "Nama lengkap",
    exact: true,
  });
  await title.fill("Draf galeri sintetis");
  await fullName.fill("Rani Fiktif");
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );

  await page.goto("/templates");
  await page
    .getByRole("link", { name: "Detail template Gallery", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Gallery", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Gunakan Gallery", exact: true })
    .click();
  await expect(page).toHaveURL(/\/builder\/?$/);
  await expect(title).toHaveValue("Draf galeri sintetis");
  await expect(fullName).toHaveValue("Rani Fiktif");
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await expect(
    page.getByRole("radio", { name: "Gallery", exact: true }),
  ).toBeChecked();
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await expect(fullName).toHaveValue("Rani Fiktif");
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await expect(
    page.getByRole("radio", { name: "Gallery", exact: true }),
  ).toBeChecked();
});
