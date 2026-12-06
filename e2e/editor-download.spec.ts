import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("unduhan memakai byte PDF yang sama dengan pratinjau dan nama berkas aman", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("../Zoë / Uji");
  await page
    .getByRole("textbox", { name: "Judul CV" })
    .fill("CV sintetis untuk unduhan");

  const preview = page.getByRole("link", {
    name: "Buka pratinjau di tab baru",
  });
  const link = page.getByRole("link", { name: "Unduh PDF" });
  await expect(link).toHaveAttribute("download", "cv_Zoë Uji.pdf");
  const url = await link.getAttribute("href");
  if (!url) throw new Error("Tautan unduhan belum tersedia.");
  expect((await preview.getAttribute("href"))?.split("#")[0]).toBe(url);
  const previewBytes = await page.evaluate(async (source) => {
    const response = await fetch(source);
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, url);

  const event = page.waitForEvent("download");
  await link.click();
  const download = await event;
  expect(download.suggestedFilename().normalize("NFC")).toBe("cv_Zoë Uji.pdf");
  const bytes = await readFile(await download.path());
  expect(bytes.equals(Buffer.from(previewBytes))).toBe(true);
  expect(bytes.toString("latin1")).toContain("(CV sintetis untuk unduhan)");
  await expect(page.getByText("Unduhan PDF dimulai.")).toBeVisible();
  await download.saveAs(testInfo.outputPath("cv-unduhan.pdf"));
});

test("unduhan menunggu render terbaru dan tersedia lagi setelah percobaan ulang", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const title = page.getByRole("textbox", { name: "Judul CV" });
  const link = page.getByRole("link", { name: "Unduh PDF" });
  const unavailable = page.getByRole("button", { name: "Unduh PDF" });
  const panel = page.getByRole("region", { name: "Pratinjau CV", exact: true });

  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Nama Sintetis");
  await title.fill("Versi awal sintetis");
  await expect(link).toBeVisible();
  const previous = await link.getAttribute("href");
  if (!previous) throw new Error("PDF awal belum tersedia.");

  await page.evaluate(() => {
    const createObjectURL = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (value) => {
      if (value instanceof Blob && value.type === "application/pdf") {
        URL.createObjectURL = createObjectURL;
        throw new Error("Simulasi kegagalan membuat URL PDF");
      }
      return createObjectURL(value);
    };
  });

  await title.fill("Versi terbaru sintetis");
  await expect(unavailable).toBeDisabled();
  await expect(panel.getByRole("alert")).toBeVisible();
  await expect(unavailable).toBeDisabled();
  await expect(link).toHaveCount(0);
  await panel.getByRole("button", { name: "Coba lagi" }).click();
  await expect(link).toBeVisible();
  await expect(link).not.toHaveAttribute("href", previous);
  const event = page.waitForEvent("download");
  await link.click();
  const download = await event;
  const bytes = await readFile(await download.path());
  expect(bytes.toString("latin1")).toContain("(Versi terbaru sintetis)");
});
