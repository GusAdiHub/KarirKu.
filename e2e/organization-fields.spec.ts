import { expect, test } from "@playwright/test";

test("dua organisasi menyimpan posisi, tanggung jawab dan pencapaian secara terpisah", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/builder");
  const region = page.getByRole("region", { name: "Organisasi", exact: true });
  const field = (name: string) =>
    region.getByRole("textbox", { name, exact: true });
  const add = region.getByRole("button", { name: "Tambah organisasi" });
  const status = page.getByRole("main").getByRole("status");
  const outcomes = "Pencapaian sintetis A.\nPencapaian sintetis B.";
  await add.click();
  await expect(field("Nama organisasi")).toBeFocused();
  await field("Nama organisasi").fill("Organisasi Sintetis A");
  await field("Posisi di organisasi").fill("Koordinator");
  await field("Tanggung jawab").fill("Mengatur kegiatan sintetis.");
  await field("Pencapaian").fill(outcomes);
  await field("Tanggal mulai organisasi").fill("2020");
  await field("Tanggal akhir organisasi").fill("2022-06");
  const first = region.getByRole("button", { name: "Organisasi Sintetis A" });

  await add.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await field("Nama organisasi").fill("Organisasi Sintetis B");
  const second = region.getByRole("button", { name: "Organisasi Sintetis B" });
  await expect(status).toHaveText("Tersimpan di perangkat");

  await page.reload();
  await first.click();
  await expect(field("Posisi di organisasi")).toHaveValue("Koordinator");
  await expect(field("Tanggung jawab")).toHaveValue(
    "Mengatur kegiatan sintetis.",
  );
  await expect(field("Pencapaian")).toHaveValue(outcomes);
  await expect(field("Tanggal mulai organisasi")).toHaveValue("2020");
  await expect(field("Tanggal akhir organisasi")).toHaveValue("2022-06");
  await field("Tanggung jawab").fill(
    "Tanggung jawab sintetis yang diperbarui.",
  );
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await first.click();
  await expect(field("Tanggung jawab")).toHaveValue(
    "Tanggung jawab sintetis yang diperbarui.",
  );
  await second.click();
  await expect(field("Tanggung jawab")).toHaveValue("");
  await expect(field("Pencapaian")).toHaveValue("");

  await region.getByRole("button", { name: "Hapus organisasi" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Hapus entri" })
    .click();
  await expect(add).toBeFocused();
  await expect(status).toHaveText("Tersimpan di perangkat");
  await page.reload();
  await expect(second).toHaveCount(0);
  await first.click();
  await expect(field("Pencapaian")).toHaveValue(outcomes);
});
