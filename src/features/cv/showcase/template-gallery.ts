import {
  availableTemplateIds,
  templateRegistry,
  type AvailableTemplateId,
} from "../templates/registry";

const descriptions: Record<AvailableTemplateId, string> = {
  "ats-classic":
    "Satu kolom hitam putih dengan pengalaman kerja di awal. Lihat contoh CV staf administrasi.",
  "fresh-graduate":
    "Pendidikan dan organisasi didahulukan. Lihat contoh CV lulusan SMK dengan pengalaman PKL.",
  "minimal-professional":
    "Judul bagian beraksen warna dan ruang yang lapang di antara bagian.",
  executive:
    "Header berwarna menonjolkan identitas dan kontak dalam tata letak satu kolom.",
  horizon:
    "Kontak dan keterampilan di sidebar kiri, dengan isi utama di kolom kanan.",
  metro:
    "Satu kolom dengan garis tegas dan aksen teal. Lihat contoh CV barista.",
  harbor:
    "Dua kolom dengan panel biru gelap untuk foto, kontak, pendidikan, dan keterampilan.",
  studio:
    "Layout editorial dengan warna terakota, aksen hangat, dan foto berbingkai.",
  pop: "Header magenta tegas, blok kuning dan mint, serta foto bulat.",
  collage: "Blok pastel asimetris dengan bingkai foto lavender dan aksen mint.",
  gallery: "Foto besar di kiri, panel biru, dan bagian proyek di awal.",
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
