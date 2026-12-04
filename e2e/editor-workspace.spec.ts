import { expect, test } from "@playwright/test";

test("mode Edit dan Pratinjau dapat dioperasikan dengan keyboard pada layar kecil", async ({
  browserName,
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/builder");
  const mode = page.getByRole("group", { name: "Mode editor" });
  const edit = mode.getByRole("button", { name: "Edit", exact: true });
  const preview = mode.getByRole("button", { name: "Pratinjau", exact: true });
  const editPanel = page.getByRole("region", { name: "Pengaturan CV" });
  const previewPanel = page.getByRole("region", { name: "Pratinjau CV" });
  await expect(editPanel).toBeVisible();
  await expect(previewPanel).toBeHidden();
  // WebKit di macOS memakai Option+Tab untuk memasukkan tombol ke urutan fokus.
  const tab =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await edit.focus();
  await page.keyboard.press(tab);
  await expect(preview).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(preview).toBeFocused();
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  await expect(editPanel).toBeHidden();
  await expect(previewPanel).toBeVisible();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(edit).toBeFocused();
  await page.keyboard.press("Space");
  await expect(editPanel).toBeVisible();
  await expect(previewPanel).toBeHidden();
});

test("kerangka editor menyesuaikan tata letak pada enam lebar layar", async ({
  page,
}) => {
  await page.goto("/builder");
  const mode = page.getByRole("group", { name: "Mode editor" });
  const preview = page.getByRole("region", { name: "Pratinjau CV" });
  for (const width of [320, 360, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    if (width < 1024) {
      await expect(mode).toBeVisible();
      await expect(preview).toBeHidden();
    } else {
      await expect(mode).toBeHidden();
      await expect(preview).toBeVisible();
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  const previewButton = page.getByRole("button", {
    name: "Pratinjau",
    exact: true,
  });
  await previewButton.focus();
  await page.keyboard.press("Enter");
  await expect(preview).toBeFocused();
  await page.getByRole("button", { name: "Template" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Template", exact: true }),
  ).toBeVisible();
});

test("judul draf tersimpan dan dapat dimuat kembali dari IndexedDB", async ({
  page,
}) => {
  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  const title = page.getByRole("textbox", { name: "Judul CV" });
  await expect(status).toHaveText("Belum ada draf tersimpan");
  await title.fill("Judul CV sintetis");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await expect(title).toHaveValue("Judul CV sintetis");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
});

test("penyimpanan yang ditolak menampilkan kegagalan dan mempertahankan judul di memori", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      get() {
        throw new DOMException("Diblokir untuk pengujian", "SecurityError");
      },
    });
  });
  await page.goto("/builder");
  const status = page.getByRole("main").getByRole("status");
  await expect(status).toHaveText("Penyimpanan browser tidak tersedia.");
  const title = page.getByRole("textbox", { name: "Judul CV" });
  await title.fill("Draf sintetis dalam memori");
  await page.getByRole("button", { name: "Coba lagi" }).click();
  await expect(status).toHaveText("Penyimpanan browser tidak tersedia.");
  await expect(title).toHaveValue("Draf sintetis dalam memori");
});
