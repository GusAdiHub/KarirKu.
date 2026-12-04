import { expect, test, type Page } from "@playwright/test";

function previewPanel(page: Page) {
  return page.getByRole("region", { name: "Pratinjau CV", exact: true });
}

function previewLink(page: Page) {
  return previewPanel(page).getByRole("link", {
    name: "Buka pratinjau di tab baru",
  });
}

async function readPreview(page: Page) {
  const bytes = await previewLink(page).evaluate(async (anchor) => {
    try {
      const response = await fetch((anchor as HTMLAnchorElement).href);
      return Array.from(new Uint8Array(await response.arrayBuffer()));
    } catch {
      // Render baru dapat mengganti URL blob sebelum pembacaan selesai.
      return [];
    }
  });
  return Buffer.from(bytes).toString("latin1");
}

test("Classic merender judul terbaru dan menyediakan pembesaran PDF", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const panel = previewPanel(page);
  const link = previewLink(page);
  const title = page.getByRole("textbox", { name: "Judul CV" });
  await expect(title).toBeEnabled();
  await expect(
    panel.getByText("Isi data CV untuk melihat pratinjau."),
  ).toBeVisible();
  await expect(link).toHaveCount(0);
  await title.fill("Draf contoh awal");
  await expect.poll(() => readPreview(page)).toContain("(Draf contoh awal)");
  await expect(link).toHaveAttribute("href", /^blob:.*#view=FitH$/);

  await panel.getByLabel("Pembesaran").selectOption("zoom=125");
  await expect(link).toHaveAttribute("href", /^blob:.*#zoom=125$/);
  if (await page.evaluate(() => navigator.pdfViewerEnabled !== false)) {
    await expect(panel.getByTitle("Pratinjau PDF CV Classic")).toHaveAttribute(
      "src",
      /^blob:.*#zoom=125&navpanes=0$/,
    );
  }

  await title.fill("Draf contoh antara");
  await title.fill("Draf contoh terbaru");
  await expect.poll(() => readPreview(page)).toContain("(Draf contoh terbaru)");
  const pdf = await readPreview(page);
  expect(pdf).toMatch(/^%PDF-/);
  expect(pdf).toMatch(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/);
  await expect(link).toHaveAttribute("href", /#zoom=125$/);
});

test("kegagalan pembaruan mempertahankan PDF sebelumnya dan dapat dicoba ulang", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const panel = previewPanel(page);
  const link = previewLink(page);
  const title = page.getByRole("textbox", { name: "Judul CV" });
  await title.fill("Pratinjau sintetis awal");
  await expect
    .poll(() => readPreview(page))
    .toContain("(Pratinjau sintetis awal)");
  const initial = await link.getAttribute("href");
  if (!initial) throw new Error("Pratinjau awal belum tersedia.");

  await page.evaluate(() => {
    const createObjectURL = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (value) => {
      if (value instanceof Blob && value.type === "application/pdf") {
        URL.createObjectURL = createObjectURL;
        throw new Error("Simulasi kegagalan membuat URL pratinjau");
      }
      return createObjectURL(value);
    };
  });

  await title.fill("Pratinjau sintetis baru");
  await expect(panel.getByRole("alert")).toHaveText(
    "Pratinjau gagal diperbarui. Versi sebelumnya masih tampil.",
  );
  await expect(link).toHaveAttribute("href", initial);
  await expect
    .poll(() => readPreview(page))
    .toContain("(Pratinjau sintetis awal)");
  await panel.getByRole("button", { name: "Coba lagi" }).click();
  await expect
    .poll(() => readPreview(page))
    .toContain("(Pratinjau sintetis baru)");
  await expect(panel.getByRole("alert")).toHaveCount(0);
});
