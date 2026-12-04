import { expect, test } from "vitest";
import { breakLongWord, createWordBreaker } from "./break-long-word";

test("pemenggalan nama mempertahankan gugus Unicode dan tidak menambah tanda hubung", () => {
  const grapheme = "e\u0301";
  const word = grapheme.repeat(13);
  expect(createWordBreaker(12)(word)).toEqual([
    { string: grapheme.repeat(12), hyphen: null },
    { string: grapheme, hyphen: null },
  ]);
});

test("pemenggalan nama memberi lebih banyak peluang patah baris untuk karakter lebar", () => {
  const wideName = "W".repeat(25);
  expect(createWordBreaker(12)(wideName)).toEqual([
    { string: "W".repeat(12), hyphen: null },
    { string: "W".repeat(12), hyphen: null },
    { string: "W", hyphen: null },
  ]);
  expect(breakLongWord(wideName)).toEqual([
    { string: "W".repeat(24), hyphen: null },
    { string: "W", hyphen: null },
  ]);
  expect(createWordBreaker(12)("Zoë")).toEqual(["Zoë"]);
});
