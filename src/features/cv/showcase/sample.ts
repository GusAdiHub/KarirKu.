import { resumeSchema } from "../model/resume";

export const classicSample = resumeSchema.parse({
  schemaVersion: 1,
  id: "contoh-classic",
  title: "Contoh CV Classic",
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
  personal: {
    fullName: "Ayu Fiktif",
    professionalTitle: "Desainer Produk",
    location: "Makassar",
    email: "ayu@example.com",
    summary:
      "Desainer produk yang berfokus pada riset pengguna dan perancangan antarmuka yang mudah digunakan.",
  },
  experience: [
    {
      id: "contoh-kerja",
      title: "Desainer Produk",
      company: "Studio Contoh",
      startDate: "2023",
      current: true,
      achievements: [
        "Merancang alur orientasi pengguna berdasarkan temuan riset.",
        "Mendokumentasikan komponen antarmuka untuk tim produk.",
      ],
    },
  ],
  education: [
    {
      id: "contoh-pendidikan",
      institution: "Universitas Contoh",
      degree: "Sarjana Desain",
      startDate: "2019",
      endDate: "2023",
    },
  ],
  skills: [
    { id: "contoh-skill-a", name: "Riset pengguna" },
    { id: "contoh-skill-b", name: "Prototipe antarmuka" },
  ],
});
