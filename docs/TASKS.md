# KarirKu — Daftar Tugas Pengembangan

Status: perencanaan saja; belum ada kode atau verifikasi. Sumber: PRD v1.1, WBS.md, TECHNICAL.md. DESIGN.md tersedia sebagai acuan v1.1. Ini satu-satunya catatan progres pelaksanaan, hambatan dan verifikasi. ID tetap stabil; jangan menomori ulang tugas yang selesai.

## Tugas aktif
- Aktif: tidak ada (menunggu izin pemilik).
- Tugas berikutnya yang memenuhi syarat: K-000.
- Semua tugas di bawah berstatus TODO. Belum ada tugas DONE.
- Status: TODO (belum dikerjakan), IN_PROGRESS (sedang dikerjakan), BLOCKED (terhambat), DONE (selesai), DEFERRED (ditunda).
- Dependensi adalah ID tugas; tugas hanya boleh dimulai setelah dependensi DONE dan pemilik mengizinkan. Tugas yang bergantung pada desain membutuhkan DESIGN.md yang disetujui. Pengujian bagian dari setiap tugas implementasi, bukan ditunda sampai QA.

## Daftar pekerjaan
Setiap baris menentukan scope dan kriteria penerimaan yang dapat diamati. ID kebutuhan PRD disertakan bersama rujukan WBS. Bagian teknis merujuk TECHNICAL.md. Catat verifikasi dengan format di bawah; jangan mengarang output.

| ID | WBS / PRD | Dependensi | Scope dan kriteria penerimaan | Status |
|---|---|---|---|---|
| K-000 | 1.1 / 13 | — | Verifikasi PRD v1.1 dan DESIGN di docs, periksa repositori, konfirmasi stack usulan dan keputusan tertunda; catat persetujuan dan kondisi repositori aktual. Jangan inisialisasi dahulu. | TODO |
| K-001 | 1.1 / 13 | K-000 | Inisialisasi project yang disetujui, strict TS, lockfile, script lint/test/build; instalasi bersih dan pemeriksaan berhasil; README mencerminkan perintah aktual. T2–T3, T8. | TODO |
| K-002 | 1.2 / 12,13,15 | K-001 | Buat prototipe renderer dengan data sintetis; PDF dari browser memiliki teks yang dapat diseleksi, A4 multihalaman, tautan aman dan Unicode; uji kelayakan pratinjau dan mode deployment; catat keputusan mesin. T1,T6. | TODO |
| K-003 | 1.3 / 11,F-014 | K-001 | Implementasikan token desain/komponen yang disetujui; verifikasi fondasi responsif dan keyboard. Mengacu DESIGN.md. | TODO |
| K-004 | 3.1 / F-004–010,14 | K-001 | Implementasikan skema/default/tipe dan ID stabil; draf belum lengkap diterima, data rusak ditolak; tes unit lulus. T4. | TODO |
| K-005 | 3.2 / F-003 | K-004 | Implementasikan aksi state bertipe untuk semua bagian, visibilitas dan pemilihan template; perubahan mempertahankan data lain; tes lulus. T5. | TODO |
| K-006 | 3.3 / F-013 | K-005 | Implementasikan hidrasi, autosave, status/error, reset penyimpanan dan pemulihan; reload mempertahankan perubahan; uji kegagalan storage dan penulisan kedaluwarsa. T5. | TODO |
| K-007 | 2.1 / F-001 | K-003,K-006 | Buat halaman utama/alur awal sesuai DESIGN; CTA menuju builder/galeri, melanjutkan draf berfungsi setelah integrasi, layout responsif terverifikasi. | TODO |
| K-008 | 2.2 / F-002 | K-003,K-019,K-020,K-021,K-036,K-037,K-038 | Buat rute galeri/detail dengan pratinjau template aktual; pemilihan mempertahankan CV; keenam rute tampil. | TODO |
| K-009 | 2.3 / 10,12.3 | K-003 | Buat halaman tentang, FAQ, panduan, privasi dan ketentuan; tautan berfungsi, privasi mencerminkan perilaku aktual; pemilik meninjau teks publik sebelum rilis. | TODO |
| K-010 | 4.1 / F-003,F-014 | K-003,K-006 | Kerangka editor dengan navigasi edit/pratinjau mobile dan status simpan yang akurat; navigasi keyboard berfungsi. | TODO |
| K-011 | 4.2 / F-004 | K-010 | Hubungkan kolom pribadi dan ringkasan ke state; tangani email/URL tidak valid; kolom opsional tetap opsional. | TODO |
| K-012 | 4.3 / F-005 | K-010 | Tambah/edit/hapus pendidikan, IPK opsional dan validasi tanggal; beberapa entri mempertahankan ID stabil. | TODO |
| K-013 | 4.4 / F-006 | K-010 | Entri kerja/magang, status masih bekerja dan pencapaian; verifikasi beberapa entri dan penanganan tanggal. | TODO |
| K-014 | 4.5 / F-007 | K-010 | Tambah/edit/hapus entri organisasi; tanggung jawab dan pencapaian tersimpan dengan benar. | TODO |
| K-015 | 4.6 / F-008 | K-010 | Kategori keterampilan dan tambah/edit/hapus/urutkan; uji state dan validasi. | TODO |
| K-016 | 4.7 / F-009 | K-010 | Tambah/edit/hapus sertifikasi; verifikasi masa berlaku opsional dan URL kredensial aman. | TODO |
| K-017 | 4.8 / F-010 | K-010 | Entri project dan daftar teknologi; tautan project/repositori aman; verifikasi beberapa entri. | TODO |
| K-018 | 5.1 / F-002,F-011 | K-002,K-004,K-003 | Implementasikan kontrak dokumen PDF bersama dan registri dengan enam ID yang disetujui; skema independen dari template; data uji sintetis dapat dirender. T6. | TODO |
| K-019 | 5.2 / F-002,15 | K-018 | Template Classic sesuai desain yang disetujui; satu kolom dan urutan baca jelas; kolom kosong tidak ditampilkan. | TODO |
| K-020 | 5.3 / F-002 | K-026,K-039 | Nordic sesuai desain yang disetujui; gunakan skema sama dan render data uji berkonten panjang. | TODO |
| K-021 | 5.4 / F-002 | K-026 | Graduate sesuai desain yang disetujui; pendidikan didahulukan dan pengalaman kerja tidak wajib. | TODO |
| K-022 | 5.5 / F-011 | K-010,K-019 | Pratinjau langsung dengan zoom dan pergantian template; abaikan hasil render kedaluwarsa, semua perubahan form tercermin, data terjaga, error ditampilkan. T6. | TODO |
| K-023 | 4.9 / F-003,F-015,8.3 | K-011,K-012,K-013,K-014,K-015,K-016,K-017,K-022 | Integrasikan validasi, reset dengan konfirmasi, visibilitas bagian dan pengurutan yang disetujui; verifikasi setiap bagian editor muncul di pratinjau. Sediakan pengurutan dengan alternatif keyboard dan visibilitas bagian. | TODO |
| K-024 | 6.1 / F-012 | K-022,K-023 | Unduh PDF aktual dengan nama file aman, tanpa akun/watermark, tangani loading/error; unduhan browser terverifikasi. T6. | TODO |
| K-025 | 6.2 / 8.13 | K-024 | A4 multihalaman dan penanganan konten berlebih pada Classic sebagai gerbang awal; teks panjang dan Unicode tidak terpotong atau hilang. | TODO |
| K-026 | 6.3 / 8.13,15 | K-025 | Ekstrak teks dari PDF unduhan; verifikasi urutan baca, tautan aman dan kesesuaian visual pratinjau/ekspor pada Classic sebagai gerbang awal. Catat alat/hasil aktual; tanpa jaminan ATS. | TODO |
| K-027 | 7.1 / 12,22 | K-026,K-007,K-008,K-009,K-041 | Tinjau cakupan tes unit/integrasi, regresi dan alur error; lint/typecheck/test/build lulus. | TODO |
| K-028 | 7.2 / 9,22 | K-027 | Uji E2E membuat, mengedit, reload, mengganti template, reset dan ekspor tanpa login; uji alur melanjutkan draf dan pratinjau galeri aktual. | TODO |
| K-029 | 7.3 / F-014,11,12.4 | K-028 | Uji layout desktop/mobile, keyboard/fokus/label/kontras dan browser target; catat cakupan perangkat fisik dibanding emulasi. | TODO |
| K-030 | 7.4 / 12.2,12.3 | K-028 | Periksa jaringan/log dengan CV sintetis; tidak ada isi CV keluar dari browser; periksa XSS, URL tidak aman, dependensi, penghapusan storage dan CSP. | TODO |
| K-031 | 8.1 / 16 | K-007,K-008,K-009,K-010 | Implementasikan metadata, canonical, OG, sitemap dan robots; editor noindex dan tidak ada data pribadi pada halaman terindeks. | TODO |
| K-032 | 8.2 / 12.1 | K-041,K-031 | Ukur target performa PRD, optimalkan hambatan performa, catat perangkat/metode dan target yang belum tercapai; jangan mengarang metrik lapangan. | TODO |
| K-033 | 9.1 / 13.3 | K-027,K-030,K-032 | Container yang dapat direproduksi dan pemeriksaan CI; container lokal berjalan dengan mode yang disetujui, tidak ada rahasia dalam bundle. T9. | TODO |
| K-034 | 9.2 / 22 | K-029,K-033 | Dengan persetujuan pemilik, periksa VM target, deploy, verifikasi HTTPS dan rollback; URL publik berfungsi. T9. | TODO |
| K-035 | 9.3 / 18,22 | K-034 | Verifikasi alur PDF produksi tanpa login, monitoring uptime dan kanal umpan balik; periksa semua syarat selesai PRD; catat kekurangan sebelum menyatakan rilis. | TODO |
| K-036 | 5.6 / F-002 | K-026,K-039 | Executive: header berwarna, single-column, semua data tetap tersedia; uji halaman panjang. | TODO |
| K-037 | 5.7 / F-002 | K-026,K-039 | Horizon: dua kolom, foto opsional; sidebar tidak memotong konten, urutan baca terdokumentasi. | TODO |
| K-038 | 5.8 / F-002 | K-026,K-039 | Studio: layout editorial dan warna ekspresif, foto opsional; uji pagination dan tanpa foto. | TODO |
| K-039 | 5.9 / F-015–017,F-019,F-021 | K-026 | Kontrol sembilan preset, HEX, empat font, tiga ukuran/spacing/margin dan visibilitas/pengurutan sesuai kemampuan template; validasi kontras, persistensi dan preview. | TODO |
| K-040 | 5.9 / F-020 | K-039 | Foto lokal opsional untuk Horizon/Studio, validasi ukuran/format, hapus dan reset; tidak ada unggahan jaringan. | TODO |
| K-041 | 6.2,6.3 / F-002,F-011,F-012,F-015–017,F-019–021 | K-020,K-021,K-036,K-037,K-038,K-040 | Uji enam template, pergantian tanpa kehilangan data, semua preset, batas konfigurasi, foto/tanpa foto, PDF multihalaman dan teks; verifikasi matriks pada TECHNICAL. | TODO |

Jangan menggunakan placeholder sebagai fitur yang dianggap selesai.

## Hambatan dan keputusan
| ID | Masalah | Penyelesaian / tindakan pemilik |
|---|---|---|
| B-001 | PRD v1.1 disertakan. | Periksa penempatan dan versi pada K-000. |
| B-002 | DESIGN.md disertakan. | Konfirmasi detail visual yang masih usulan pada K-000. |
| B-003 | Stack dan renderer belum diverifikasi di repositori. | Pemilik mengonfirmasi usulan di K-000; kelayakan diuji di K-002. |
| B-004 | Prioritas diperbarui v1.1. | F-015–017 dan F-019–021 masuk MVP; F-018 ditunda. |
| B-005 | Domain deployment, VM, port, akses dan CI belum diverifikasi. | Periksa dan peroleh izin sebelum deployment produksi. |

Catatan keputusan 2026-12-03: pemilik menyetujui sinkronisasi v1.1 (enam template dan kustomisasi); detail implementasi masih perlu validasi K-000. Acuan awal adalah usulan MVP frontend-only dan local-first yang konsisten dengan PRD. Belum ada keputusan implementasi yang diverifikasi. Catat perubahan yang disetujui di sini beserta tanggal, ID terdampak, alasan dan pemberi persetujuan.

## Riwayat verifikasi
Belum ada perintah dijalankan; kode aplikasi belum tersedia. Pembuatan dokumentasi bukan bukti bahwa build aplikasi berhasil.

Gunakan format ini untuk setiap tugas yang dikerjakan:
```text
ID tugas:
Status:
Scope yang diselesaikan:
File yang diubah:
Kriteria penerimaan: terpenuhi / belum terpenuhi (detail)
Perintah yang benar-benar dijalankan dan exit status:
Pemeriksaan manual (browser/perangkat/data uji):
Tes yang belum dijalankan dan alasannya:
Hambatan / keterbatasan:
Keputusan yang disetujui (jika ada):
Tugas berikutnya yang memenuhi syarat:
```

## Daftar pekerjaan yang ditunda
F-018 impor/ekspor JSON: DEFERRED sampai pemilik menyetujui. Backend/akun, AI dan fitur karier tetap sebatas roadmap. Jangan menandai pekerjaan yang ditunda sebagai selesai atau memperluas MVP secara otomatis.
