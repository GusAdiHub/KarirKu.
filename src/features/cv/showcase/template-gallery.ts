import {
  availableTemplateIds,
  templateRegistry,
  type AvailableTemplateId,
} from "../templates/registry";

const descriptions: Record<AvailableTemplateId, string> = {
  "ats-classic":
    "Satu kolom hitam putih dengan pengalaman kerja di bagian awal.",
  "fresh-graduate":
    "Pendidikan dan organisasi didahulukan. Pengalaman kerja opsional.",
  "minimal-professional":
    "Judul bagian beraksen warna dan ruang yang lapang di antara bagian.",
  executive:
    "Header berwarna menonjolkan identitas dan kontak dalam tata letak satu kolom.",
  horizon:
    "Kontak dan keterampilan di sidebar kiri, dengan isi utama di kolom kanan.",
  studio:
    "Tata letak editorial dengan blok identitas asimetris dan aksen warna.",
};

export const templateCategories = {
  ats: "ATS",
  modern: "Modern",
  creative: "Kreatif",
} as const;

export function getTemplateExample(id: AvailableTemplateId) {
  const template = templateRegistry[id];
  const asset = id === "ats-classic" ? "classic" : id;
  return {
    id,
    name: template.name,
    category: template.category,
    supportsPhoto: template.supportsPhoto,
    supportsColor: Boolean(template.accent),
    description: descriptions[id],
    image: `/contoh/${asset}.png`,
    pdf: `/contoh/${asset}.pdf`,
    detail: `/templates/${id}`,
    builder: `/builder?template=${id}`,
  };
}

export const templateExamples = availableTemplateIds.map(getTemplateExample);
