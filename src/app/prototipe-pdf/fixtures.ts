export type PrototypeResume = {
  name: string;
  summary?: string;
  links?: { label: string; url: string }[];
  entries?: { title: string; description: string }[];
};

export const syntheticPortfolio = "https://example.com/portofolio";
export const unicodeSample = "Zoë — café, Łódź, résumé, ășț, €.";
export const longToken =
  "KODE" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ".repeat(6) + "AKHIR";

const sampleDescription =
  "Deskripsi sintetis untuk memeriksa pemenggalan isi, urutan baca, dan keberlanjutan paragraf saat dokumen berpindah halaman.";

export const samples: {
  id: string;
  label: string;
  resume: PrototypeResume;
}[] = [
  {
    id: "long",
    label: "Panjang dan multihalaman",
    resume: {
      name: "Ayu Fiktif",
      summary: `${unicodeSample}\n${longToken}`,
      links: [
        { label: "Portofolio sintetis", url: syntheticPortfolio },
        { label: "Tautan yang harus dibuang", url: "javascript:void(0)" },
      ],
      entries: Array.from({ length: 26 }, (_, index) => ({
        title: `Entri sintetis ${String(index + 1).padStart(2, "0")}`,
        description: `${sampleDescription} ${sampleDescription}`,
      })),
    },
  },
  {
    id: "minimal",
    label: "Minimal",
    resume: { name: "Bima Fiktif" },
  },
];
