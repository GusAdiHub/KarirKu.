import { expect, test, type Page } from "@playwright/test";

const portfolio = "https://example.com/portofolio-sintetis";
const project = "https://example.com/proyek-sintetis";

async function previewPdf(page: Page) {
  const link = page.getByRole("link", { name: "Buka pratinjau di tab baru" });
  const bytes = await link.evaluate(async (anchor: HTMLAnchorElement) => {
    try {
      const response = await fetch(anchor.href);
      return Array.from(new Uint8Array(await response.arrayBuffer()));
    } catch {
      return [];
    }
  });
  return Buffer.from(bytes).toString("latin1");
}

test("urutan dan visibilitas bagian mengubah pratinjau Classic dan bertahan setelah reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Tautan portofolio", exact: true })
    .fill(portfolio);
  const projectForm = page.getByRole("region", { name: "Proyek", exact: true });
  await projectForm.getByRole("button", { name: "Tambah proyek" }).click();
  await projectForm
    .getByRole("textbox", { name: "Tautan proyek", exact: true })
    .fill(project);
  await expect
    .poll(async () => {
      const pdf = await previewPdf(page);
      return pdf.includes(portfolio) && pdf.includes(project);
    })
    .toBe(true);

  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  const settings = page.getByRole("region", { name: "Bagian dokumen Classic" });
  await expect(
    settings.getByRole("checkbox", {
      name: "Tampilkan Pengalaman kerja dan magang",
    }),
  ).toBeChecked();
  const down = settings.getByRole("button", {
    name: "Turun Informasi pribadi",
  });
  await down.focus();
  await page.keyboard.press("Enter");
  await expect(down).toBeFocused();
  await expect(
    settings.getByRole("listitem").first().getByRole("checkbox"),
  ).toHaveAccessibleName("Tampilkan Ringkasan");
  const dragSource = settings.getByTitle("Seret Proyek");
  const dropTarget = settings.getByTitle("Seret Ringkasan");
  await dropTarget.evaluate((element) =>
    element.scrollIntoView({ block: "start" }),
  );
  await expect(dragSource).toBeInViewport();
  await expect(dropTarget).toBeInViewport();
  await dragSource.dragTo(dropTarget);
  await expect(
    settings.getByRole("listitem").first().getByRole("checkbox"),
  ).toHaveAccessibleName("Tampilkan Proyek");
  await expect
    .poll(async () => {
      const pdf = await previewPdf(page);
      return (
        pdf.includes(project) &&
        pdf.includes(portfolio) &&
        pdf.indexOf(project) < pdf.indexOf(portfolio)
      );
    })
    .toBe(true);

  const personal = settings.getByRole("checkbox", {
    name: "Tampilkan Informasi pribadi",
  });
  await personal.uncheck();
  await expect
    .poll(async () => {
      const pdf = await previewPdf(page);
      return pdf.includes(project) && !pdf.includes(portfolio);
    })
    .toBe(true);
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  await expect(personal).not.toBeChecked();
  await expect(
    settings.getByRole("listitem").first().getByRole("checkbox"),
  ).toHaveAccessibleName("Tampilkan Proyek");
  await page.getByRole("button", { name: "Konten", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "Tautan portofolio", exact: true }),
  ).toHaveValue(portfolio);
});

test("validasi tetap terlihat saat berganti panel dan reset menghapus draf setelah konfirmasi", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const title = page.getByRole("textbox", { name: "Judul CV" });
  const email = page.getByRole("textbox", { name: "Email", exact: true });
  const validation = page.getByText("1 kolom perlu diperbaiki.", {
    exact: false,
  });
  const reset = page.getByRole("button", { name: "Reset draf" });
  const dialog = page.getByRole("dialog", { name: "Hapus seluruh draf CV?" });
  await title.fill("Draf sintetis untuk reset");
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await email.fill("email-belum-valid");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(validation).toBeVisible();
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  await expect(validation).toBeVisible();

  await reset.click();
  await dialog.getByRole("button", { name: "Batal" }).click();
  await expect(reset).toBeFocused();
  await expect(title).toHaveValue("Draf sintetis untuk reset");
  await reset.click();
  await dialog.getByRole("button", { name: "Hapus draf" }).click();
  await expect(reset).toBeFocused();
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Belum ada draf tersimpan",
  );
  await expect(title).toHaveValue("");
  await expect(validation).toHaveCount(0);
  const preview = page.getByRole("region", { name: "Pratinjau CV" });
  await expect(
    preview.getByText("Isi data CV untuk melihat pratinjau."),
  ).toBeVisible();
  await expect(
    preview.getByRole("link", { name: "Buka pratinjau di tab baru" }),
  ).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Belum ada draf tersimpan",
  );
  await expect(title).toHaveValue("");
});
