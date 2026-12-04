import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { PdfDownload } from "./pdf-download";

const completedPreview = {
  url: "blob:https://karirku.test/pdf-uji",
  readyUrl: "blob:https://karirku.test/pdf-uji",
  loading: false,
  failed: false,
  retry: vi.fn(),
};

test.each([undefined, "", " \t "])(
  "nama yang kosong memblokir unduhan meski PDF sudah siap (%j)",
  (name) => {
    const html = renderToStaticMarkup(
      <PdfDownload name={name} preview={completedPreview} />,
    );

    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Unduh PDF<\/button>/);
    expect(html).toContain("Isi kolom Nama lengkap di panel Konten");
    expect(html).not.toContain("download=");
  },
);

test("nama satu kata bisa dipakai sebagai nama lengkap", () => {
  const html = renderToStaticMarkup(
    <PdfDownload name="  Sari  " preview={completedPreview} />,
  );

  expect(html).toContain('download="CV_Sari.pdf"');
  expect(html).not.toContain("Isi kolom Nama lengkap di panel Konten");
});
