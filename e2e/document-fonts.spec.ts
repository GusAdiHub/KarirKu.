import { expect, test } from "@playwright/test";

test("empat font lokal tertanam dalam PDF dan tersimpan terpisah per template", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Rani Fiktif");
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill("Zoë, café, Łódź, ășț, Việt, résumé, €.");
  const appearance = page.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  const templatePanel = page.getByRole("button", {
    name: "Template",
    exact: true,
  });
  const font = page.getByRole("combobox", {
    name: "Font dokumen",
    exact: true,
  });
  const download = page.getByRole("link", { name: "Unduh PDF", exact: true });
  await appearance.click();
  await expect(font).toHaveValue("Inter");

  async function embedded(postscriptName: string) {
    await expect
      .poll(
        async () => {
          if ((await download.count()) === 0) return false;
          return download.evaluate(async (link: HTMLAnchorElement, name) => {
            try {
              const response = await fetch(link.href);
              if (!response.ok) return false;
              const raw = new TextDecoder("latin1").decode(
                await response.arrayBuffer(),
              );
              return raw.includes("/FontFile2") && raw.includes("+" + name);
            } catch {
              return false;
            }
          }, postscriptName);
        },
        { timeout: 15_000 },
      )
      .toBe(true);
  }

  await embedded("InterVariable");
  for (const [family, postscriptName] of [
    ["Noto Sans", "NotoSans-Regular"],
    ["Noto Serif", "NotoSerif-Regular"],
    ["Liberation Sans", "LiberationSans"],
  ]) {
    await font.selectOption(family);
    await embedded(postscriptName);
  }

  await templatePanel.click();
  await page.getByRole("radio", { name: "Nordic", exact: true }).check();
  await appearance.click();
  await expect(font).toHaveValue("Inter");
  await font.selectOption("Noto Serif");
  await embedded("NotoSerif-Regular");
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.reload();
  await appearance.click();
  await expect(font).toHaveValue("Noto Serif");
  await templatePanel.click();
  await page.getByRole("radio", { name: "Classic", exact: true }).check();
  await appearance.click();
  await expect(font).toHaveValue("Liberation Sans");
  await embedded("LiberationSans");
});
