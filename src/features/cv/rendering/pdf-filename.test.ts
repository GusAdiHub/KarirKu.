import { expect, test } from "vitest";
import { pdfFilename } from "./pdf-filename";

test.each([
  ["Ayu Fiktif", "cv_Ayu Fiktif.pdf"],
  ["  Ayu_Putri\tFiktif  ", "cv_Ayu Putri Fiktif.pdf"],
  ["../Zoe\u0308/", "cv_Zoë.pdf"],
  ['Ayu\\CV: "Uji"\u0000 ?', "cv_Ayu CV Uji.pdf"],
  ["...", "cv_KarirKu.pdf"],
  ["李 華", "cv_李 華.pdf"],
  ["\u0301", "cv_KarirKu.pdf"],
  ["𠀀".repeat(100), `cv_${"𠀀".repeat(60)}.pdf`],
  ["A".repeat(100), `cv_${"A".repeat(80)}.pdf`],
])("menghasilkan nama berkas aman untuk %j", (name, filename) => {
  expect(pdfFilename(name)).toBe(filename);
});
