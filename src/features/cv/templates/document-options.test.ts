import { expect, test } from "vitest";
import { accentHexSchema } from "../model/design";
import {
  colorPresets,
  contrastRatio,
  resolveDocumentColors,
  resolveTemplateSectionOrder,
  sameSectionRegion,
} from "./document-options";

test("sembilan preset mempertahankan warna desain dan kontras teks minimum", () => {
  expect(colorPresets.map(({ color }) => color)).toEqual([
    "#18181B",
    "#174D37",
    "#23395B",
    "#4F46A5",
    "#A45138",
    "#783345",
    "#536B52",
    "#9B7025",
    "#486581",
  ]);
  for (const { color, background } of colorPresets) {
    const colors = resolveDocumentColors("minimal-professional", color);
    expect(colors.accent).toBe(color);
    expect(colors.background).toBe(background);
    expect(contrastRatio(colors.heading, "#FFFFFF")).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(contrastRatio(colors.onAccent, color)).toBeGreaterThanOrEqual(4.5);
  }
  expect(resolveDocumentColors("executive", "#9B7025")).toEqual({
    accent: "#9B7025",
    background: "#F7EED9",
    heading: "#171717",
    onAccent: "#000000",
  });
});

test("HEX enam digit divalidasi, aksen terang memakai teks gelap, dan Classic serta Graduate tetap monokrom", () => {
  expect(accentHexSchema.safeParse("#ffee99").success).toBe(true);
  expect(accentHexSchema.safeParse("#ef9").success).toBe(false);
  expect(accentHexSchema.safeParse("#GFFFFF").success).toBe(false);
  const colors = resolveDocumentColors("studio", "#ffee99");
  expect(colors).toEqual({
    accent: "#FFEE99",
    background: "#FFFFFF",
    heading: "#171717",
    onAccent: "#000000",
  });
  expect(
    contrastRatio(colors.heading, colors.background),
  ).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(colors.onAccent, colors.accent)).toBeGreaterThanOrEqual(
    4.5,
  );
  for (const template of ["ats-classic", "fresh-graduate"] as const) {
    expect(resolveDocumentColors(template, "#174D37")).toEqual(
      resolveDocumentColors(template),
    );
  }
});

test("Horizon mempertahankan wilayah setiap bagian dan mengurutkan isi masing-masing kolom", () => {
  const preferred = ["skills", "education", "summary", "personal"] as const;
  expect(sameSectionRegion("horizon", "skills", "personal")).toBe(true);
  expect(sameSectionRegion("horizon", "personal", "summary")).toBe(false);
  expect(resolveTemplateSectionOrder("horizon", preferred)).toEqual([
    "skills",
    "education",
    "summary",
    "experience",
    "organizations",
    "personal",
    "projects",
    "certifications",
  ]);
  expect(resolveTemplateSectionOrder("studio", preferred).slice(0, 4)).toEqual(
    preferred,
  );
});
