import { expect, test } from "@playwright/test";

test("dua proyek menyimpan detail dan alat atau metode secara terpisah", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const region = page.getByRole("region", { name: "Proyek", exact: true });
  const field = (name: string) =>
    region.getByRole("textbox", { name, exact: true });
  const add = region.getByRole("button", { name: "Tambah proyek" });
  const status = page.getByRole("main").getByRole("status");
  await add.click();
  await expect(field("Nama proyek")).toBeFocused();
  await field("Nama proyek").fill("Proyek Sintetis A");
  await field("Peran dalam proyek").fill("Koordinator");
  await field("Deskripsi proyek").fill("Deskripsi proyek sintetis.");
  await field("Alat atau metode (opsional)").fill(
    "Excel\n\n  Survei lapangan ",
  );
  const first = region.getByRole("button", {
    name: "Proyek Sintetis A",
    exact: true,
  });

  await add.click();
  await field("Nama proyek").fill("Proyek Sintetis B");
  await field("Alat atau metode (opsional)").fill("Wawancara");
  const second = region.getByRole("button", {
    name: "Proyek Sintetis B",
    exact: true,
  });
  await expect(status).toHaveText("Tersimpan di perangkat");

  await page.reload();
  await first.click();
  await expect(field("Peran dalam proyek")).toHaveValue("Koordinator");
  await expect(field("Deskripsi proyek")).toHaveValue(
    "Deskripsi proyek sintetis.",
  );
  await expect(field("Alat atau metode (opsional)")).toHaveValue(
    "Excel\nSurvei lapangan",
  );
  await second.click();
  await expect(field("Alat atau metode (opsional)")).toHaveValue("Wawancara");
  await expect(field("Peran dalam proyek")).toHaveValue("");
  await field("Alat atau metode (opsional)").fill("Observasi");
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await second.click();
  await expect(field("Alat atau metode (opsional)")).toHaveValue("Observasi");

  await region.getByRole("button", { name: "Hapus proyek" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(first).toBeVisible();
  await expect(second).toHaveCount(0);
});

test("tautan proyek dan pendukung menolak nilai yang tidak valid", async ({
  page,
}) => {
  await page.goto("/builder");
  const region = page.getByRole("region", { name: "Proyek", exact: true });
  const project = region.getByRole("textbox", {
    name: "Tautan proyek",
    exact: true,
  });
  const repository = region.getByRole("textbox", {
    name: "Tautan pendukung (opsional)",
    exact: true,
  });
  const status = page.getByRole("main").getByRole("status");
  await region.getByRole("button", { name: "Tambah proyek" }).click();
  await project.fill("https://example.com/proyek-sintetis");
  await repository.fill("https://example.com/repositori-sintetis");
  await expect(status).toHaveText("Tersimpan di perangkat");

  await project.fill("javascript:void(0)");
  await repository.fill("https://uji:uji@example.com/");
  for (const link of [project, repository]) {
    await expect(link).toHaveAttribute("aria-invalid", "true");
    await expect(link).toHaveAccessibleDescription(
      /HTTP atau HTTPS absolut tanpa kredensial/,
    );
  }
  await page.reload();
  await region.getByRole("button", { name: "Proyek 1", exact: true }).click();
  await expect(project).toHaveValue("https://example.com/proyek-sintetis");
  await expect(repository).toHaveValue(
    "https://example.com/repositori-sintetis",
  );
});
