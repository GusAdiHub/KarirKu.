import { expect, test } from "@playwright/test";

test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

test("editor mobile bisa berganti panel, mengunduh PDF, dan menghapus draf dengan sentuhan", async ({
  page,
}) => {
  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  await expect(status).toHaveText("Belum ada draf tersimpan");
  await page.getByRole("textbox", { name: "Nama lengkap" }).fill("Uji Sentuh");
  await expect(status).toHaveText("Tersimpan di perangkat");

  const modes = page.getByRole("group", { name: "Mode editor" });
  const preview = page.getByRole("region", { name: "Pratinjau CV" });
  const name = page.getByRole("textbox", { name: "Nama lengkap" });
  await modes.getByRole("button", { name: "Pratinjau" }).tap();
  await expect(preview).toBeVisible();
  await expect(name).toBeHidden();
  const link = page.getByRole("link", { name: "Unduh PDF" });
  await expect(link).toHaveAttribute("href", /^blob:/);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    link.tap(),
  ]);
  expect(await download.failure()).toBeNull();
  expect(download.suggestedFilename()).toBe("CV_Uji_Sentuh.pdf");

  await modes.getByRole("button", { name: "Edit" }).tap();
  await expect(name).toHaveValue("Uji Sentuh");
  await page.getByRole("button", { name: "Reset draf" }).tap();
  const dialog = page.getByRole("dialog", { name: "Hapus seluruh draf CV?" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Hapus draf" }).tap();
  await expect(status).toHaveText("Belum ada draf tersimpan");
  await page.reload();
  await expect(name).toHaveValue("");
});
