import { expect, test } from "@playwright/test";

test("isi CV tetap di browser selama simpan, muat ulang, unduh, dan reset", async ({
  context,
  page,
  baseURL,
}) => {
  if (!baseURL) throw new Error("Alamat aplikasi uji belum dikonfigurasi.");
  const origin = new URL(baseURL).origin;
  const marker = "KarirKuPrivasiUji7492";
  const markup = `<b data-uji-privasi>${marker}</b>`;
  const externalRequests: string[] = [];
  let requestWithDraft = false;
  let logWithDraft = false;

  context.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    if (url.origin !== origin) externalRequests.push(url.origin);
    requestWithDraft ||= [
      request.url(),
      request.postData() ?? "",
      ...Object.values(request.headers()),
    ].some((value) => value.includes(marker));
  });
  page.on("console", (message) => {
    logWithDraft ||= message.text().includes(marker);
  });

  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  const name = page.getByRole("textbox", { name: "Nama lengkap", exact: true });
  const summary = page.getByRole("textbox", { name: "Ringkasan", exact: true });
  await name.fill(marker);
  await summary.fill(markup);
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(summary).toHaveValue(markup);
  await expect(page.locator("[data-uji-privasi]")).toHaveCount(0);

  const link = page.getByRole("link", { name: "Unduh PDF" });
  await expect(link).toHaveAttribute("href", /^blob:/);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    link.click(),
  ]);
  expect(await download.failure()).toBeNull();

  await page.getByRole("button", { name: "Reset draf" }).click();
  await page.getByRole("button", { name: "Hapus draf" }).click();
  await expect(status).toHaveText("Belum ada draf tersimpan");
  await page.reload();
  await expect(name).toHaveValue("");
  await expect(summary).toHaveValue("");
  expect(externalRequests).toEqual([]);
  expect(requestWithDraft).toBe(false);
  expect(logWithDraft).toBe(false);
});
