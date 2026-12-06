import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { expect, test, type Page } from "@playwright/test";

const name = "Bima Fiktif";
const filename = "cv_Bima Fiktif.pdf";
const portfolio = "https://example.com/a";
const linkedin = "https://example.com/linkedin-sintetis";
const github = "https://github.com/profil-sintetis";
const summary = "Résumé sintetis, Việt dan Łódź.";
const paragraphs = Array.from(
  { length: 36 },
  (_, index) =>
    `Catatan uji ${String(index + 1).padStart(2, "0")}. ${"Mendokumentasikan alur kerja dan memeriksa hasil proyek sintetis. ".repeat(3).trim()}`,
);

test.use({ channel: "chromium" });

async function chooseTemplate(page: Page, name: string) {
  await page.getByRole("button", { name: "Template", exact: true }).click();
  await page.getByRole("radio", { name, exact: true }).check();
}

async function openDownloadOptions(page: Page) {
  await page.getByRole("button", { name: "Unduh PDF", exact: true }).click();
  const options = page.getByRole("group", { name: "Pilihan unduhan PDF" });
  await expect(options).toBeVisible();
  return options;
}

async function previewBytes(page: Page, source: string) {
  const bytes = await page.evaluate(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error("PDF pratinjau tidak dapat dibaca.");
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }, source);
  return Buffer.from(bytes);
}

for (const [template, nameColor, headingColor] of [
  ["Horizon", "#171717", "#536B52"],
  ["Metro", "#171717", "#126B69"],
  ["Harbor", "#171717", "#15334C"],
  ["Studio", "#171717", "#A45138"],
  ["Pop", "#FFFFFF", "#171717"],
  ["Collage", "#171717", "#171717"],
  ["Gallery", "#171717", "#153D59"],
] as const) {
  test(`${template} mengunduh draf panjang tanpa foto dengan isi yang utuh`, async ({
    page,
  }, testInfo) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/builder");
    await page
      .getByRole("textbox", { name: "Nama lengkap", exact: true })
      .fill(name);
    await page
      .getByRole("textbox", { name: "Tautan portofolio", exact: true })
      .fill(portfolio);
    if (template === "Studio") {
      await page
        .getByRole("textbox", { name: "Tautan LinkedIn", exact: true })
        .fill(linkedin);
      await page
        .getByRole("textbox", {
          name: "Tautan tambahan (opsional)",
          exact: true,
        })
        .fill(github);
    }
    await page
      .getByRole("textbox", { name: "Ringkasan", exact: true })
      .fill(summary);
    await page
      .getByRole("button", { name: "Tambah pengalaman", exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Jabatan", exact: true })
      .fill("Peran Sintetis");
    const studioExperienceRows = [
      "Peran Sintetis",
      "Perusahaan Contoh",
      "Mulai Agustus 2026",
    ];
    if (template === "Studio") {
      await page
        .getByRole("textbox", { name: "Perusahaan atau instansi", exact: true })
        .fill(studioExperienceRows[1]);
      await page
        .getByRole("textbox", { name: "Tanggal mulai kerja", exact: true })
        .fill("2026-08");
    }
    await page
      .getByRole("textbox", { name: "Deskripsi pekerjaan", exact: true })
      .fill(paragraphs.join("\n\n"));
    await page
      .getByRole("button", { name: "Tambah magang", exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Peran magang", exact: true })
      .fill("Peran Magang Sintetis");
    await chooseTemplate(page, template);

    const downloadScope =
      template === "Studio" ? await openDownloadOptions(page) : page;
    const preview = page.getByTitle(`Pratinjau PDF CV ${template}`);
    const downloadLink = downloadScope.getByRole("link", {
      name: template === "Studio" ? "Unduh PDF Softcopy" : "Unduh PDF",
      exact: true,
    });
    await expect(preview).toBeVisible({ timeout: 15_000 });
    await expect(downloadLink).toHaveAttribute("download", filename);
    const source = (await preview.getAttribute("src"))?.split("#")[0];
    if (!source) throw new Error("Penampil PDF tidak memiliki URL.");
    await expect(downloadLink).toHaveAttribute("href", source);
    const previewed = await previewBytes(page, source);
    const awaitedDownload = page.waitForEvent("download");
    await downloadLink.click();
    const download = await awaitedDownload;
    expect(download.suggestedFilename()).toBe(filename);
    const path = testInfo.outputPath(filename);
    await download.saveAs(path);
    const downloaded = await readFile(path);
    expect(downloaded.equals(previewed)).toBe(true);
    const raw = downloaded.toString("latin1");
    expect(raw).toMatch(/\/Count (?:[2-9]|\d{2,})\b/);
    expect(raw).not.toContain("/Subtype /Image");

    const expectedFile = testInfo.outputPath("ekspektasi.json");
    await writeFile(
      expectedFile,
      JSON.stringify({
        filename,
        minPages: 2,
        firstPageColors: {
          [name]: nameColor,
          Ringkasan: headingColor,
        },
        firstPageRows: template === "Studio" ? studioExperienceRows : undefined,
        readingOrder: [
          ...(template === "Studio"
            ? [name, "Tautan profil", "LinkedIn · GitHub · Portofolio"]
            : template === "Harbor"
              ? [portfolio, name]
              : [name, portfolio]),
          "Ringkasan",
          summary,
          "Pengalaman Kerja",
          ...(template === "Studio"
            ? studioExperienceRows
            : ["Peran Sintetis"]),
          ...paragraphs,
          "Pengalaman Magang",
          "Peran Magang Sintetis",
        ],
        links:
          template === "Studio" ? [linkedin, github, portfolio] : [portfolio],
        linkLabels:
          template === "Studio"
            ? {
                [linkedin]: "LinkedIn",
                [github]: "GitHub",
                [portfolio]: "Portofolio",
              }
            : undefined,
        excludedText:
          template === "Studio"
            ? ["Sertifikasi", linkedin, github, portfolio]
            : ["Sertifikasi"],
      }),
    );
    if (process.platform === "darwin") {
      const { stdout } = await promisify(execFile)(
        "swift",
        [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
        { timeout: 60_000 },
      );
      console.log(stdout.trim());
    } else {
      testInfo.annotations.push({
        type: "PDFKit",
        description: "Ekstraksi PDFKit memerlukan macOS.",
      });
    }
  });
}

test("Harbor mempertahankan kata utuh di sidebar dan merapikan lanjutan poin", async ({
  page,
}, testInfo) => {
  test.skip(
    process.platform !== "darwin",
    "Pemeriksaan tata letak PDF memakai PDFKit.",
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  await page
    .getByRole("button", { name: "Tambah keterampilan", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama keterampilan", exact: true })
    .fill("Manajemen Dokumentasi Teknis");
  await page
    .getByRole("button", { name: "Tambah pengalaman", exact: true })
    .click();
  const bullet =
    "Mendokumentasikan alur kerja, mengatur pengujian dan memastikan hasil survei dapat dilanjutkan anggota tim berikutnya.";
  await page
    .getByRole("textbox", { name: "Pencapaian", exact: true })
    .fill(bullet);
  await chooseTemplate(page, "Harbor");
  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Margin", exact: true })
    .selectOption("20");
  await page
    .getByRole("combobox", { name: "Ukuran teks", exact: true })
    .selectOption("12");
  const link = page.getByRole("link", { name: "Unduh PDF", exact: true });
  const downloaded = page.waitForEvent("download");
  await link.click();
  const path = testInfo.outputPath(filename);
  await (await downloaded).saveAs(path);
  const expectedFile = testInfo.outputPath("ekspektasi-pemenggalan.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename,
      minPages: 1,
      readingOrder: [
        "Keterampilan",
        "Manajemen Dokumentasi Teknis",
        name,
        "Pengalaman Kerja",
        bullet,
      ],
      hangingBulletStart: "• Mendokumentasikan",
      links: [],
      excludedText: [],
    }),
  );
  const { stdout } = await promisify(execFile)(
    "swift",
    [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
    { timeout: 30_000 },
  );
  console.log(stdout.trim());
});

test("Studio menjaga tautan proyek pendek bersama konteksnya saat berganti halaman", async ({
  page,
}, testInfo) => {
  test.skip(
    process.platform !== "darwin",
    "Pemeriksaan tata letak PDF memakai PDFKit.",
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill("Ayu Fiktif");
  await page
    .getByRole("textbox", { name: "Posisi atau bidang", exact: true })
    .fill("Asisten Peneliti");
  await page
    .getByRole("textbox", { name: "Ringkasan", exact: true })
    .fill("Catatan sintetis untuk mengisi ruang halaman PDF.\n".repeat(34));
  await page
    .getByRole("button", { name: "Tambah proyek", exact: true })
    .click();
  const project = "Proyek Sintetis";
  const closing = "Kalimat penutup menerangkan hasil survei.";
  const url = "https://example.com/proyek-sintetis";
  const repoUrl = "https://example.com/repositori-sintetis";
  const credentialUrl = "https://example.com/kredensial-sintetis";
  await page
    .getByRole("textbox", { name: "Nama proyek", exact: true })
    .fill(project);
  await page
    .getByRole("textbox", { name: "Peran dalam proyek", exact: true })
    .fill("Pewawancara");
  await page
    .getByRole("textbox", { name: "Alat atau metode (opsional)", exact: true })
    .fill("Survei lapangan");
  await page
    .getByRole("textbox", { name: "Deskripsi proyek", exact: true })
    .fill(`Deskripsi proyek sintetis terdiri dari dua baris.\n${closing}`);
  await page
    .getByRole("textbox", { name: "Tautan proyek", exact: true })
    .fill(url);
  await page
    .getByRole("textbox", { name: "Tautan pendukung (opsional)", exact: true })
    .fill(repoUrl);
  await page
    .getByRole("button", { name: "Tambah sertifikasi", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama sertifikasi", exact: true })
    .fill("Sertifikat Sintetis");
  await page
    .getByRole("textbox", { name: "Tanggal terbit", exact: true })
    .fill("2025-08");
  await page
    .getByRole("textbox", { name: "Tautan kredensial (opsional)", exact: true })
    .fill(credentialUrl);
  await chooseTemplate(page, "Studio");

  const options = await openDownloadOptions(page);
  const preview = page.getByTitle("Pratinjau PDF CV Studio");
  const link = options.getByRole("link", {
    name: "Unduh PDF Softcopy",
    exact: true,
  });
  await expect(preview).toBeVisible();
  const source = (await preview.getAttribute("src"))?.split("#")[0];
  await expect(link).toHaveAttribute("href", source ?? "");
  const downloaded = page.waitForEvent("download");
  await link.click();
  const file = await downloaded;
  const path = testInfo.outputPath(file.suggestedFilename());
  await file.saveAs(path);
  const expectedFile = testInfo.outputPath("ekspektasi-proyek.json");
  await writeFile(
    expectedFile,
    JSON.stringify({
      filename: file.suggestedFilename(),
      minPages: 2,
      readingOrder: [
        project,
        "Pewawancara · Survei lapangan",
        closing,
        "Lihat proyek · Tautan pendukung",
        "Sertifikat Sintetis",
        "Lihat kredensial",
      ],
      samePageText: [
        `Proyek ${project}`,
        closing,
        "Lihat proyek · Tautan pendukung",
      ],
      links: [url, repoUrl, credentialUrl],
      linkLabels: {
        [url]: "Lihat proyek",
        [repoUrl]: "Tautan pendukung",
        [credentialUrl]: "Lihat kredensial",
      },
      excludedText: [url, repoUrl, credentialUrl],
    }),
  );
  const { stdout } = await promisify(execFile)(
    "swift",
    [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
    { timeout: 30_000 },
  );
  console.log(stdout.trim());
});

test("Studio menyediakan pratinjau dan unduhan dua versi yang dapat dipilih terpisah", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  const profile = "https://example.com/katalog-usaha";
  await page
    .getByRole("textbox", { name: "Tautan tambahan (opsional)", exact: true })
    .fill(profile);
  const projectUrl = "https://example.com/proyek-uji";
  const credentialUrl = "https://example.com/kredensial-uji";
  await page
    .getByRole("button", { name: "Tambah proyek", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama proyek", exact: true })
    .fill("Proyek Fiktif");
  await page
    .getByRole("textbox", { name: "Tautan proyek", exact: true })
    .fill(projectUrl);
  await page
    .getByRole("button", { name: "Tambah sertifikasi", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Nama sertifikasi", exact: true })
    .fill("Sertifikat Fiktif");
  await page
    .getByRole("textbox", { name: "Tautan kredensial (opsional)", exact: true })
    .fill(credentialUrl);
  await chooseTemplate(page, "Studio");

  await page.getByRole("button", { name: "Tampilan", exact: true }).click();
  const pane = page.getByRole("region", { name: "Pratinjau CV" });
  const version = pane.getByRole("combobox", {
    name: "Versi pratinjau",
    exact: true,
  });
  await expect(version).toHaveValue("digital");
  const preview = pane.getByTitle("Pratinjau PDF CV Studio");
  await expect(preview).toBeVisible();
  const digitalSource = (await preview.getAttribute("src"))!;
  const options = await openDownloadOptions(page);
  const softcopy = options.getByRole("link", {
    name: "Unduh PDF Softcopy",
    exact: true,
  });
  const hardcopy = options.getByRole("link", {
    name: "Unduh PDF Hardcopy",
    exact: true,
  });
  await expect(softcopy).toHaveAttribute("download", filename);
  await expect(hardcopy).toHaveAttribute("download", filename);
  await expect(softcopy).toHaveAttribute("href", digitalSource.split("#")[0]);
  await expect(hardcopy).toHaveAttribute("href", /^blob:/);
  await expect(hardcopy).not.toHaveAttribute(
    "href",
    digitalSource.split("#")[0],
  );
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    hardcopy.click(),
  ]);
  expect(file.suggestedFilename()).toBe(filename);
  const path = testInfo.outputPath(file.suggestedFilename());
  await file.saveAs(path);
  await expect(preview).toHaveAttribute("src", digitalSource);

  if (process.platform === "darwin") {
    const expectedFile = testInfo.outputPath("ekspektasi-cetak.json");
    await writeFile(
      expectedFile,
      JSON.stringify({
        filename: file.suggestedFilename(),
        minPages: 1,
        readingOrder: [
          "Tautan profil",
          "Tautan tambahan",
          "Proyek Fiktif",
          "Tautan proyek",
          "Sertifikat Fiktif",
          "Lihat kredensial",
        ],
        links: [profile, projectUrl, credentialUrl],
        linkLabels: {
          [profile]: "Tautan tambahan",
          [projectUrl]: "Tautan proyek",
          [credentialUrl]: "Lihat kredensial",
        },
        qrCodes: [profile, projectUrl, credentialUrl],
        excludedText: [profile, projectUrl, credentialUrl, "Lihat proyek"],
      }),
    );
    const { stdout } = await promisify(execFile)(
      "swift",
      [resolve("scripts/verify-classic-pdf.swift"), path, expectedFile],
      { timeout: 30_000 },
    );
    console.log(stdout.trim());
  }

  await page.keyboard.press("Escape");
  await expect(options).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Unduh PDF", exact: true }),
  ).toBeFocused();
  await version.selectOption({ label: "Hardcopy" });
  await expect(version).toHaveValue("print");
  await expect(preview).toHaveAttribute("src", /^blob:/);
  await expect(preview).not.toHaveAttribute("src", digitalSource);
  await expect(page.getByRole("main").getByRole("status")).toHaveText(
    "Tersimpan di perangkat",
  );
  await page.setViewportSize({ width: 360, height: 640 });
  await page.reload();
  await page
    .getByRole("group", { name: "Mode editor" })
    .getByRole("button", { name: "Pratinjau", exact: true })
    .click();
  await expect(version).toHaveValue("print");
  await expect(preview).toBeVisible();
  const hardcopySource = (await preview.getAttribute("src"))!;
  await openDownloadOptions(page);
  await expect(hardcopy).toHaveAttribute("href", hardcopySource.split("#")[0]);
  await expect(softcopy).toBeInViewport();
  const softcopyHref = (await softcopy.getAttribute("href"))!;
  const softcopyBytes = await previewBytes(page, softcopyHref);
  const [digitalFile] = await Promise.all([
    page.waitForEvent("download"),
    softcopy.click(),
  ]);
  const digitalPath = testInfo.outputPath(
    "softcopy",
    digitalFile.suggestedFilename(),
  );
  await digitalFile.saveAs(digitalPath);
  expect((await readFile(digitalPath)).equals(softcopyBytes)).toBe(true);
  await expect(version).toHaveValue("print");
  await expect(preview).toHaveAttribute("src", hardcopySource);
  await pane
    .getByRole("heading", { name: "Pratinjau CV", exact: true })
    .click();
  await expect(options).toBeHidden();
});

test("foto dinormalisasi dan disimpan di perangkat, terlihat sesuai preferensi, lalu bisa dihapus", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/builder");
  const localOrigin = new URL(page.url()).origin;
  const external: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (
      ["http:", "https:"].includes(url.protocol) &&
      url.origin !== localOrigin
    )
      external.push(url.origin);
  });
  await page
    .getByRole("textbox", { name: "Nama lengkap", exact: true })
    .fill(name);
  await chooseTemplate(page, "Horizon");
  const appearance = page.getByRole("button", {
    name: "Tampilan",
    exact: true,
  });
  await appearance.click();
  const photoSettings = page.getByRole("region", {
    name: "Foto CV",
    exact: true,
  });
  const picker = photoSettings.getByLabel("Pilih foto", { exact: true });
  await picker.setInputFiles({
    name: "palsu.png",
    mimeType: "image/png",
    buffer: Buffer.from("bukan gambar"),
  });
  await expect(photoSettings.getByRole("alert")).toHaveText(
    "Pilih foto JPEG, PNG, atau WebP.",
  );
  await picker.setInputFiles({
    name: "terlalu-besar.png",
    mimeType: "image/png",
    buffer: Buffer.alloc(5 * 1024 * 1024 + 1),
  });
  await expect(photoSettings.getByRole("alert")).toHaveText(
    "Ukuran foto maksimal 5 MB.",
  );

  const sample = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 700;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#123456";
    context.fillRect(0, 0, 1400, 700);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  await picker.setInputFiles({
    name: "foto-uji.png",
    mimeType: "image/png",
    buffer: Buffer.from(sample, "base64"),
  });
  const visibility = page.getByRole("checkbox", {
    name: "Tampilkan foto",
    exact: true,
  });
  const saved = page.getByRole("main").getByRole("status");
  await expect(visibility).toBeChecked();
  await expect(saved).toHaveText("Tersimpan di perangkat");

  async function imageInPreview() {
    const href = await page
      .getByRole("link", { name: "Buka pratinjau di tab baru" })
      .getAttribute("href");
    if (!href) return;
    try {
      return (await previewBytes(page, href.split("#")[0]))
        .toString("latin1")
        .includes("/Subtype /Image");
    } catch {
      // Blob lama dapat dicabut saat pratinjau yang terbaru siap.
      return undefined;
    }
  }

  await expect.poll(imageInPreview).toBe(true);
  const storedPhotoInfo = () =>
    page.evaluate(async () => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open("karirku", 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const blobs = await new Promise<Blob[]>((resolve, reject) => {
        const request = db.transaction("photos").objectStore("photos").getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      db.close();
      const info = await Promise.all(
        blobs.map(async (blob) => {
          const bitmap = await createImageBitmap(blob);
          const result = {
            type: blob.type,
            width: bitmap.width,
            height: bitmap.height,
          };
          bitmap.close();
          return result;
        }),
      );
      return info;
    });
  expect(await storedPhotoInfo()).toEqual([
    { type: "image/jpeg", width: 1024, height: 512 },
  ]);
  await page.reload();
  await appearance.click();
  await expect(visibility).toBeChecked();
  await expect.poll(imageInPreview).toBe(true);
  await visibility.uncheck();
  await expect.poll(imageInPreview).toBe(false);
  for (const template of ["Studio", "Pop", "Collage", "Gallery", "Harbor"]) {
    await chooseTemplate(page, template);
    await page.getByTitle(`Pratinjau PDF CV ${template}`).waitFor();
    await expect.poll(imageInPreview).toBe(true);
  }
  const downloadLink = page.getByRole("link", {
    name: "Unduh PDF",
    exact: true,
  });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    downloadLink.click(),
  ]);
  const photoPdf = testInfo.outputPath(filename);
  await download.saveAs(photoPdf);
  expect((await readFile(photoPdf)).toString("latin1")).toContain(
    "/Subtype /Image",
  );

  await appearance.click();
  await visibility.uncheck();
  await expect.poll(imageInPreview).toBe(false);
  await page.reload();
  await appearance.click();
  await expect(visibility).not.toBeChecked();
  await visibility.check();
  await expect.poll(imageInPreview).toBe(true);
  await page.getByRole("button", { name: "Hapus foto", exact: true }).click();
  await expect(saved).toHaveText("Tersimpan di perangkat");
  await expect.poll(imageInPreview).toBe(false);
  expect(await storedPhotoInfo()).toEqual([]);
  expect(external).toEqual([]);
});
