# KarirKu — PRD v1.1
Status: acuan produk setelah persetujuan perluasan template. Nama dan domain `cv.goesadie.my.id` masih usulan. Platform web publik responsif, target Indonesia. Dokumen ini mengonsolidasikan PRD v1.0 dan perubahan v1.1.

## 1–6. Produk, masalah, visi, tujuan, pengguna dan nilai
KarirKu membantu mahasiswa, fresh graduate, pencari kerja, freelancer dan profesional membuat CV tanpa keahlian desain. Mengatasi kesulitan struktur, pengaturan layout manual, biaya unduhan, watermark dan kekhawatiran privasi. Visi: akses mudah terhadap CV profesional. Target membuat CV standar kurang dari 10 menit jika data siap; ekspor PDF gratis, tanpa akun wajib atau watermark, responsif, local-first. Tidak menjamin kelulusan ATS. Bukan platform rekrutmen, lowongan atau jejaring sosial pada MVP.

## 7. Scope MVP
| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-001 | Landing page | Wajib |
| F-002 | Galeri dan enam template | Wajib |
| F-003 | Editor CV | Wajib |
| F-004 | Informasi pribadi dan ringkasan | Wajib |
| F-005 | Pendidikan | Wajib |
| F-006 | Pengalaman kerja/magang | Wajib |
| F-007 | Organisasi | Wajib |
| F-008 | Keterampilan dan bahasa | Wajib |
| F-009 | Sertifikasi | Wajib |
| F-010 | Project dan portofolio | Wajib |
| F-011 | Pratinjau langsung | Wajib |
| F-012 | Ekspor PDF | Wajib |
| F-013 | Autosave lokal | Wajib |
| F-014 | Responsif | Wajib |
| F-015 | Pengurutan dan visibilitas bagian | Wajib v1.1 |
| F-016 | Kustomisasi font dan ukuran | Wajib v1.1 |
| F-017 | Sembilan preset dan warna HEX | Wajib v1.1 |
| F-018 | Impor/ekspor cadangan JSON | Ditunda |
| F-019 | Line spacing dan margin, masing-masing tiga opsi | Wajib v1.1 |
| F-020 | Foto lokal opsional sesuai template | Wajib v1.1 |
| F-021 | Kemampuan template dan persistensi preferensi desain | Wajib v1.1 |

## 8. Kebutuhan fungsional dan penerimaan
### 8.1 Landing page
Hero, manfaat, preview aktual, panduan, FAQ, privasi, CTA menuju editor/galeri, SEO. Dapat dipahami tanpa akun dan responsif. Tidak ada testimoni atau statistik fiktif.
### 8.2 Galeri template
Classic (ATS, formal), Graduate (ATS, pendidikan dahulu), Nordic (Modern, aksen heading), Executive (Modern, header berwarna), Horizon (Modern, dua kolom), Studio (Creative, editorial). Pengguna dapat melihat preview nyata, memilih, mengganti tanpa kehilangan data. Semua A4 multihalaman. Classic dan Graduate monokrom; lainnya berwarna. Jangan memberi label ATS pada Modern/Creative tanpa validasi khusus; tidak ada jaminan lolos ATS.
### 8.3 Editor dan kustomisasi
Desktop panel navigasi, form dan preview; mobile mode edit/preview. Tambah/edit/hapus item, validasi, reset dengan konfirmasi, pengurutan dan visibilitas bagian, alternatif keyboard. Sembilan preset dan HEX untuk template berwarna, empat pilihan font, tiga ukuran, tiga spacing, tiga margin; foto opsional Horizon/Studio; opsi tidak didukung dijelaskan. Preferensi per template tersimpan, data CV tetap sama. Detail visual di DESIGN.md.
### 8.4–8.10 Data CV
- Pribadi: nama, posisi, email, telepon, domisili, LinkedIn, GitHub, portofolio, ringkasan. Tidak mewajibkan NIK, agama, status perkawinan, alamat lengkap.
- Kerja: perusahaan, jabatan, jenis kerja, lokasi, mulai/akhir, masih bekerja, deskripsi, pencapaian.
- Pendidikan: institusi, gelar, jurusan, mulai/lulus, IPK opsional, deskripsi.
- Organisasi: nama, posisi, mulai/akhir, tanggung jawab, pencapaian.
- Skill: teknis, soft skill, tools, bahasa; tambah/hapus/urutkan.
- Project: nama, peran, deskripsi, teknologi, URL, repositori.
- Sertifikasi: nama, penerbit, tanggal terbit, kedaluwarsa opsional, URL.
Semua koleksi mendukung banyak entri dengan ID stabil; data kosong tidak dipaksakan atau dikarang.
### 8.11 Bagian kustom
Awards, publikasi, relawan, referensi dan pelatihan ditunda.
### 8.12 Preview
Realtime, zoom, proporsi A4, banyak halaman, sesuai urutan/visibilitas dan hasil PDF. Error terlihat, hasil kedaluwarsa tidak mengganti hasil terbaru.
### 8.13 PDF
A4, teks dapat dipilih dan diekstrak, tautan aman, font tertanam, tanpa akun/watermark, tidak terpotong atau kehilangan konten. Nama `CV_Full_Name.pdf` disanitasi. Uji semua template, urutan baca ATS dan kesesuaian preview.
### 8.14 Autosave
Data lokal bertahan saat refresh; status simpan akurat; reset menghapus data dan foto; jelaskan risiko storage dihapus/perangkat bersama. Tidak mengirim isi CV ke server.
### 8.15 Cadangan JSON
Ditunda (F-018); kelak validasi dan konfirmasi sebelum menimpa data.

## 9. Alur pengguna
Buka → pilih template → isi data → preview → kustomisasi → unduh tanpa akun. Kembali melalui browser yang sama → lanjutkan draf. Ganti template tanpa kehilangan data atau preferensi lama.
## 10. Rute
`/`, `/templates`, `/templates/[slug]`, `/builder`, `/about`, `/faq`, `/privacy`, `/terms`, `/guide`. Login, register, dashboard, resume publik, cover letter dan ATS checker ditunda.
## 11. UI/UX
Editorial Green × Monochrome Minimal; warna website independen dari dokumen. Responsif, keyboard, label, fokus terlihat, kontras, pesan error, target WCAG 2.2 AA. DESIGN.md adalah acuan visual.
## 12. Nonfungsional
Target LCP ≤2,5 detik, INP ≤200 ms, CLS ≤0,1, Lighthouse ≥90, PDF standar ≤5 detik; ukur pada perangkat representatif. HTTPS, CSP, validasi, cegah XSS, tanpa log isi CV/session replay, tanpa rahasia di client. Chrome, Firefox, Edge, Safari serta Android/iOS modern. Model modular independen dari template. Privasi transparan; tidak mengklaim kepatuhan tanpa review.
## 13–14. Teknologi dan data
Next.js, TypeScript, Tailwind, shadcn/ui, Zustand, React Hook Form, Zod, React PDF, IndexedDB, dnd-kit sebagai usulan; validasi versi dan kelayakan sebelum implementasi. Hosting Docker Ubuntu Proxmox, Cloudflare dan CI/CD sesuai persetujuan. Satu model CV berversi, metadata, data bagian dan konfigurasi desain terpisah; TECHNICAL.md merinci kontrak. FastAPI/PostgreSQL dan akun/cloud hanya fase mendatang.
## 15. ATS
Classic/Graduate single-column, heading umum, font mudah dibaca, kontak berupa teks, tidak ada grafik skill atau tabel kompleks. Uji ekstraksi teks dan reading order. Warna aksen pada template lain bukan jaminan kompatibilitas.
## 16. SEO
Target CV builder gratis, buat CV online, CV ATS, CV mahasiswa/magang/fresh graduate, template gratis, download PDF, panduan CV. Metadata, OG, canonical, sitemap, robots, halaman detail; editor noindex dan data pribadi tidak terindeks.
## 17. Roadmap
MVP: fondasi, Classic, preview dan PDF yang teruji, kustomisasi, lima template tambahan, QA, SEO, rilis. Fase 2: tambahan template, bagian kustom, JSON, dukungan antarmuka Inggris. Fase 3: akun opsional, banyak CV, cloud, berbagi publik opt-in dan penghapusan akun. Fase 4: AI penulisan/keyword/cover letter dengan persetujuan dan tanpa mengarang pengalaman. Fase 5: tracker lamaran, portofolio, persiapan interview.
## 18. Metrik
Target validasi 30 hari (bukan prediksi): 500 pengunjung unik, 200 sesi editor, 100 unduhan berhasil, keberhasilan ekspor ≥98%, konversi editor-ke-unduhan ≥50%, 20 feedback. Analytics opsional dengan persetujuan pemilik dan tanpa isi CV; jika tidak diaktifkan, metrik tidak tersedia, jangan mengarang.
## 19. Milestone
Fondasi → model/editor → Classic + PDF gate → kustomisasi dan lima template → QA/rilis. Estimasi empat minggu v1.0 tidak lagi menjadi komitmen karena scope bertambah; estimasi ulang setelah prototipe.
## 20. Risiko
Pagination dan perbedaan preview/PDF: renderer bersama dan tes. Data hilang: peringatan storage, JSON fase berikut. ATS: ekstraksi dan tanpa jaminan. Mobile: mode terpisah. Foto dan privasi: lokal, tanpa upload. Downtime: monitoring/rollback. Adopsi: SEO dan feedback. Scope: task terukur.
## 21. Monetisasi
Bukan prioritas; opsi masa depan premium template, AI, cloud, domain publik, institusi, donasi. Fitur inti gratis; tidak memaksa pembayaran setelah pengguna mengisi CV.
## 22. Definition of Done
Semua F wajib selesai dengan bukti; enam template, seluruh konfigurasi yang didukung, tanpa kehilangan data, PDF A4 multihalaman dan teks dapat diseleksi, responsif, privacy policy dan HTTPS, tidak ada critical bug yang diketahui, akses publik dengan izin pemilik dan kanal feedback. Verifikasi aktual dicatat di TASKS.
## 23. Visi lanjutan
Platform persiapan karier berdasarkan kebutuhan pengguna nyata, tanpa memperluas MVP diam-diam.
