import { resumeSchema } from "../model/resume";

export const classicSample = resumeSchema.parse({
  schemaVersion: 1,
  id: "contoh-classic",
  title: "Contoh CV Classic",
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
  personal: {
    fullName: "Ayu Fiktif",
    professionalTitle: "Staf Administrasi",
    location: "Makassar",
    email: "ayu@example.com",
    summary:
      "Staf administrasi yang terbiasa mengelola arsip, mencatat pengeluaran, dan menyiapkan laporan bulanan.",
  },
  experience: [
    {
      id: "contoh-kerja",
      title: "Staf Administrasi",
      company: "Koperasi Contoh",
      startDate: "2023",
      current: true,
      achievements: [
        "Menata arsip surat masuk dan keluar agar mudah ditemukan kembali.",
        "Menyiapkan rekap pengeluaran dan memeriksa kelengkapan bukti transaksi.",
      ],
    },
  ],
  education: [
    {
      id: "contoh-pendidikan",
      institution: "Universitas Contoh",
      degree: "D3 Administrasi Bisnis",
      startDate: "2019",
      endDate: "2023",
    },
  ],
  skills: [
    { id: "contoh-skill-a", name: "Pengarsipan dokumen" },
    { id: "contoh-skill-b", name: "Microsoft Excel" },
  ],
});
