const graphemes = new Intl.Segmenter("id", { granularity: "grapheme" });

export function pdfFilename(name: string) {
  const cleaned = name
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ")
    .replace(/(^| )\p{M}+/gu, "$1")
    .trim();
  const encoder = new TextEncoder();
  const basename: string[] = [];
  let bytes = 0;
  for (const { segment } of graphemes.segment(cleaned)) {
    bytes += encoder.encode(segment).length;
    if (basename.length >= 80 || bytes > 240) break;
    basename.push(segment);
  }
  return `cv_${basename.join("").trimEnd() || "KarirKu"}.pdf`;
}
