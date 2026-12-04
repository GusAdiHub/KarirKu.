import { expect, test } from "@playwright/test";

test("fondasi responsif di enam ukuran layar dan memuat font lokal", async ({
  page,
}) => {
  const externalFonts: string[] = [];
  page.on("request", (request) => {
    if (
      request.resourceType() === "font" &&
      new URL(request.url()).origin !== new URL(page.url()).origin
    ) {
      externalFonts.push(request.url());
    }
  });

  await page.goto("/sistem-desain");
  const title = page.getByRole("heading", { name: "Sistem desain" });
  await expect(title).toBeVisible();
  for (const width of [320, 360, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
      `overflow pada ${width} px`,
    ).toBe(true);
    const bounds = await page
      .getByRole("button", { name: "Periksa email" })
      .boundingBox();
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    expect(bounds?.width).toBeGreaterThanOrEqual(44);
  }

  const fonts = await page.evaluate(async () => {
    const weights = ["600 40px Geist", "400 16px Inter"];
    return Promise.all(
      weights.map(async (font) => {
        const faces = await document.fonts.load(font, "KarirKu");
        return faces.some((face) => face.status === "loaded");
      }),
    );
  });
  expect(fonts).toEqual([true, true]);
  expect(externalFonts).toEqual([]);
});

test("form, dialog, dan accordion dapat dioperasikan dengan keyboard", async ({
  page,
}) => {
  await page.goto("/sistem-desain");
  const home = page.getByRole("link", { name: "karirku." });
  const jump = page.getByRole("link", { name: "Komponen" });
  const input = page.getByRole("textbox", { name: "Alamat email contoh" });
  const submit = page.getByRole("button", { name: "Periksa email" });
  const reset = page.getByRole("button", { name: "Kosongkan contoh" });

  await page.keyboard.press("Tab");
  await expect(home).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(jump).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();
  await expect(input).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await expect(submit).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(input).toBeFocused();
  await expect(input).toHaveAccessibleDescription(
    /Masukkan alamat email contoh/,
  );

  await page.keyboard.type("ayu@example.com");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText(
    "Format email sudah benar.",
  );
  await page.keyboard.press("Tab");
  await expect(submit).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(reset).toBeFocused();
  await page.keyboard.press("Space");

  const dialog = page.getByRole("dialog", {
    name: "Kosongkan formulir contoh?",
  });
  const cancel = dialog.getByRole("button", { name: "Batal" });
  const confirm = dialog.getByRole("button", { name: "Kosongkan" });
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(confirm).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(reset).toBeFocused();
  await expect(input).toHaveValue("ayu@example.com");

  await page.keyboard.press("Enter");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(confirm).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(reset).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(page.getByRole("status")).toHaveText(
    "Formulir contoh dikosongkan.",
  );

  await page.keyboard.press("Tab");
  await expect(
    page.getByText("Cara kerja contoh", { exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Space");
  await expect(
    page.getByText("Pemeriksaan email berjalan di halaman ini.", {
      exact: false,
    }),
  ).toBeVisible();
});

test("warna kontrol memenuhi ambang kontras dan gerak mengikuti preferensi", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/sistem-desain");
  await expect(page.getByRole("button", { name: "Periksa email" })).toHaveCSS(
    "transition-duration",
    "0s",
  );
  const pending = page.getByRole("button", { name: "Memproses…" });
  await expect(pending).toBeDisabled();
  await expect(pending).toHaveAttribute("aria-busy", "true");
  await expect(pending).toHaveCSS("background-color", "rgb(248, 249, 246)");

  const checks = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    function luminance(token: string) {
      const color = style
        .getPropertyValue(`--color-${token}`)
        .trim()
        .replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3");
      const channels = color.slice(1).match(/.{2}/g) ?? [];
      if (channels.length !== 3)
        throw new Error(`Token warna tidak valid: ${token}`);
      const [red, green, blue] = channels.map((value) => {
        const channel = Number.parseInt(value, 16) / 255;
        return channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    }
    const pairs = [
      { foreground: "surface", background: "primary", threshold: 4.5 },
      { foreground: "surface", background: "primary-hover", threshold: 4.5 },
      { foreground: "ink", background: "canvas", threshold: 4.5 },
      { foreground: "ink", background: "selected", threshold: 4.5 },
      { foreground: "muted", background: "surface", threshold: 4.5 },
      { foreground: "muted", background: "canvas", threshold: 4.5 },
      { foreground: "surface", background: "error", threshold: 4.5 },
      { foreground: "error", background: "error-bg", threshold: 4.5 },
      { foreground: "input-border", background: "surface", threshold: 3 },
      { foreground: "input-border", background: "canvas", threshold: 3 },
      { foreground: "input-border", background: "selected", threshold: 3 },
      { foreground: "primary", background: "surface", threshold: 3 },
      { foreground: "primary", background: "canvas", threshold: 3 },
      { foreground: "primary", background: "selected", threshold: 3 },
    ];
    return pairs.map(({ foreground, background, threshold }) => {
      const values = [luminance(foreground), luminance(background)];
      const ratio = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
      return { foreground, background, threshold, ratio };
    });
  });
  for (const check of checks) {
    expect(
      check.ratio,
      `${check.foreground} terhadap ${check.background}`,
    ).toBeGreaterThanOrEqual(check.threshold);
  }
});
