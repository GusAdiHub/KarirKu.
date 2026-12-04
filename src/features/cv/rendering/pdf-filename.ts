export function pdfFilename(name: string) {
  const basename = name
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .slice(0, 80)
    .replace(/^_+|_+$/g, "");
  return `CV_${basename || "KarirKu"}.pdf`;
}
