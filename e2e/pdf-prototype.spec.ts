import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("pratinjau dan unduhan memakai PDF yang sama", async ({
  page,
}, testInfo) => {
  await page.goto("/prototipe-pdf");
  const preview = page.getByTitle("Pratinjau PDF – Panjang dan multihalaman");
  const download = page.getByRole("link", { name: "Unduh PDF" });
  await expect(download).toBeVisible();
  await expect(preview).toBeVisible();
  const url = await download.evaluate((link: HTMLAnchorElement) => link.href);
  expect(url).toMatch(/^blob:/);
  await expect(preview).toHaveAttribute("src", url);
  const expectedBytes = await download.evaluate(
    async (link: HTMLAnchorElement) => {
      const response = await fetch(link.href);
      return Array.from(new Uint8Array(await response.arrayBuffer()));
    },
  );

  const event = page.waitForEvent("download");
  await download.click();
  const file = await event;
  expect(file.suggestedFilename()).toBe("CV_Ayu_Fiktif.pdf");
  const bytes = await readFile(await file.path());
  expect(bytes.subarray(0, 5).toString("ascii")).toBe("%PDF-");
  expect(bytes.equals(Buffer.from(expectedBytes))).toBe(true);
  await file.saveAs(testInfo.outputPath("prototipe-multihalaman.pdf"));

  await page.getByLabel("Data uji").selectOption("minimal");
  await expect(download).toHaveAttribute("download", "CV_Bima_Fiktif.pdf");
  await expect(download).not.toHaveAttribute("href", url);
});
