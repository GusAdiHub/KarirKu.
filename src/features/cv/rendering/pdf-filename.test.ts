import { expect, test } from "vitest";
import { pdfFilename } from "./pdf-filename";

test.each([
  ["Ayu Fiktif", "CV_Ayu_Fiktif.pdf"],
  ["../Zoë/", "CV_Zoe.pdf"],
  ['Ayu\\CV: "Uji"\u0000 ?', "CV_Ayu_CV_Uji.pdf"],
  ["...", "CV_KarirKu.pdf"],
  ["李華", "CV_KarirKu.pdf"],
  ["A".repeat(100), `CV_${"A".repeat(80)}.pdf`],
])("menghasilkan nama berkas aman untuk %j", (name, filename) => {
  expect(pdfFilename(name)).toBe(filename);
});
