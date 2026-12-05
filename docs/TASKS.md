# KarirKu — Daftar Tugas Pengembangan

Catatan progres, hambatan, dan verifikasi mengacu pada PRD, WBS.md, TECHNICAL.md dan DESIGN.md. K-000 sampai K-041 berawal dari PRD v1.1. K-042 mencatat perluasan PRD v1.2, dan K-043 mencatat Harbor pada PRD v1.3. ID tugas tetap stabil.

## Tugas aktif
- K-009 selesai. Pemilik meminta pekerjaan dilanjutkan setelah diminta meninjau naskah lima halaman informasi.
- K-007 selesai. Beranda terhubung ke galeri enam template dan editor.
- K-008 selesai. Enam pratinjau galeri, filter, halaman detail, dan pemilihan template pada draf yang ada terverifikasi di Chromium.
- K-026 dan K-020 selesai. Unduhan Classic dan Nordic telah diverifikasi di Chromium.
- K-039 selesai. Keempat font PDF lokal, penyematan, dan preferensi per template terverifikasi.
- K-021 selesai. Pergantian template ke Graduate, pemulihan draf, dan unduhan aktual telah diverifikasi di Chromium.
- K-036, K-037, K-038, dan K-040 sudah terverifikasi di Chromium pada editor.
- K-027, K-028, K-029, K-030, dan K-031 selesai. Pemilik menyetujui pengujian di browser desktop dan emulasi mobile sebagai kriteria penerimaan K-029 untuk MVP.
- Pengukuran K-032 selesai. Konfigurasi Compose dan build produksi K-033 lulus verifikasi lokal. Workflow GitHub Actions sudah disiapkan di repo. Bukti build image dan runtime Linux masih menunggu eksekusi di GitHub atau Ubuntu VM.
- Deployment K-034 aktif. Pemeriksaan HTTPS dan metadata pengindeksan publik lulus setelah pembaruan. Verifikasi rollback masih tertunda.
- Pemilik mengizinkan K-035 berjalan sambil menunda rollback K-034. Unduhan enam template produksi lulus. Perbaikan untuk injeksi Cloudflare, pemantauan uptime, dan tautan umpan balik sudah disiapkan di repo untuk diverifikasi setelah rilis.
- K-042 selesai dan terverifikasi lokal. Metro, Pop, Collage, Gallery, dan pembaruan Studio menambah galeri menjadi sepuluh sesuai PRD v1.2. Build produksi publik terbaru masih perlu diterapkan saat rilis.
- K-043 selesai dan terverifikasi lokal. Harbor menambah pilihan Modern dengan panel biru gelap dan foto opsional sesuai arahan pemilik pada 2026-12-05. Galeri sekarang berisi sebelas template.
- Status: TODO (belum dikerjakan), IN_PROGRESS (sedang dikerjakan), BLOCKED (terhambat), DONE (selesai), DEFERRED (ditunda).
- Dependensi adalah ID tugas; tugas hanya boleh dimulai setelah dependensi DONE dan pemilik mengizinkan. Tugas yang bergantung pada desain membutuhkan DESIGN.md yang disetujui. Pengujian bagian dari setiap tugas implementasi, bukan ditunda sampai QA.

## Daftar pekerjaan
Setiap baris menentukan scope dan kriteria penerimaan yang dapat diamati. ID kebutuhan PRD disertakan bersama rujukan WBS. Bagian teknis merujuk TECHNICAL.md. Catat verifikasi dengan format di bawah; jangan mengarang output.

| ID | WBS / PRD | Dependensi | Scope dan kriteria penerimaan | Status |
|---|---|---|---|---|
| K-000 | 1.1 / 13 | — | Verifikasi PRD v1.1 dan DESIGN di docs, periksa repositori, konfirmasi stack usulan dan keputusan tertunda; catat persetujuan dan kondisi repositori aktual. Jangan inisialisasi dahulu. | DONE |
| K-001 | 1.1 / 13 | K-000 | Inisialisasi project yang disetujui, strict TS, lockfile, script lint/test/build; instalasi bersih dan pemeriksaan berhasil; README mencerminkan perintah aktual. T2–T3, T8. | DONE |
| K-002 | 1.2 / 12,13,15 | K-001 | Buat prototipe renderer dengan data sintetis; PDF dari browser memiliki teks yang dapat diseleksi, A4 multihalaman, tautan aman dan Unicode; uji kelayakan pratinjau dan mode deployment; catat keputusan mesin. T1,T6. | DONE |
| K-003 | 1.3 / 11,F-014 | K-001 | Implementasikan token desain/komponen yang disetujui; verifikasi fondasi responsif dan keyboard. Mengacu DESIGN.md. | DONE |
| K-004 | 3.1 / F-004–010,14 | K-001 | Implementasikan skema/default/tipe dan ID stabil; draf belum lengkap diterima, data rusak ditolak; tes unit lulus. T4. | DONE |
| K-005 | 3.2 / F-003 | K-004 | Implementasikan aksi state bertipe untuk semua bagian, visibilitas dan pemilihan template; perubahan mempertahankan data lain; tes lulus. T5. | DONE |
| K-006 | 3.3 / F-013 | K-005 | Implementasikan hidrasi, autosave, status/error, reset penyimpanan dan pemulihan; reload mempertahankan perubahan; uji kegagalan storage dan penulisan kedaluwarsa. T5. | DONE |
| K-007 | 2.1 / F-001 | K-003,K-006,K-019 | Buat halaman utama/alur awal sesuai DESIGN dengan showcase editor aktual yang menampilkan Classic dan data sintetis. Verifikasi CTA menuju builder/galeri, alur melanjutkan draf dan layout responsif. | DONE |
| K-008 | 2.2 / F-002 | K-003,K-019,K-020,K-021,K-036,K-037,K-038 | Buat rute galeri/detail dengan pratinjau template aktual; pemilihan mempertahankan CV; keenam rute tampil. | DONE |
| K-009 | 2.3 / 10,12 | K-003 | Buat halaman tentang, FAQ, panduan, privasi dan ketentuan; tautan berfungsi, privasi mencerminkan perilaku aktual; pemilik meninjau teks publik sebelum rilis. | DONE |
| K-010 | 4.1 / F-003,F-014 | K-003,K-006 | Kerangka editor dengan navigasi edit/pratinjau mobile dan status simpan yang akurat; navigasi keyboard berfungsi. | DONE |
| K-011 | 4.2 / F-004 | K-010 | Hubungkan kolom pribadi dan ringkasan ke state; tangani email/URL tidak valid; kolom opsional tetap opsional. | DONE |
| K-012 | 4.3 / F-005 | K-010 | Tambah/edit/hapus/urutkan pendidikan, IPK opsional dan validasi tanggal; beberapa entri mempertahankan ID stabil. | DONE |
| K-013 | 4.4 / F-006 | K-010 | Entri kerja/magang, status masih bekerja dan pencapaian; verifikasi beberapa entri dan penanganan tanggal. | DONE |
| K-014 | 4.5 / F-007 | K-010 | Tambah/edit/hapus entri organisasi; tanggung jawab dan pencapaian tersimpan dengan benar. | DONE |
| K-015 | 4.6 / F-008 | K-010 | Kategori keterampilan dan tambah/edit/hapus/urutkan; uji state dan validasi. | DONE |
| K-016 | 4.7 / F-009 | K-010 | Tambah/edit/hapus sertifikasi; verifikasi masa berlaku opsional dan URL kredensial aman. | DONE |
| K-017 | 4.8 / F-010 | K-010 | Entri project dan daftar teknologi; tautan project/repositori aman; verifikasi beberapa entri. | DONE |
| K-018 | 5.1 / F-002,F-011 | K-002,K-004,K-003 | Implementasikan kontrak dokumen PDF bersama dan registri dengan enam ID yang disetujui; skema independen dari template; data uji sintetis dapat dirender. T6. | DONE |
| K-019 | 5.2 / F-002,15 | K-018 | Template Classic sesuai desain yang disetujui; satu kolom dan urutan baca jelas; kolom kosong tidak ditampilkan. | DONE |
| K-020 | 5.3 / F-002 | K-026 | Nordic sesuai desain yang disetujui; gunakan skema sama dan render data uji berkonten panjang. | DONE |
| K-021 | 5.4 / F-002 | K-026 | Graduate sesuai desain yang disetujui; pendidikan didahulukan dan pengalaman kerja tidak wajib. | DONE |
| K-022 | 5.5 / F-011 | K-010,K-019 | Buat fondasi pratinjau langsung dan zoom dengan Classic. Verifikasi perubahan data tercermin, hasil render kedaluwarsa diabaikan dan kegagalan ditampilkan. Verifikasi pergantian enam template di K-041. T6. | DONE |
| K-023 | 4.9 / F-003,F-015,8.3 | K-011,K-012,K-013,K-014,K-015,K-016,K-017,K-022 | Integrasikan validasi, reset dengan konfirmasi, aksi visibilitas dan pengurutan bagian dengan alternatif keyboard. Verifikasi perubahan form dan bagian tercermin pada pratinjau Classic. Aturan kemampuan per template diterapkan pada K-039. | DONE |
| K-024 | 6.1 / F-012 | K-022,K-023 | Unduh PDF aktual dengan nama file aman, tanpa akun/watermark, tangani loading/error; unduhan browser terverifikasi. T6. | DONE |
| K-025 | 6.2 / 8.13 | K-024 | A4 multihalaman dan penanganan konten berlebih pada Classic sebagai gerbang awal; teks panjang dan Unicode tidak terpotong atau hilang. | DONE |
| K-026 | 6.3 / 8.13,15 | K-025 | Ekstrak teks dari PDF unduhan; verifikasi urutan baca, tautan aman dan kesesuaian visual pratinjau/ekspor pada Classic sebagai gerbang awal. Catat alat/hasil aktual; tanpa jaminan ATS. | DONE |
| K-027 | 7.1 / 12,22 | K-026,K-007,K-008,K-009,K-041 | Tinjau cakupan tes unit/integrasi, regresi dan alur error; lint/typecheck/test/build lulus. | DONE |
| K-028 | 7.2 / 9,22 | K-027 | Uji E2E membuat, mengedit, reload, mengganti template, reset dan ekspor tanpa login; uji alur melanjutkan draf dan pratinjau galeri aktual. | DONE |
| K-029 | 7.3 / F-014,11,12 | K-028 | Verifikasi layout desktop dan aksesibilitas (keyboard, fokus, label, kontras). Jalankan skenario lintas browser di Chrome/Chromium, Edge, Firefox, dan WebKit. Uji layout dan interaksi mobile dengan emulasi Android di Chromium dan iOS di WebKit. Catat versi browser dan profil emulasi yang dipakai. | DONE |
| K-030 | 7.4 / 12 | K-028 | Periksa jaringan/log dengan CV sintetis; tidak ada isi CV keluar dari browser; periksa XSS, URL tidak aman, dependensi, penghapusan storage dan CSP. | DONE |
| K-031 | 8.1 / 16 | K-007,K-008,K-009,K-010 | Implementasikan metadata, canonical, OG, sitemap dan robots; editor noindex dan tidak ada data pribadi pada halaman terindeks. | DONE |
| K-032 | 8.2 / 12 | K-041,K-031 | Ukur target performa PRD, optimalkan hambatan performa, catat perangkat/metode dan target yang belum tercapai; jangan mengarang metrik lapangan. | DONE |
| K-033 | 9.1 / 13–14 | K-027,K-030,K-032 | Container yang dapat direproduksi dan pemeriksaan CI; container lokal berjalan dengan mode yang disetujui, tidak ada rahasia dalam bundle. T9. | BLOCKED |
| K-034 | 9.2 / 22 | K-029,K-033 | Dengan persetujuan pemilik, periksa VM target, deploy, verifikasi HTTPS dan rollback; URL publik berfungsi. T9. | IN_PROGRESS |
| K-035 | 9.3 / 18,22 | K-034 | Verifikasi alur PDF produksi tanpa login, monitoring uptime dan kanal umpan balik; periksa semua syarat selesai PRD; catat kekurangan sebelum menyatakan rilis. | IN_PROGRESS |
| K-036 | 5.6 / F-002 | K-026 | Executive: header berwarna, single-column, semua data tetap tersedia; uji halaman panjang. | DONE |
| K-037 | 5.7 / F-002 | K-026 | Horizon: dua kolom, foto opsional; sidebar tidak memotong konten, urutan baca terdokumentasi. | DONE |
| K-038 | 5.8 / F-002 | K-026 | Studio: layout editorial dan warna ekspresif, foto opsional; uji pagination dan tanpa foto. | DONE |
| K-039 | 5.9 / F-015–017,F-019,F-021 | K-026 | Terapkan aturan kemampuan template pada pengurutan dan visibilitas dari K-023. Sediakan kontrol sembilan preset, HEX, empat font, tiga ukuran, tiga spacing dan tiga margin sesuai kemampuan. Verifikasi kontras, persistensi dan preview. | DONE |
| K-040 | 5.9 / F-020 | K-006,K-026 | Foto lokal opsional untuk Horizon/Studio, validasi ukuran/format, hapus dan reset; tidak ada unggahan jaringan. | DONE |
| K-041 | 6.2,6.3 / F-002,F-011,F-012,F-015–017,F-019–021 | K-020,K-021,K-036,K-037,K-038,K-039,K-040 | Uji enam template, pergantian tanpa kehilangan data, semua preset, batas konfigurasi, foto/tanpa foto, PDF multihalaman dan teks; verifikasi matriks pada TECHNICAL. | DONE |
| K-042 | 5.10,2.2,6.2,6.3 / F-002,F-011,F-012,F-020 | K-008,K-039,K-040,K-041 | Tambah satu Modern dan tiga Kreatif orisinal, perbarui Studio, sediakan PDF dan pratinjau aktual. Uji sepuluh template, foto opsional, draf lama, konfigurasi dan PDF A4 multihalaman. | DONE |
| K-043 | 5.11,2.2,6.2,6.3 / F-002,F-011,F-012,F-020 | K-042 | Tambah Harbor dengan nama di kolom utama dan panel kontak, pendidikan, keterampilan, serta foto opsional. Sediakan pratinjau aktual dan verifikasi pengaturan, pergantian template, serta PDF multihalaman. | DONE |

Jangan menggunakan placeholder sebagai fitur yang dianggap selesai.

## Hambatan dan keputusan
| ID | Masalah | Penyelesaian / tindakan pemilik |
|---|---|---|
| B-001 | Penempatan dan versi PRD. | `docs/PRD.md` v1.1 terverifikasi pada K-000. |
| B-002 | Baseline visual v1.1. | Baseline DESIGN dan penggunaan Mustard sebagai aksen visual disetujui pada K-000. File font, lisensi dan embedding masih perlu diuji. |
| B-003 | Instalasi bersih dan skrip inti terverifikasi pada K-001. | K-002 memverifikasi React PDF 4.9.2 di Chromium dan kelayakan ekspor statis prototipe. Verifikasi enam template dan matriks browser berada di tugas lanjutan. |
| B-004 | Prioritas diperbarui v1.1. | F-015–017 dan F-019–021 masuk MVP; F-018 ditunda. |
| B-005 | Domain deployment, VM, port, akses dan CI belum diverifikasi. | Periksa dan peroleh izin sebelum deployment produksi. |
| B-006 | Akses Safari asli serta perangkat fisik Android dan iOS untuk K-029 belum tersedia. | Diselesaikan melalui persetujuan pemilik untuk memakai browser desktop dan emulasi mobile sebagai dasar penerimaan K-029 pada MVP. |

Pada 2026-12-03 pemilik menyetujui sinkronisasi cakupan v1.1. Pada penutupan K-000 di tanggal yang sama, pemilik menyetujui fondasi stack, baseline visual dengan penanganan Mustard, dan penyelarasan dokumen. Node.js 26 LTS dan npm dipilih untuk mendukung fondasi yang dapat direproduksi. TypeScript 6.0.x mengikuti rentang yang dideklarasikan konfigurasi ESLint Next.js. Periksa keputusan terbuka di TECHNICAL T10 sebelum memulai tugas terdampak.

Pada 2026-12-04 pemilik menyetujui K-020 berjalan setelah K-026 dengan font Geist lokal yang sudah teruji. Pemilik kemudian mengizinkan Executive didahulukan dan pengerjaan seluruh sisa tugas dilanjutkan. Implementasi dasar Horizon, Studio, dan foto lokal juga dikerjakan sambil menunggu aset font. K-039 tetap mencakup empat pilihan font dan verifikasi konfigurasi semua template terkait, dan menjadi prasyarat langsung K-041.

## Riwayat verifikasi
### K-000 · DONE

- Cakupan dan kriteria penerimaan terpenuhi: PRD/DESIGN v1.1 tersedia, repositori dan lingkungan diperiksa, fondasi stack dan baseline visual disetujui, rujukan dan dependensi diselaraskan, dan keputusan lanjutan dicatat pada T10.
- File yang diubah: `docs/TASKS.md`, `docs/WBS.md`, `docs/TECHNICAL.md` dan `docs/DESIGN.md`.
- Kondisi awal: branch `main`, commit `54e7b36`, `.DS_Store` tak terlacak. Kode aplikasi, manifest, lockfile, skrip dan konfigurasi CI belum tersedia. Lingkungan: macOS 15.7.5 ARM64, Git 2.39.5, Node.js 26.13.0 dan npm 11.20.0.
- Bukti: `git status --short --branch`, `git ls-files`, `git diff --check`, `node --version` dan `npm --version` (exit 0). Pemeriksaan graf dan cakupan dengan Node.js (exit 0) memeriksa 42 tugas dan 39 bagian WBS tingkat terbawah. Tidak ada ID dependensi tak dikenal, siklus, atau bagian tanpa rujukan tugas. Perhitungan kontras Mustard sebelum koreksi penggunaan: 4,43:1 pada putih dan 3,84:1 pada latar lembut.
- Keterbatasan: `curl` ke registry npm (exit 6) gagal melakukan resolusi DNS dari shell. Metadata kandidat diperiksa melalui sumber resmi. Instalasi, build, lint, typecheck, tes aplikasi/browser, embedding font dan ekstraksi PDF belum dijalankan karena tidak ada aplikasi dan hal tersebut berada di tugas lanjutan.
- Berikutnya setelah audit: K-001 memenuhi dependensi dan kemudian diizinkan oleh pemilik. K-002 menunggu K-001 selesai.

### K-001 · DONE

- Fondasi K-001 tersedia pada Node.js 26.13.0 dan npm 11.20.0: Next.js 16.5.0, React/React DOM 19.3.1, TypeScript 6.0.3 dengan `strict`, Tailwind CSS 4.3.5, konfigurasi ESLint, Vitest dan Playwright, halaman awal, tes dasar, serta README.
- Instalasi awal dari shell gagal karena DNS registry npm. Pemilik menjalankan `npm install` dan menghasilkan lockfile v3. `npm ci --offline --logs-max=0 --no-audit --no-fund` pada salinan proyek tanpa `node_modules` lulus (389 paket, exit 0). npm mengeluarkan peringatan dukungan ESLint 9.39.5 dan skrip instalasi opsional `fsevents`.
- `npm run lint`, `npm run typecheck`, `npm run test` (1 tes), dan `npm run build` lulus (exit 0) pada hasil instalasi bersih. HTML prarender rute `/` berbahasa Indonesia dan memuat CSS hasil kompilasi Tailwind. Prettier dan `git diff --check` lulus. Turbopack sebelumnya gagal karena pembatasan pengikatan port internal. Skrip dev dan build memakai Webpack bawaan Next.js untuk tahap fondasi.
- Playwright menemukan 1 tes lewat `npm run test:e2e -- --list` (exit 0). Tes browser belum dieksekusi: unduhan Chromium gagal karena DNS CDN dan proses server loopback yang dicoba dengan `npm run test:e2e` ditolak sandbox (exit 1, `listen EPERM`). Audit registry juga belum dijalankan.
- Kriteria lockfile, TypeScript strict, instalasi bersih, skrip lint/test/build, dan dokumentasi perintah K-001 terpenuhi. K-002, K-003 dan K-004 memenuhi dependensi dan menunggu izin mulai.

### K-002 · DONE

- Pemilik memasang `@react-pdf/renderer` 4.9.2 dan Chromium Playwright setelah percobaan dari shell gagal karena DNS. Prototipe kini terintegrasi di `/prototipe-pdf`. Renderer dimuat di sisi klien dan satu blob dipakai untuk pratinjau dan unduhan. Sampel minimal dan panjang memakai data sintetis. Geist Regular 1.8.0 diambil dari aset yang dibundel Next.js, dengan lisensi OFL 1.1 disertakan untuk penggunaan uji.
- `scripts/patch-react-pdf-types.mjs` memperbaiki format deklarasi renderer dan enum string deklarasi primitif pada saat instalasi. TypeScript tetap memakai `strict`, `isolatedModules`, dan pemeriksaan deklarasi dependensi.
- `npm ci --offline --logs-max=0 --no-audit --no-fund` pada salinan bersih lulus (438 paket). `npm run lint`, `npm run typecheck` dan `npm test` (3 tes) lulus. `KARIRKU_STATIC_EXPORT=1 NEXT_TELEMETRY_DISABLED=1 npm run build` lulus. Hasil `out/prototipe-pdf.html` memuat `noindex`; bundel dan font lokal tersedia, dan HTML prarender tidak memuat isi CV sintetis. Pemeriksaan format dan `git diff --check` lulus.
- Pemilik menjalankan `npm run test:e2e -- e2e/pdf-prototype.spec.ts` di Terminal Mac (1 tes lulus, exit 0). Tes memverifikasi pratinjau terlihat, blob yang sama digunakan untuk unduhan, byte unduhan identik dengan isi blob, dan penggantian data ke sampel minimal menghasilkan unduhan baru. Percobaan dari sandbox sebelumnya gagal karena pembatasan proses Chromium dan port loopback.
- `swift scripts/verify-pdf-prototype.swift <pdf-unduhan>` pada `prototipe-multihalaman.pdf` hasil tes Chromium lulus (exit 0, 16.173 byte). PDFKit mengonfirmasi 3 halaman A4, teks yang dapat disalin, ekstraksi Unicode dan token panjang, urutan baca 26 entri, satu anotasi tautan HTTPS yang diizinkan, dan font TrueType tertanam. Keluaran awal dari API `toBlob` yang dijalankan di Node juga lulus pemeriksaan PDFKit.
- Keputusan K-002: gunakan React PDF 4.9.2 sebagai dasar renderer berikutnya. Pertahankan ekspor statis sebagai target hosting MVP karena build prototipe menghasilkan rute dan aset lokal lengkap dengan renderer di sisi klien. Bukti browser berasal dari Chromium melalui server pengembangan lokal. Hosting produksi, browser lain dan perangkat seluler, serta font dan paginasi enam template berada di tugas lanjutan.
- K-003 dan K-004 memenuhi dependensi dan menunggu izin mulai. K-018 masih menunggu K-003 dan K-004.

### K-003 · DONE

- Token situs dari DESIGN D1–D2, tipografi, container responsif, fokus terlihat dan reduced motion diterapkan di `src/app/globals.css`. Komponen tombol, input berlabel dengan pesan kesalahan, dialog konfirmasi dengan pengembalian fokus, dan accordion tersedia di `src/components/ui/`. Halaman uji `/sistem-desain` memakai data contoh. Konfigurasi dokumen PDF tetap terpisah.
- Geist 1.401 varian Latin dan Latin Extended berasal dari aset yang dibundel Next.js. Inter 4.001 varian Latin dan Latin Extended berasal dari arsip `@fontsource-variable/inter@5.3.0` yang diunduh pemilik. Hash arsip cocok dengan keluaran npm. Kedua font variabel dimuat dari aset lokal di `public/fonts/` dengan lisensi masing-masing, tanpa perubahan dependensi proyek.
- CSS hasil build memuat 13 nilai warna yang cocok dengan DESIGN D1. Perhitungan 14 pasangan teks, fokus dan batas kontrol memenuhi ambang kontras yang diuji.
- Instalasi bersih dari lockfile dengan `npm ci --offline --logs-max=0 --no-audit --no-fund`, `npm run lint`, `npm run typecheck`, `npm test` (3 tes), build statis, Prettier, dan `git diff --check` lulus setelah Inter ditambahkan. Halaman `out/sistem-desain.html` dihasilkan dengan `noindex` dan kedua aset Inter tersedia di `out/fonts/`.
- Pemilik menjalankan `npm run test:e2e -- e2e/design-system.spec.ts` di Terminal Mac (3 tes lulus, exit 0). Chromium memverifikasi enam lebar layar (320, 360, 768, 1024, 1280 dan 1440 px), pemuatan font lokal, navigasi keyboard untuk formulir, dialog dan accordion, kontras kontrol dan preferensi reduced motion. Percobaan di sandbox sebelumnya berhenti karena server loopback ditolak (`listen EPERM`).
- Kriteria fondasi responsif dan keyboard terpenuhi untuk halaman uji. Zoom manual, browser lain, serta integrasi pada halaman produk masih berada di verifikasi lanjutan, termasuk K-029. K-004 dan K-009 memenuhi dependensi dan menunggu izin mulai.

### K-004 · DONE

- Skema CV v1 dan tipe hasil inferensi Zod tersedia di `src/features/cv/model/`. Draf kosong dan bagian belum lengkap dapat diparse. Metadata wajib, tipe yang salah, versi tidak didukung, ID entri ganda, tanggal rusak, tautan tidak aman, dan opsi desain di luar skema ditolak. Draf baru memakai UUID dan timestamp. ID yang sudah ada dipertahankan saat validasi ulang dan pengurutan.
- Preferensi dokumen disimpan per ID template dan terpisah dari isi CV. Nilai default ukuran, margin, dan spasi mengikuti DESIGN D6. Aturan kemampuan template, syarat minimum ekspor, kebijakan bahasa dokumen, serta penyimpanan perangkat berada di tugas lanjutan. Pemeriksaan skema dan prototipe PDF memakai satu fungsi validasi URL HTTP/HTTPS.
- Zod 4.6.7 menjadi dependensi langsung dari versi yang sudah ada di lockfile. Instalasi bersih dengan `npm ci --offline --logs-max=0 --no-audit --no-fund` berhasil (438 paket).
- Pemilik menyetujui tahun saja (`YYYY`) atau tahun dan bulan (`YYYY-MM`) untuk pengalaman kerja, pendidikan, organisasi dan sertifikasi. Tes memverifikasi bahwa kedua format bertahan saat draf dimuat ulang, tanggal kosong diterima dan bulan di luar rentang ditolak.
- Setelah perubahan tanggal, `npm test` (35 tes), `npm run lint`, `npm run typecheck`, build statis, pemeriksaan Prettier pada dua berkas TypeScript yang berubah dan `git diff --check` lulus. Tes browser untuk model belum dijalankan karena formulir editor masih berada di tugas lanjutan.

### K-005 · DONE

- Fungsi `resumeReducer` di `src/features/cv/store/resume-reducer.ts` menerima CV dan satu aksi bertipe. Aksi mengubah judul, data pribadi dan ringkasan, serta menambah, menyunting, menghapus dan memindahkan entri di keenam koleksi. Validasi memakai skema dan daftar koleksi K-004 di `src/features/cv/model/resume.ts`. ID dan waktu aksi berasal dari pemanggil sehingga hasilnya dapat diuji secara deterministik. Implementasi ini memakai dependensi yang sudah terpasang.
- Pengurutan dan visibilitas bagian berlaku untuk template aktif. Tes di `src/features/cv/store/resume-reducer.test.ts` memeriksa bahwa pergantian keenam template mempertahankan isi CV, kembali ke template sebelumnya memulihkan preferensinya, dan perubahan yang gagal mempertahankan draf awal.
- `npm test` lulus dengan 46 tes, termasuk 11 tes K-005. `npm run lint`, `npm run typecheck`, `KARIRKU_STATIC_EXPORT=1 NEXT_TELEMETRY_DISABLED=1 npm run build`, pemeriksaan Prettier untuk tiga berkas TypeScript terkait dan `git diff --check` lulus (exit 0).
- Tes browser belum dijalankan untuk K-005 karena aksi belum terhubung ke antarmuka editor. Penyimpanan dan pemulihan draf masuk K-006.

### K-006 · DONE

- Adaptor IndexedDB dan pengelolaan sesi draf tersedia di `src/features/cv/persistence/`. Sesi membaca dan memvalidasi draf sebelum autosave pertama. Setiap perubahan melalui aksi K-005 dengan jeda simpan 400 ms. Sesi mencoba menyelesaikan penulisan saat halaman tersembunyi atau ditutup. Status tersimpan diberikan setelah transaksi selesai.
- Penulisan dan reset memeriksa revisi dalam transaksi yang sama. Reset yang dikonfirmasi menunggu penulisan aktif dan menghapus isi CV beserta blob foto. Nomor revisi tetap tersedia untuk mendeteksi tab lama. Saat akses atau kuota gagal, suntingan tersedia dalam memori. Data rusak atau versi yang lebih baru dilindungi hingga pengguna mengonfirmasi penghapusan.
- `npm test` lulus (60 tes, termasuk 14 kasus K-006). Tes sesi dengan adaptor dalam memori mencakup hidrasi, pemulihan di sesi baru, autosave, transaksi lambat, reset, konflik revisi, kegagalan baca/tulis dan pemanggilan simpan saat meninggalkan halaman. `npm run lint`, `npm run typecheck`, build statis, Prettier untuk empat berkas TypeScript terkait dan `git diff --check` lulus.
- Pemilik menjalankan `npm run test:e2e -- e2e/draft-persistence.spec.ts` di Terminal Mac (2 tes Chromium lulus dalam 6,9 detik, exit 0). Tes memverifikasi reload, penghapusan draf dan foto, serta penolakan penulisan tab lama setelah simpan atau reset pada IndexedDB asli. Browser lain belum diuji pada tahap ini.

### K-009 · DONE

- Lima halaman statis di `src/app/(informasi)/` menerapkan tipografi editorial D3. Footer di beranda dan halaman informasi menghubungkan kelima rute. FAQ memakai komponen disclosure K-003. Teks privasi menjelaskan IndexedDB, perangkat bersama, risiko kehilangan draf dan cara menghapus data situs. Tautan ke editor dan galeri menunggu tersedianya kedua rute.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemeriksaan HTML ekspor memverifikasi enam halaman berbahasa Indonesia, satu H1 per halaman, empat pertanyaan FAQ dan 47 tautan internal yang memiliki berkas tujuan. Interaksi dan tampilan halaman baru belum diuji di browser.
- Pemeriksaan ulang hasil ekspor memverifikasi enam halaman berbahasa Indonesia termasuk beranda, satu H1 per halaman, dan 57 tautan internal menuju berkas yang tersedia. Tes Chromium `e2e/information-pages.spec.ts` lulus dalam 9,1 detik dan memverifikasi navigasi footer pada lebar 360 px serta pembukaan FAQ dengan keyboard. Naskah menunggu tinjauan pemilik sebelum rilis.
- Halaman Tentang kini menautkan galeri dan Panduan menautkan editor. Halaman Privasi menjelaskan penyimpanan foto, pembuatan PDF di perangkat, serta penghapusan isi, pengaturan, dan foto melalui **Reset draf**. File yang telah diunduh dihapus secara terpisah.
- `npm run lint`, `npm test` (89 tes), Prettier untuk tiga halaman yang diubah, dan `git diff --check` lulus. `npm run typecheck` dari root keluar dengan kode 2 karena deklarasi tipe ganda dari build dev dan salinan lama di `test-results/karirku-build-check`. Pemeriksaan tipe dan build statis lulus (kode 0) pada salinan verifikasi di dalam folder KarirKu. HTML hasil build memuat enam halaman berbahasa Indonesia, satu H1 per halaman, empat pertanyaan FAQ, dan 70 tautan internal dengan tujuan yang tersedia, termasuk tautan baru.
- Playwright pada build statis lokal lulus (kode 0, tiga tes dalam 2,5 detik) untuk `information-pages.spec.ts` dan `draft-persistence.spec.ts` menggunakan Chromium. Navigasi footer, akses FAQ melalui keyboard, autosave, reload, reset foto dan draf, serta perlindungan dari penulisan tab lama terverifikasi. Browser lain belum diuji ulang.
- Setelah permintaan persetujuan naskah K-009, pemilik meminta pekerjaan dilanjutkan. Arahan tersebut dipakai sebagai persetujuan meneruskan K-027 dan K-031.

### K-010 · DONE

- Rute `/builder` memakai kerangka responsif dengan kontrol Edit dan Pratinjau di bawah 1024 px serta panel berdampingan mulai 1024 px. Navigasi Konten, Template, Tampilan dan Bantuan tersedia. Formulir isi mulai K-011, pratinjau PDF pada K-022 dan unduhan pada K-024.
- Isian judul memakai aksi K-005 dan sesi IndexedDB K-006. Status simpan diumumkan melalui live region. Pesan kegagalan membedakan penyimpanan tidak tersedia, kuota, draf tidak terbaca, dan perubahan dari tab lain. Editor memuat arahan `noindex, nofollow`.
- Lint, pemeriksaan tipe, `npm test` (60 tes), Prettier dan build statis lulus. HTML ekspor `/builder` berisi arahan robots serta lima tombol dengan target `aria-controls` yang valid.
- Pemilik menjalankan `npm run test:e2e -- e2e/editor-workspace.spec.ts` di Terminal proyek. Empat tes Chromium lulus dalam 7,8 detik (exit 0), mencakup navigasi keyboard, enam lebar layar, simpan dan reload judul, serta status dan isi draf saat IndexedDB ditolak.
- Tindak lanjut sidebar editor. Di produksi, label Template terbelah dan rail keluar dari layar ketika form digulir pada 1024 dan 1440 px. Perbaikan lokal membagi scroll form dan pratinjau pada desktop, mempertahankan rail dan topbar, serta memperjelas pilihan aktif dan meratakan tombol pada mobile. Pengujian Chromium menambah skenario scroll desktop dan memastikan pengurutan bagian dengan seret dan keyboard tetap bekerja.
- Lint, pemeriksaan tipe, 89 tes unit, dan build statis lulus pada salinan uji tanpa cache dev. Pemindaian Tailwind pada salinan dibatasi ke `src` agar tidak memindai artefak verifikasi. Verifikasi HTTP NGINX lulus. Sebanyak 45 dari 47 skenario Chromium lulus pada putaran pertama. Dua cek aset yang semula melewati proxy uji lulus setelah permintaannya memakai soket Unix NGINX yang sama. Perbaikan sidebar masih lokal.

### K-011 · DONE

- Panel Konten `/builder` memuat nama, posisi profesional, email, telepon, domisili, LinkedIn, GitHub, portofolio dan ringkasan. Formulir memakai aksi `updatePersonal` dan sesi draf yang sudah ada. Semua kolom menerima nilai kosong.
- Validasi menggunakan skema K-004. Email, telepon, atau tautan yang belum valid tetap terlihat dengan pesan pada kolom. Nilai sebelumnya tetap tersimpan dan teks yang belum valid bertahan saat berpindah panel dalam sesi editor.
- `npm test` (60 tes), lint, pemeriksaan tipe, build statis, Prettier dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/personal-fields.spec.t` di Terminal. Playwright cocok dengan `e2e/personal-fields.spec.ts` dan kedua tes Chromium lulus dalam 10,1 detik (exit 0).

### K-012 · DONE

- Panel Konten `/builder` menyediakan penambahan, penyuntingan dan penghapusan dengan konfirmasi untuk beberapa entri pendidikan. Setiap entri memakai ID tetap. Institusi, gelar, jurusan, tanggal mulai dan lulus, IPK opsional, dan deskripsi tersimpan melalui aksi K-005 dan autosave K-006.
- Validasi tanggal memakai skema K-004 dan menerima `YYYY`, `YYYY-MM`, atau nilai kosong. Teks yang belum valid tetap tersedia untuk diperbaiki pada kolom. Komponen validasi teks dipakai bersama oleh pendidikan dan data pribadi.
- `npm test` (60 tes), lint, pemeriksaan tipe, build statis, Prettier dan `git diff --check` lulus. Playwright menemukan dua tes pendidikan dan dua tes regresi data pribadi. Percobaan eksekusi berhenti sebelum Chromium berjalan karena sandbox menolak server lokal (`listen EPERM 127.0.0.1:3100`, exit 1). Verifikasi dari Terminal proyek masih diperlukan.
- Percobaan Chromium dari Terminal pemilik menghasilkan 3 lulus dan 1 gagal (exit 1). Snapshot menunjukkan panel pertama tertutup saat panel kedua dibuka, tetapi pencarian berdasarkan label mencakup kedua kolom Institusi di DOM. Tes sekarang menargetkan textbox yang tersedia bagi pengguna dan memeriksa panel pertama tertutup serta fokus berpindah ke kolom baru. Lint, pemeriksaan tipe, dan 60 tes unit lulus setelah koreksi. Eksekusi ulang Chromium menunggu Terminal proyek karena percobaan di sandbox masih berhenti pada `listen EPERM`.
- Pemilik menjalankan ulang `npm run test:e2e -- e2e/education-fields.spec.ts e2e/personal-fields.spec.ts` dari Terminal. Empat tes Chromium lulus dalam 10,4 detik (exit 0), termasuk pengelolaan dua entri, ID setelah reload, penghapusan dan validasi tanggal.
- Tindak lanjut **Masih kuliah** menyembunyikan tanggal lulus dan menyimpan status per entri. Tanggal lulus valid yang pernah diisi muncul kembali saat opsi dimatikan. Renderer bersama memakai `2023 – Sekarang` jika tahun mulai tersedia atau `Masih kuliah` bila kosong, termasuk di sidebar Harbor. Entri lama tanpa status tetap memakai format sebelumnya.
- Lint, pemeriksaan tipe, 89 tes unit, dan build statis lulus pada salinan uji dengan pemindaian Tailwind terbatas ke `src`. Enam belas tes Chromium lulus (24,2 detik, kode 0), termasuk pemulihan status setelah reload dan ekstraksi PDF A4 yang memuat kedua label dan mengecualikan tanggal lulus tersembunyi. Bukti di `test-results/k012-masih-kuliah/`. Perubahan masih lokal.
- Label diperluas menjadi **Jenjang atau gelar**, **Jurusan (opsional)**, dan **Masih menempuh pendidikan** untuk sekolah hingga perguruan tinggi. Penyimpanan memakai kolom draf yang sama. Lint, pemeriksaan tipe, 89 tes unit, build statis dan empat tes Chromium lulus (8,3 detik untuk Chromium). PDFKit membaca jenjang SMA dan S1 pada draf yang sama, termasuk `2023 – Sekarang`. Bukti di `test-results/k012-jenjang/`.
- Tombol **Naik** dan **Turun** mengurutkan entri pendidikan yang sudah ada melalui aksi `moveEntry` dan kontrol yang dipakai bersama Keterampilan. Fokus mengikuti entri, batas awal/akhir terjaga, dan urutan tersimpan. Lint, pemeriksaan tipe, 89 tes unit, build statis, uji HTTP dan enam tes Chromium lulus. Skenario pendidikan memasukkan universitas lebih dulu, memindahkannya ke bawah dengan keyboard, lalu memverifikasi urutan SD, SMA, universitas setelah muat ulang dan pada PDF. Bukti di `test-results/k012-urutan/`. Perubahan masih lokal.
- Kontrol urutan Pendidikan sekarang memakai ikon **↑** dan **↓** sejajar nama institusi, dengan label aksesibel yang menjelaskan arah dan entri. Build statis, lint, pemeriksaan tipe, 89 tes unit dan enam tes Chromium lulus (11,1 detik untuk Chromium), termasuk posisi ikon pada layar 360 px, keyboard, autosave, urutan PDF dan regresi Keterampilan. Bukti di `test-results/k012-panah/`. Perubahan masih lokal.

### K-013 · DONE

- Pratinjau dan PDF membagi isi menjadi **Pengalaman Kerja** dan **Pengalaman Magang**. Bagian yang memiliki isi tampil sesuai urutan kerja lalu magang. Pengaturan **Pengalaman kerja dan magang** di panel Tampilan mengatur posisi dan visibilitas kedua bagian bersama.
- Lint, pemeriksaan tipe, 90 tes unit, build produksi statis, uji HTTP NGINX, dan 19 tes Chromium lulus. Ekstraksi PDF Classic mencakup draf kerja saja, magang saja, dan keduanya. PDF Horizon, Metro, Harbor, Studio, Pop, Collage, dan Gallery juga diverifikasi untuk pemisahan dan urutan kedua bagian pada CV multihalaman. Bukti di `test-results/k013-bagian-magang/`. Perubahan masih lokal.
- Pratinjau dan PDF memakai nama bulan bahasa Indonesia untuk periode magang, misalnya `03 Agustus 2026 – sekarang` dan `15 Juni 2024 – 30 Agustus 2024`. Tanggal parsial tampil sesuai detail yang diisi, misalnya `2022 – April 2023`. Formulir dan penyimpanan tetap memakai format tanggal yang sama.
- Lint, pemeriksaan tipe, 90 tes unit, build produksi statis, uji HTTP NGINX, dan sembilan tes Chromium lulus. Uji magang memastikan pratinjau dan unduhan memakai sumber PDF yang sama. Ekstraksi PDF Classic mengonfirmasi nama bulan pada periode selesai, masih berjalan, dan tanggal parsial. Bukti di `test-results/k013-format-magang/`. Perubahan masih lokal.
- Di formulir magang, kalender bawaan browser tampil di samping kolom tanggal mulai dan selesai. Pemilihan di kalender dan input manual mendukung `YYYY-MM-DD`. Entri lama berformat `YYYY` atau `YYYY-MM` tetap valid, sementara **Masih magang di sini** menyembunyikan tanggal selesai beserta kalendernya.
- Lint, pemeriksaan tipe, 90 tes unit, build produksi statis, uji HTTP NGINX, dan sembilan tes Chromium lulus. Uji browser memakai layar 360 px untuk posisi kalender, memeriksa sinkronisasi isian dan penyimpanan setelah muat ulang, serta membaca tanggal lengkap `2024-06-15 – 2024-08-30` dari PDF. Bukti di `test-results/k013-kalender/`. Perubahan masih lokal dan verifikasi browser terbatas pada Chromium.
- Panel Konten `/builder` menambah formulir pengalaman kerja dan magang dengan perusahaan, jabatan, jenis kerja, lokasi, tanggal mulai dan akhir, status masih bekerja, deskripsi dan pencapaian. Aksi K-005 dan sesi K-006 menyimpan beberapa entri dan daftar pencapaian. Formulir pendidikan dan pengalaman memakai komponen entri bersama.
- Tombol **Tambah magang** mengisi jenis kerja Magang dan membuka formulir untuk perusahaan atau instansi, peran, lokasi, tanggal mulai dan selesai, deskripsi, serta pencapaian. Opsi **Masih magang di sini** menyembunyikan tanggal selesai selama magang berjalan. Format tanggal `YYYY` dan `YYYY-MM` mengikuti ketelitian yang disetujui. Draf kerja dan magang memakai skema dan aksi yang sama.
- Lint, pemeriksaan tipe, 89 tes unit, build statis dan uji HTTP NGINX lulus. Sembilan tes Chromium lulus (12,8 detik, kode 0). Uji magang memverifikasi fokus pada form baru, pemulihan tanggal setelah reload, pencapaian, dan hasil ekstraksi PDF dengan periode `2024-06 – 2024-08`. Bukti di `test-results/k013-magang/`. Perubahan masih lokal.
- Saat status masih bekerja aktif, kolom tanggal akhir disembunyikan. Melepas centang menampilkan kembali tanggal akhir tersimpan. Validasi tanggal memakai skema K-004 dan menerima `YYYY`, `YYYY-MM`, atau nilai kosong.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/experience-fields.spec.ts e2e/education-fields.spec.ts` di Terminal. Dua tes pengalaman dan dua tes regresi pendidikan lulus di Chromium dalam 10,6 detik (exit 0).

### K-014 · DONE

- Panel Konten `/builder` menyediakan tambah, sunting dan hapus dengan konfirmasi untuk beberapa entri organisasi. Nama, posisi, tanggal, tanggung jawab dan daftar pencapaian disimpan melalui aksi K-005 dan sesi K-006. Tanggal mengikuti format K-004. Kolom pencapaian dipakai bersama oleh formulir organisasi dan pengalaman kerja.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/organization-fields.spec.ts e2e/experience-fields.spec.ts` di Terminal. Satu tes organisasi dan dua tes regresi pengalaman kerja lulus di Chromium dalam 9,9 detik (exit 0).

### K-015 · DONE

- Panel Konten `/builder` mendukung tambah, sunting, hapus dengan konfirmasi, dan pengurutan keterampilan. Opsi kategori berasal dari skema K-004 dengan label Teknis, Soft skill, Alat dan Bahasa. Draf dapat memuat keterampilan tanpa kategori. Perubahan tersimpan melalui aksi dan sesi draf yang sudah ada.
- Tombol Naik dan Turun mengurutkan berdasarkan ID stabil. Fokus tetap pada kontrol pengurutan dan posisi baru diumumkan kepada pembaca layar. Verifikasi drag untuk pengurutan bagian editor mengikuti K-023.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/skill-fields.spec.ts e2e/organization-fields.spec.ts` di Terminal. Tes kategori, pengurutan keyboard dan pemulihan urutan, serta tes regresi organisasi lulus di Chromium dalam 8,7 detik (exit 0).

### K-016 · DONE

- Panel Konten `/builder` mendukung beberapa sertifikasi dengan nama, penerbit, tanggal terbit, tanggal kedaluwarsa opsional dan tautan kredensial opsional. Tambah, sunting dan hapus dengan konfirmasi memakai komponen entri dan autosave yang sudah ada.
- Tanggal menerima `YYYY`, `YYYY-MM`, atau nilai kosong. Tautan menerima URL HTTP/HTTPS absolut tanpa nama pengguna atau kata sandi. Entri yang belum valid tetap bisa diperbaiki pada kolom tanpa mengganti nilai valid di draf.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/certification-fields.spec.ts` di Terminal. Dua tes Chromium lulus dalam 10,4 detik (exit 0), meliputi tambah, sunting, hapus, masa berlaku opsional, dan penolakan tautan tidak valid.

### K-017 · DONE

- Panel Konten `/builder` mendukung beberapa entri proyek dengan nama, peran, deskripsi, daftar teknologi, tautan proyek dan tautan repositori. Tambah, sunting dan hapus dengan konfirmasi memakai komponen entri dan sesi autosave yang sudah ada.
- Teknologi ditulis satu per baris. Baris kosong dan spasi di tepi baris dirapikan saat pengguna meninggalkan kolom. Kedua tautan memakai skema K-004 yang menerima URL HTTP/HTTPS absolut tanpa kredensial. Teks tautan tidak valid tidak mengganti nilai valid di draf.
- `npm test` (60 tes), lint, pemeriksaan tipe, Prettier, build statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/project-fields.spec.ts` di Terminal. Dua tes Chromium lulus dalam 10,5 detik (exit 0), mencakup dua entri, pemulihan teknologi, dan validasi dua jenis tautan.

### K-018 · DONE

- Registri `src/features/cv/templates/registry.ts` memuat enam ID yang sudah digunakan skema, kategori, layout, urutan bagian default, aksen dan kemampuan font serta foto sesuai TECHNICAL T4/T11 dan DESIGN D5–D6. Kontrak `src/features/cv/rendering/resume-document.tsx` menerima model CV yang sama dan fungsi pembentuk halaman A4. Setiap layout menerima metadata template, preferensi dan daftar bagian yang sudah diurutkan serta disaring menurut visibilitas.
- `npm test` lulus (63 tes). Tiga tes K-018 memeriksa registri, preferensi dan urutan tanpa perubahan draf, serta hasil render PDF sintetis di Node dengan dua halaman A4, font Geist lokal tertanam dan anotasi tautan HTTPS. Lint, Prettier dan `git diff --check` lulus. Pemeriksaan tipe workspace awal menemukan deklarasi `LayoutProps` ganda di cache dev dan build. Pemeriksaan tipe, tes dan build statis lulus setelah `npm ci --offline --logs-max=0 --no-audit --no-fund` di salinan tanpa cache Next.js.
- Pengujian browser, ekstraksi teks aktual dan tampilan keenam template mengikuti integrasi dan verifikasi lanjutan. K-019 (Classic) memenuhi dependensi.

### K-019 · DONE

- Template Classic menerapkan tata letak A4 satu kolom hitam putih, nama terpusat, garis pemisah judul bagian, dan pengalaman kerja sebelum pendidikan pada urutan default. Kolom, entri, dan bagian kosong tidak menghasilkan teks. Status masih bekerja diprioritaskan atas tanggal akhir tersimpan. Tautan absolut HTTP/HTTPS divalidasi ulang saat render. Renderer Classic kini tersedia melalui `createTemplateDocument` di `src/features/cv/templates/template-document.tsx`.
- Classic memakai font Geist TrueType lokal yang sudah diverifikasi pada K-002. Pilihan font dokumen mengikuti K-039. Pemenggalan token panjang digunakan bersama oleh Classic dan prototipe.
- `npm test` (65 tes, dua tes baru Classic), lint, Prettier dan `git diff --check` lulus. Pemeriksaan tipe workspace menemukan duplikasi deklarasi Next.js dari cache dev dan build. `npm ci --offline --logs-max=0 --no-audit --no-fund`, pemeriksaan tipe dan build statis lulus di salinan tanpa cache.
- PDFKit di macOS memeriksa PDF sintetis lima halaman A4 dari renderer Node. Nama terpusat, teks dapat diseleksi, 26 entri pengalaman terbaca sesuai urutan, Unicode dan token panjang utuh, anotasi HTTPS aman, dan bagian organisasi kosong serta IPK kosong tidak muncul. Pratinjau browser aktual mengikuti K-022 dan kesesuaian hasil unduhan mengikuti K-026.

### K-007 · DONE

- Beranda mengganti halaman sementara dengan navbar desktop dan menu seluler, hero, showcase Classic, manfaat, bagian template, cara kerja, privasi, FAQ, CTA akhir, dan footer. CTA utama membuka `/builder`. Jika IndexedDB berisi draf yang valid, CTA hero menampilkan “Lanjutkan draf”. Tautan “Lihat template” menuju bagian Classic di beranda hingga galeri K-008 tersedia.
- Showcase memakai model CV, aksi penyuntingan, dan renderer Classic. Data sintetis terisolasi di memori. PDF dan PNG awal dihasilkan dari renderer dan fixture yang sama. Pemeriksaan visual PNG menemukan tumpang tindih antara nama dan posisi. Tinggi baris judul Classic dikoreksi dan aset dihasilkan ulang.
- `npm test` (65 tes), lint, pemeriksaan tipe dan build statis pada salinan tanpa cache Next.js lulus. Build menyalin kedua aset contoh tanpa perubahan. Tes Chromium beranda belum berjalan karena server lokal ditolak sandbox (`listen EPERM`, exit 1). Tes mencakup enam lebar layar, CTA, aset PDF, hasil render Classic lintas perubahan, dan pemulihan draf. Rute galeri lengkap menunggu K-008.
- Percobaan dari Terminal berhenti sebelum Chromium berjalan karena Next.js sudah aktif di port 3000 sementara Playwright mencoba memulai server kedua di port 3100. Konfigurasi sekarang dapat memakai server yang sudah aktif melalui `KARIRKU_E2E_PORT=3000 npm run test:e2e -- e2e/home.spec.ts`. Pencatatan dua tes dengan `--list`, lint, Prettier, dan `git diff --check` lulus. Sandbox masih menolak akses server lokal sehingga hasil kedua tes menunggu Terminal proyek.

- Pemilik menjalankan `npm run test:chromium` dan keempat tes lulus dalam 6,3 detik (exit 0). Dua tes beranda memverifikasi enam lebar layar, aset PDF contoh, tautan editor, pemulihan draf dan pemisahan perubahan showcase. Rute galeri lengkap masih tertunda.
- Setelah integrasi K-008, CTA Lihat template menuju `/templates`. Beranda menampilkan tiga pratinjau dari PDF aktual dan tautan ke seluruh galeri. Sampel Classic awal diperbarui agar memakai Inter seperti render saat disunting. Dua tes Chromium terbaru lulus, termasuk enam lebar layar dan CTA ke galeri/editor, pemulihan draf, dan pemisahan draf dari showcase.

### K-008 · DONE

- Galeri `/templates` menampilkan enam pratinjau dari renderer produksi dengan filter kategori. Keenam halaman detail memiliki tautan ke PDF contoh dari data sintetis dan pemilihan template yang mempertahankan draf di IndexedDB. Parameter URL hanya memuat ID template dan dihapus setelah pilihan diterapkan.
- Pemeriksaan tipe dan build ekspor statis lulus. Next.js menghasilkan rute galeri dan enam detail statis. Dua tes Chromium `e2e/template-gallery.spec.ts` lulus (1,9 dan 4,4 detik). Tes mencakup seluruh detail, berkas pratinjau, filter keyboard, dan pemilihan yang mempertahankan draf setelah muat ulang.
- Tampilan galeri pada 360 px dan 1280 px serta detail Studio ditinjau secara visual dari tangkapan Chromium.

### K-022 · DONE

- Panel Pratinjau `/builder` terhubung ke draf dan menghasilkan PDF Classic di browser dengan renderer K-019. Editor dan showcase beranda memakai hook yang sama. Perubahan menunggu 350 ms sebelum render. Hasil atau kegagalan yang kedaluwarsa diabaikan. PDF sebelumnya tetap tersedia selama pembaruan dan saat render terbaru gagal. Tombol Coba lagi mengulang render.
- Pembesaran mengirim parameter lebar dan persentase ke penampil PDF browser. Navigasi dan jumlah halaman menggunakan penampil bawaan. Penampil yang tidak mendukung PDF tertanam menyediakan tautan buka dokumen di tab baru. Ekspor editor mengikuti K-024.
- `npm run test` lulus (69 tes, termasuk empat tes penjadwalan pratinjau untuk debounce, hasil dan kegagalan kedaluwarsa, serta pemulihan setelah kegagalan). Lint dan `git diff --check` lulus. Pemeriksaan tipe dan build statis lulus pada salinan tanpa cache pengembangan Next.js. Sesuai arahan pemilik, pekerjaan dilanjutkan berdasarkan tes unit. Verifikasi UI, pembesaran, dan perbedaan dukungan penampil browser belum dijalankan. K-023 menunggu K-022.
- Uji bundel ESM versi browser melalui Node dengan satu kegagalan baca font sintetis lulus. Percobaan ulang menghasilkan Blob PDF A4 dengan font lokal tertanam, dan perubahan judul menghasilkan Blob dengan judul terbaru. Editor melepas pratinjau lama saat ID draf berubah.
- Dua tes Chromium di `e2e/editor-preview.spec.ts` terdaftar. Keduanya memeriksa isi Blob dari editor, parameter pembesaran, dan pemulihan yang mempertahankan PDF lama. `KARIRKU_E2E_PORT=3000 npm run test:e2e -- e2e/editor-preview.spec.ts` berhenti sebelum browser berjalan karena sandbox menolak server loopback (`listen EPERM`, exit 1). Setelah koreksi, 69 tes unit, lint, pemeriksaan tipe, dan build statis kembali lulus. Verifikasi UI Chromium masih diperlukan.
- `npm run test:chromium` menggabungkan dua tes K-007 dan dua tes K-022. Konfigurasi lokal memakai ulang server di port 3000 jika aktif. Pemeriksaan nilai konfigurasi lokal, CI dan port khusus, penemuan empat tes, 69 tes unit dan lint lulus. Percobaan menjalankan perintah baru di sandbox berhenti pada `listen EPERM 127.0.0.1:3000` sebelum tes berjalan.
- Pemilik menjalankan `npm run test:chromium` dan keempat tes lulus dalam 6,3 detik (exit 0). Dua tes K-022 memeriksa Blob dengan judul terbaru, parameter pembesaran, pemeliharaan PDF sebelumnya ketika pembaruan gagal, dan percobaan ulang. Browser lain dan pergantian seluruh template mengikuti pengujian lanjutan.

### K-023 · DONE

- Editor menampilkan ringkasan kolom yang belum valid di semua panel, dengan pesan tetap tersedia di kolom asal. Reset draf memakai dialog konfirmasi bersama dan sesi penyimpanan K-006. Reset mengembalikan editor dan pratinjau ke draf baru setelah transaksi berhasil.
- Panel Tampilan memberi kontrol visibilitas dan pengurutan bagian Classic. Pengurutan menerima seret atau tombol Naik dan Turun, mengembalikan fokus ke tombol, dan mengumumkan posisi baru. Preferensi tersimpan per template dan memakai urutan yang sama dengan renderer PDF. Aturan kemampuan template lain mengikuti K-039.
- `npm run test` (71 tes), lint, Prettier, `git diff --check`, pemeriksaan tipe dan build statis di salinan bersih lulus. Dua tes baru memeriksa isolasi preferensi dan urutan serta visibilitas pada PDF Classic aktual. Dua tes Chromium di `e2e/editor-sections.spec.ts` terdaftar. Percobaan dari sandbox berhenti sebelum tes berjalan karena server lokal ditolak (`listen EPERM`). Verifikasi dari Terminal proyek masih diperlukan.
- Pemilik menjalankan `npm run test:e2e -- e2e/editor-sections.spec.ts` di Terminal. Dua tes Chromium lulus dalam 7,4 detik (exit 0), mencakup pengurutan dan visibilitas pada PDF setelah reload serta validasi lintas panel dan reset dengan konfirmasi.

### K-024 · DONE

- Alur unduhan untuk draf yang memuat nama memakai Blob PDF Classic yang sama dengan pratinjau. Tautan menunggu versi draf terkini dan status menyampaikan persiapan, kegagalan, atau dimulainya unduhan. Sanitasi nama berkas dipakai bersama dengan prototipe K-002.
- Pemilik menyetujui nama lengkap sebagai syarat unduh sesuai TECHNICAL T10. Kolom yang kosong atau hanya berisi spasi menonaktifkan unduhan dan menampilkan petunjuk. Nama satu kata tetap diterima. Draf dan pratinjau tetap tersedia sebelum nama diisi.
- `npm run test` (76 tes), lint, Prettier, pemeriksaan tipe dan build statis di salinan bersih lulus. Dua tes K-024 terdaftar di `e2e/editor-download.spec.ts` untuk kesamaan byte, nama berkas, dan pemulihan setelah kegagalan. Percobaan Chromium di sandbox berhenti pada `listen EPERM` sebelum tes berjalan.
- Pemilik menjalankan `npm run test:e2e -- e2e/editor-download.spec.ts` di Terminal. Dua tes Chromium lulus dalam 5,7 detik (exit 0). Setelah petunjuk nama ditambahkan, empat tes komponen memverifikasi tombol nonaktif meski PDF sudah siap serta unduhan untuk nama satu kata. Total 80 tes unit, lint, Prettier, pemeriksaan tipe dan build statis lulus. Chromium memverifikasi alur draf bernama pada versi sebelum petunjuk ditambahkan. K-025 memenuhi dependensi.

### K-025 · DONE

- PDFKit menemukan tiga karakter melewati margin kanan pada nama sintetis tanpa spasi. Pemenggalan nama Classic 22 pt sekarang memberi lebih banyak peluang patah baris sambil mempertahankan gugus Unicode. Pemenggalan isi dan ukuran font mengikuti pengaturan sebelumnya.
- Verifikasi PDFKit pada keluaran renderer Node dan Blob dari bundel browser yang dijalankan di Node lulus. Keduanya menghasilkan 19 halaman A4 pada ukuran isi 12 pt, margin 20 mm, dan spasi 1,5. Seluruh 99 kemunculan paragraf sintetis, teks Latin Unicode, nama panjang, token tanpa spasi, dan bagian penutup terbaca. Tidak ada teks yang melewati batas pemeriksaan margin. Empat anotasi tautan panjang menuju URL yang utuh. Halaman pertama dan terakhir ditinjau secara visual.
- `npm run test` lulus (83 tes, tiga tes regresi baru). Lint, Prettier, `git diff --check`, pemeriksaan tipe dan build statis di salinan tanpa cache lulus. Cakupan Unicode mengikuti glif font Geist yang tersedia. Tes Chromium untuk draf panjang belum dijalankan. Verifikasi PDF dari unduhan browser dan kesesuaian pratinjau masuk K-026.

### K-026 · DONE

- Tes `e2e/classic-pdf.spec.ts` menyusun CV sintetis di editor, memeriksa penolakan tautan yang tidak valid, lalu membandingkan setiap byte PDF unduhan dengan sumber iframe pratinjau. Verifikator `scripts/verify-classic-pdf.swift` dijalankan otomatis di macOS untuk memeriksa A4, ekstraksi teks berurutan, anotasi HTTP/HTTPS tanpa kredensial, posisi nama, dan font tertanam.
- PDFKit mengonfirmasi satu halaman A4 dan teks dapat diseleksi dari berkas unduhan Chromium yang tersimpan pada K-024. Sampel K-026 dari bundel browser yang dijalankan di Node menghasilkan empat halaman A4, 50 penanda teks berurutan termasuk 40 paragraf, dua anotasi aman, nama terpusat, dan font tertanam. Halaman pertama dan terakhir sampel ini ditinjau secara visual. Verifikator menolak PDF saat penanda yang diharapkan sengaja ditukar.
- `npm run test` (83 tes), lint, Prettier, pemeriksaan tipe di salinan tanpa cache, dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/classic-pdf.spec.ts` di Terminal. Satu tes Chromium lulus dalam 40,9 detik (exit 0). Byte `CV_Ayu_Fiktif.pdf` dari unduhan identik dengan sumber iframe pratinjau. Pemeriksaan ulang berkas unduhan dengan `scripts/verify-classic-pdf.swift` lulus (exit 0). PDFKit mengonfirmasi empat halaman A4, 50 penanda teks berurutan, dua tautan aman, nama terpusat, dan font tertanam. K-039 dan K-021 memenuhi dependensi.

### K-020 · DONE

- Panel Template di `/builder` menyediakan Nordic (`minimal-professional`). Dokumen satu kolom memakai skema CV yang sama, nama rata kiri, jarak antarbagian lebih lapang, dan aksen bawaan Forest Green pada judul serta garis pemisah. Isi dan tautan tetap memakai renderer teks lokal. Unduhan mengambil Blob pratinjau terbaru melalui alur yang sudah ada.
- Renderer menggunakan preferensi Nordic yang sudah didukung panel Tampilan. PDFKit lulus untuk empat keluaran Node (exit 0). Setiap PDF berisi empat halaman A4, 43 penanda teks berurutan termasuk Unicode dan akhir dokumen, satu anotasi tautan HTTPS, nama rata kiri, serta Geist tertanam. Warna judul terverifikasi untuk bawaan, Burgundy, Mustard, dan HEX terang. Pada dua kasus berkontras rendah judul memakai teks gelap. Halaman pertama dan terakhir sampel bawaan telah ditinjau secara visual.
- `npm run test` (88 tes), lint, Prettier, pemeriksaan tipe, build ekspor statis dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/nordic-pdf.spec.ts e2e/graduate-pdf.spec.ts e2e/classic-pdf.spec.ts e2e/document-settings.spec.ts`. Empat tes Chromium lulus dalam 8,3 detik (exit 0). Tes Nordic memverifikasi penolakan HEX invalid, pembaruan PDF dengan preset Burgundy, persistensi setelah muat ulang, dan kesamaan byte unduhan dengan sumber pratinjau.
- Pemeriksaan ulang PDFKit atas unduhan Nordic `CV_Rani_Fiktif.pdf` lulus (exit 0). PDF memuat empat halaman A4, 41 penanda teks berurutan, satu anotasi aman, nama rata kiri, dua warna teks sesuai harapan, dan Geist tertanam. Pilihan empat font berlisensi dan pengujian lanjutan pengaturan Nordic masuk K-039. K-008 masih menunggu K-036, K-037 dan K-038.

### K-021 · DONE

- Pilihan Classic dan Graduate di panel Template `/builder` menggunakan draf dan pratinjau PDF yang sama. Pergantian template memakai aksi yang menyimpan ID template tanpa mengubah isi CV. Tampilan memakai preferensi template yang dipilih, dan unduhan menunggu Blob terbaru.
- Graduate menampilkan dokumen monokrom satu kolom dengan nama rata kiri, judul bagian tanpa garis pemisah, dan pendidikan serta organisasi sebelum pengalaman kerja pada urutan default. Bagian pengalaman kerja tampil hanya saat terisi dan terlihat. Font memakai Geist lokal seperti Classic selama K-039 belum selesai.
- PDFKit lulus untuk tiga sampel dari renderer Node (exit 0). Graduate dengan dan tanpa pengalaman kerja menghasilkan tiga halaman A4, masing-masing 41 dan 39 penanda teks berurutan, nama rata kiri, satu tautan aman, dan font tertanam. Classic pembanding menghasilkan tiga halaman A4, 41 penanda teks berurutan, nama terpusat, satu tautan aman, dan font tertanam. Halaman pertama dan terakhir Graduate tanpa pengalaman ditinjau secara visual.
- `npm run test` (88 tes), lint, Prettier, pemeriksaan tipe, build ekspor statis, dan `git diff --check` lulus. Pemilik menjalankan `npm run test:e2e -- e2e/graduate-pdf.spec.ts e2e/classic-pdf.spec.ts e2e/document-settings.spec.ts`. Tiga tes Chromium lulus dalam 8,5 detik (exit 0). Tes Graduate memverifikasi pilihan template via keyboard, persistensi setelah muat ulang, isi draf tetap tersedia setelah berganti template, dan unduhan identik dengan sumber pratinjau.
- Pemeriksaan ulang berkas hasil unduhan `CV_Sari_Fiktif.pdf` dengan `scripts/verify-classic-pdf.swift` lulus (exit 0). PDFKit mengonfirmasi tiga halaman A4, 37 penanda teks berurutan, satu tautan aman, nama rata kiri, font tertanam, dan bagian pengalaman kerja kosong tidak tampil.

### K-036 · DONE

- Executive tersedia di panel Template `/builder`. Header Navy Blue bawaan memuat identitas dan kontak. Warna aksen kustom mengikuti preferensi template. Teks dan tautan menggunakan warna yang memenuhi ambang kontras pada latar header.
- PDFKit lulus untuk tiga sampel dari renderer Node (exit 0) dengan Navy Blue, Mustard, dan HEX terang. Setiap PDF memiliki empat halaman A4, 54 penanda teks berurutan dari semua bagian, tiga anotasi aman, empat warna teks sesuai ekspektasi, dan Geist tertanam. Halaman pertama dan terakhir sampel bawaan diperiksa secara visual.
- Regresi renderer setelah Inter menjadi font bawaan lulus di PDFKit (lima halaman A4, 48 penanda teks, tiga tautan aman, dua warna teks cocok). Tes Chromium unduhan menghasilkan empat halaman A4 yang identik dengan sumber pratinjau. PDFKit memeriksa 40 penanda teks, satu anotasi, dan tiga warna teks sesuai batas kontras.

### K-037 · DONE

- Horizon tersedia di panel Template `/builder`. Kontak dan keterampilan berada di sidebar sekitar 32% lebar isi. Renderer menulis sidebar sebelum kolom utama pada setiap halaman. PDFKit dapat menyelingi teks kedua kolom berdasarkan posisi visual. Urutan dalam masing-masing kolom mengikuti preferensi. Kolom yang berlanjut tetap pada posisinya ketika kolom lain sudah habis. Nama dan foto tidak diulang pada halaman lanjutan.
- PDFKit memeriksa tiga sampel stres dari renderer Node. Kolom utama yang panjang menghasilkan lima halaman dengan 28 peran dan dua keterampilan. Sidebar yang panjang menghasilkan empat halaman dengan satu peran dan 110 keterampilan. Sampel dengan foto dan kedua kolom panjang menghasilkan lima halaman dengan 28 peran dan 110 keterampilan. Penanda berada dalam batas kolomnya. Halaman awal dan akhir ditinjau secara visual.
- Sampel terpisah dengan foto, tanpa foto, dan foto tersembunyi menghasilkan empat halaman A4 dengan 42 penanda teks berurutan dan satu tautan aman per PDF. Pada regresi dengan Inter, PDFKit memeriksa posisi dan urutan hingga 30 peran dan 115 keterampilan tanpa kehilangan penanda saat kedua kolom melanjutkan halaman. Chromium lulus untuk unduhan empat halaman tanpa foto yang identik dengan sumber pratinjau.

### K-038 · DONE

- Studio tersedia di panel Template `/builder`. Blok header asimetris memakai Terracotta sebagai aksen bawaan. Foto opsional tampil dalam blok header hanya jika tersedia dan diatur terlihat. Konten utama tetap mengalir ke halaman selanjutnya.
- PDFKit lulus (exit 0) untuk tiga sampel Node dengan foto, tanpa foto, dan foto tersembunyi. Masing-masing memuat empat halaman A4, 42 penanda teks berurutan, warna judul yang diharapkan, satu tautan aman, dan Geist tertanam. PDF sampel tanpa foto juga ditinjau secara visual. Regresi dengan Inter lulus untuk lima halaman A4 dan 48 penanda teks pada masing-masing mode dengan dan tanpa foto. Chromium lulus untuk unduhan empat halaman tanpa foto yang identik dengan sumber pratinjau.

### K-040 · DONE

- Panel Tampilan Horizon dan Studio menerima JPEG, PNG, atau WebP hingga 5 MB berdasarkan penanda berkas dan keberhasilan decode. Canvas mengodekan ulang foto sebagai JPEG dengan sisi maksimal 1024 px. Blob dan referensinya ditulis dalam transaksi IndexedDB yang sama. Ganti menghapus blob lama, hapus mengosongkan referensi, dan reset membersihkan penyimpanan foto. Visibilitas disimpan per template.
- PDF keluaran Horizon dan Studio diperiksa untuk memastikan objek gambar hanya hadir pada mode foto tampil. PDFKit memverifikasi isi teks di ketiga mode. `npm run test` (89 tes), lint, Prettier, pemeriksaan tipe, build ekspor statis dan `git diff --check` lulus. Tes tambahan memeriksa referensi, penyimpanan blob, pemulihan, penggantian, dan penghapusan pada sesi draf.
- Chromium lulus untuk pemilihan foto, penolakan format palsu dan ukuran lebih dari 5 MB, normalisasi PNG 1400 × 700 ke JPEG 1024 × 512, pemulihan lewat IndexedDB, visibilitas per template, penghapusan, dan ketiadaan permintaan HTTP ke origin lain selama alur foto. Dua tes regresi IndexedDB juga lulus, termasuk reset yang membersihkan blob dan penolakan tulisan tab lama. K-041 memenuhi dependensi.

### K-039 · DONE

- Di `/builder`, panel Tampilan untuk Classic mengatur tiga ukuran teks, tiga margin, dan tiga spasi baris lewat preferensi per template yang dipakai pratinjau dan unduhan. Classic tetap monokrom. Pengaturan bagian mempertahankan visibilitas dan menerapkan pengurutan dalam masing-masing wilayah untuk Horizon.
- Registri pengaturan dan kontrak PDF mendukung sembilan preset, pilihan HEX enam digit dan kontras teks minimum 4,5:1 pada latar yang diuji. PDFKit memeriksa 50 PDF sintetis dari renderer Node (exit 0), mencakup sembilan preset dan tiga contoh HEX kustom pada masing-masing template beraksen. Warna judul sesuai ekspektasi, termasuk teks gelap untuk aksen berkontras rendah. Warna teks di header Executive dan di sidebar Horizon juga diperiksa. Classic dan Graduate tetap monokrom saat diberi preferensi aksen. Pengujian Chromium K-020 memverifikasi pembaruan PDF dan persistensi preset Burgundy pada Nordic.
- Build ekspor statis lulus pada implementasi awal. Pemilik menjalankan `npm run test:e2e -- e2e/document-settings.spec.ts` di Chromium (exit 1). Tes berhenti pada pengecekan pertama setelah perubahan ukuran teks. Pratinjau dan unduhan memakai Blob yang sama, dengan fragmen `#view=FitH` pada tautan pratinjau. Tes telah dikoreksi untuk membandingkan URL Blob tanpa fragmen dan tetap memeriksa pembaruan PDF di setiap perubahan pengaturan.
- Setelah koreksi tes, `npm run test` (87 tes), lint, Prettier untuk berkas tes dan pemeriksaan tipe lulus. Pemilik menjalankan `npm run test:e2e -- e2e/document-settings.spec.ts` dari Terminal. Satu tes Chromium lulus dalam 6 detik (exit 0). Ketiga kontrol memperbarui Blob PDF, pratinjau dan unduhan menunjuk Blob yang sama, dan pilihan bertahan setelah muat ulang.
- Empat berkas font resmi beserta lisensi OFL 1.1 tersedia di `public/fonts/cv/`. Sumbernya [Inter 4.1](https://rsms.me/inter/download/), [Noto Sans dan Noto Serif 2.015](https://notofonts.github.io/latin-greek-cyrillic/), dan [Liberation Sans 2.1.5](https://github.com/liberationfonts/liberation-fonts/releases/tag/2.1.5). Pemeriksaan metadata font mengonfirmasi izin embedding dan cakupan karakter pada sampel Latin. Empat hasil renderer Node memuat subset font yang sesuai dan melewati ekstraksi teks Unicode di PDFKit (exit 0).
- Panel Tampilan memilih font PDF per template. Inter menjadi bawaan untuk draf tanpa preferensi font. Font dimuat dari origin KarirKu dan diterapkan ke Blob pratinjau yang sama dengan unduhan. Keempat aset dari server lokal identik dengan berkas repo. Sebanyak 24 kombinasi template dan font lulus pemeriksaan penyematan dan ekstraksi teks di PDFKit.
- Dua tes Chromium lulus untuk empat pilihan font yang benar-benar tertanam, preferensi yang bertahan setelah muat ulang dan tersimpan terpisah pada Classic dan Nordic, serta pengaturan ukuran, margin dan spasi Classic yang memperbarui pratinjau.

### K-041 · DONE

- PDFKit lulus untuk matriks 18 PDF sintetis dari enam template dengan isi minimal, normal, panjang, dan Unicode. Matriks mencakup ukuran 10/11/12 pt, margin 12/16/20 mm, spasi 1,15/1,35/1,5 dan batas HEX putih. Horizon diperiksa lagi per kolom karena pembacaan lintas kolom dapat menyelingi teks. Pemeriksaan warna dan penyematan empat font tercatat di K-039, serta mode foto dan preferensinya di K-037, K-038, dan K-040.
- Matriks awal menemukan PDFKit membaca nama Classic setelah isi pada sampel pendek Noto Sans. Nama tetap rata tengah, sementara posisi profesional, kontak, dan tautan sekarang rata kiri sejajar isi. PDFKit dan tes unduhan Chromium lulus setelah koreksi. Sampel Classic beranda dan galeri dirender ulang.
- Chromium memverifikasi draf yang sama dapat berpindah ke enam template, pratinjau dan unduhan menunjuk Blob yang sama, opsi disajikan sesuai kemampuan template, serta pilihan bertahan setelah muat ulang. Untuk PDF panjang, tes unduhan enam template didukung ekstraksi teks PDFKit.
- Seluruh 44 tes Playwright lulus pada hasil build statis yang disajikan melalui server loopback proyek (35,3 detik, exit 0). Chrome for Testing 159.0.8154.6, profil pengujian, server uji, dan artefak disimpan dalam folder proyek. `npm run test` (89 tes), lint, Prettier, pemeriksaan tipe, build statis, serta `git diff --check` lulus. K-027 dan K-031 menunggu tinjauan naskah K-009. Matriks browser lain berada di K-029.

### K-042 · DONE

- Pemilik menyetujui perluasan pada 2026-12-05. Metro menambah kategori Modern. Pop, Collage, dan Gallery menambah kategori Kreatif. Studio mempertahankan ID dan preferensi lama dengan desain baru. Keempat template Kreatif memakai foto lokal opsional dan tetap merender tanpa foto. PRD v1.2, DESIGN, WBS, dan TECHNICAL mencatat perubahan.
- Galeri berisi 2 ATS, 4 Modern, dan 4 Kreatif. Lima PDF dan PNG aktual dihasilkan dari renderer bersama, dengan potret ImageGen fiktif pada empat contoh Kreatif. Seluruh detail menunjuk aset yang tersedia, dan sitemap build berisi 17 URL. Tangkapan visual desktop dan mobile tersedia di `test-results/k042/`.
- `npm run ci` lulus pada salinan build statis dengan pemindaian Tailwind yang dibatasi ke `src`, termasuk lint, pemeriksaan tipe, dan 89 tes unit. Verifikasi HTTP NGINX lulus. Uji renderer tambahan menghasilkan PDF contoh dan mencakup 55 kombinasi dari lima desain, sembilan preset, dua batas HEX, serta variasi font, ukuran, jarak baris dan margin.
- Seluruh 51 skenario Chromium lulus pada ekspor statis lokal via soket Unix (58,0 detik, kode 0). PDFKit memverifikasi A4 multihalaman, teks yang bisa diseleksi, urutan isi, dan tautan pada seluruh template. Tes produksi lokal juga melihat satu draf yang sama saat beralih di antara sepuluh template dan mengekspor PDF berisi foto Gallery. Uji foto dengan pemeriksaan unduhan tambahan lulus (9,7 detik, kode 0).
- K-042 selesai pada workspace. Rilis publik dan verifikasi galeri terbaru mengikuti daftar penutupan K-035.

### K-043 · DONE

- Harbor adalah desain Modern orisinal dengan nama dan posisi di kolom utama. Panel kiri biru gelap memuat foto lokal opsional, kontak, pendidikan, dan keterampilan. Warna teks panel mengikuti kontras aksen. PDF contoh dan thumbnail menggunakan renderer yang sama dengan editor dan memakai ulang potret fiktif K-042.
- `npm run ci` lulus pada salinan build statis lokal dengan pemindaian Tailwind dibatasi ke `src`, termasuk lint, typecheck dan 89 tes unit. Uji HTTP NGINX lulus. Halaman detail Harbor menunjuk ke kedua aset contoh dan sitemap build memuat 18 URL.
- Chromium yang sudah terpasang menjalankan 52 skenario terhadap NGINX lokal (59,3 detik, kode 0). Harbor lulus unduhan empat halaman tanpa foto, unduhan dengan foto, penyembunyian foto setelah muat ulang, dan pergantian di antara sebelas template tanpa kehilangan draf. PDFKit juga memverifikasi tujuh halaman A4 dengan foto serta 52 penanda teks utuh dari kolom kiri dan kanan. Bukti berada di `test-results/k043/`. Rilis publik mengikuti daftar penutupan K-035.

### K-027 · DONE

- Meninjau cakupan skema (data rusak serta versi tidak dikenal), reducer (aksi valid dan ditolak), sesi draf (reset gagal, kuota, dan konflik revisi), pratinjau (hasil kedaluwarsa, gagal, dan percobaan ulang), pengaturan dokumen, serta PDF (nama file dan data sintetis). Rangkaian E2E mencakup integrasi form, kegagalan penyimpanan, galeri, pratinjau, unduhan, dan penggantian template.
- TypeScript mengecualikan `test-results` dari pencarian sumber karena folder tersebut berisi artefak salinan proyek. Server dev yang sedang berjalan tetap memiliki deklarasi dev Next.js aktif. Pemeriksaan tipe dan build dijalankan dari salinan verifikasi bersih di dalam KarirKu tanpa mengganggu server tersebut.
- `npm run lint`, `npm test` (89 tes dalam 13 file), `npm run typecheck`, `npm run build` dalam mode default dan ekspor statis, serta `git diff --check` lulus (kode 0). Pemeriksaan lint dan unit dijalankan dari root proyek. Pemeriksaan E2E dicatat di K-028.

### K-028 · DONE

- Seluruh 44 tes Playwright lulus (kode 0, 28,7 detik) terhadap build statis terbaru pada loopback, menggunakan Chrome for Testing 159.0.8154.6. Cakupan meliputi pembuatan dan suntingan CV tanpa login, autosave dan reload IndexedDB, CTA **Lanjutkan draf** dari beranda, enam template yang mempertahankan draf, reset dengan konfirmasi, serta unduhan PDF aktual.
- Enam gambar galeri dan contoh PDF diperiksa. Pengujian mencocokkan byte PDF unduhan dengan pratinjau dan memeriksa teks serta urutan baca dengan PDFKit pada contoh yang dicakup tes. Matriks lintas browser berada di K-029.

### K-029 · DONE

- Chrome for Testing 159.0.8154.6 pada Mac menjalankan tes desktop dan viewport 320–1440 px. Cakupan meliputi navigasi keyboard, label dan fokus form, dialog dan accordion, kontras token, preferensi pengurangan gerak, dan mode editor pada lebar layar berbeda.
- Pemeriksaan langsung pada editor lebar 320 dan 1440 px lulus (kode 0). Perpindahan fokus lewat Tab mempertahankan cincin fokus 2 px yang terlihat, dan kontrol nama dapat ditemukan berdasarkan label aksesibelnya.
- Firefox 159.0 dan WebKit 27.2 di Mac masing-masing lulus 13 skenario (kode 0) di build statis, termasuk navigasi, fokus, pemulihan draf, penanganan penolakan IndexedDB, privasi, dan unduhan PDF. Tes WebKit Mac memakai Option+Tab agar tombol masuk urutan fokus sesuai perilaku browser uji. Perpindahan fokus dan aktivasi dengan Enter/Spasi tetap diperiksa.
- Sepuluh skenario Playwright lulus (kode 0, 3,8 detik) pada emulasi Pixel 7 Chromium dan iPhone 13 WebKit, mencakup beranda, galeri, informasi, dan editor. Hasil mobile berasal dari emulasi pada Mac. Safari asli dan perangkat fisik Android/iOS belum diuji.
- Pemilik menyetujui Chrome/Edge 111+, Firefox 128+, dan Safari/iOS 16.4+ sebagai versi minimum. Bukti otomatis di atas memakai versi browser yang tercantum di masing-masing hasil. Versi minimum belum diuji langsung.
- Tes `e2e/editor-mobile-touch.spec.ts` lulus pada emulasi Chromium dan WebKit (kode 0, dua skenario dalam 2,3 detik). Kontrol sentuh memindahkan panel, mengunduh PDF dengan nama yang diharapkan, serta menghapus draf sampai tetap kosong setelah reload. Lint dan Prettier untuk tes baru, serta pemeriksaan tipe pada salinan bersih di dalam KarirKu, lulus.
- Seluruh 46 tes Chromium lulus setelah penambahan tes sentuh (kode 0, 29,1 detik). Pemeriksaan ukuran teks 200% pada viewport 768 px lulus di Chromium, Firefox, dan WebKit. Beranda, galeri, panduan, serta editor tidak meluber secara horizontal. Form tetap dapat disimpan dan tombol unduh tersedia. Pembesaran disimulasikan dengan mengubah ukuran font akar.
- Microsoft Edge 158.0.4370.61 ARM64 lulus 18 tes Playwright (kode 0, 11,9 detik), termasuk layout desktop/mobile, keyboard dan fokus, kontras, galeri, penyimpanan draf, serta unduhan PDF. Paket Intel sempat gagal dijalankan di Mac ini. Paket universal diverifikasi dengan SHA-256 dan tanda tangan Microsoft, lalu diekstrak dan dijalankan dari cache lokal KarirKu.
- Pemilik menetapkan bahwa pengujian browser desktop dan emulasi mobile cukup untuk menutup K-029 pada MVP. Hasil tes yang tercatat memenuhi kriteria tersebut. Penutupan memakai bukti yang sudah ada tanpa menjalankan ulang tes.
- Pengujian singkat lanjutan memakai Chromium dan WebKit yang sudah tersedia di KarirKu. Playwright lulus enam skenario (kode 0, 5,3 detik) pada ekspor statis lokal dengan kandidat CSP. Beranda, pemulihan draf dari IndexedDB, dan kecocokan byte PDF unduhan dengan pratinjau lulus di kedua browser. Build Docker K-033 tidak termasuk dalam pengujian ini.

### K-030 · DONE

- Tes `editor-privacy.spec.ts` menggunakan isi CV sintetis. Penanda tidak muncul di URL, header atau isi permintaan HTTP maupun konsol browser. Teks bertanda HTML tetap berupa teks setelah muat ulang. Pratinjau dan unduhan memakai Blob lokal, dan reset menghapus isi yang tersimpan. Tes K-028 juga memverifikasi penolakan tautan tidak aman serta penghapusan foto dari IndexedDB. `npm audit --json` melaporkan nol advisori (kode 0).
- Respons server ekspor standar tidak memuat header CSP. Uji kandidat CSP mendapati Yoga WebAssembly memerlukan izin kompilasi WASM dan akses ke data WASM lokal. Zod menggunakan `jitless` agar validasi tidak mencoba evaluasi JavaScript saat CSP memblokirnya.
- Kandidat teruji memakai hash SHA-256 untuk skrip inline Next dari HTML final, `script-src 'self' 'wasm-unsafe-eval'`, Blob untuk pratinjau PDF, dan koneksi yang terbatas pada origin sendiri, Blob dan data lokal. JavaScript `unsafe-eval` tidak diizinkan. Seluruh 46 tes Chromium pada server kandidat lulus (kode 0, 30,4 detik), termasuk uji header aktif dan ketiadaan pelanggaran pada alur inti editor. Lint, 89 tes unit, build, dan pemeriksaan tipe kembali lulus. Hosting/container masih perlu menerapkan kebijakan setara dan memverifikasi header aktual pada K-033/K-034.
- Empat tes Firefox 159.0 dengan kandidat CSP lulus (kode 0, 5,9 detik). Header aktif, pratinjau dan unduhan bekerja, percobaan ulang berhasil, dan penanda tidak muncul pada jaringan atau konsol.
- Empat tes yang sama lulus di WebKit 27.2 dengan kandidat CSP aktif (kode 0, 4,7 detik).

### K-031 · DONE

- Metadata khusus tiap halaman publik memakai judul dan deskripsi unik. `KARIRKU_SITE_ORIGIN` mengatur URL canonical dan Open Graph, URL gambar contoh sintetis, serta sitemap. FAQ, Panduan, Tentang, Privasi, Ketentuan, beranda, galeri, dan enam halaman detail tercantum dalam sitemap. Editor dan dua rute internal menggunakan `noindex, nofollow` dan dikecualikan dari sitemap. `robots.txt` mengizinkan crawler membaca arahan noindex di halaman.
- Dua build statis lulus (kode 0). Pemeriksaan output HTML/XML menggunakan `https://karirku.example` sebagai origin sintetis dan memverifikasi canonical, OG, keberadaan gambar, deskripsi unik, robots, dan ketepatan 13 rute sitemap. Build tanpa origin menghasilkan sitemap kosong dan menandai 13 halaman publik `noindex`. Data draf tidak digunakan untuk metadata, gambar, atau daftar URL.
- Origin produksi masih perlu dikonfirmasi saat penyiapan rilis. Kondisi uji performa T10 sudah disetujui untuk K-032.

### K-032 · DONE

- Prasyarat K-041 dan K-031 berstatus DONE. Pemilik menyetujui contoh CV standar dan kondisi pengukuran T10.
- Baseline memakai data sintetis `classicSample` (Ayu Fiktif), pengaturan default Classic, dan build produksi statis di loopback pada Apple M2 dengan RAM 16 GB, macOS 15.7.5, serta Chrome for Testing 159.0.8154.6. Viewport desktop 1440 × 900. Lighthouse 13.7.0 berjalan dengan profil desktop, tanpa simulasi pelambatan jaringan atau CPU.
- Lima audit awal beranda menghasilkan median LCP 124 ms, CLS 0,0019, dan skor performa 100. Nilai terburuk ialah 782 ms, 0,0019, dan 99. Lima audit awal editor dengan draf baru menghasilkan median LCP 134 ms, CLS 0,1505 dan skor 94. Nilai terburuk ialah 139 ms, 0,1505 dan 94. CLS editor melewati target 0,1. Laporan Lighthouse mencatat CLS sekitar 0,005 untuk main frame dan sekitar 0,151 saat subframe ikut dihitung.
- Baseline PDF Classic memulihkan draf sintetis yang sama dari IndexedDB. Lima percobaan per kondisi menghasilkan kesiapan unduh median 578 ms dan maksimum 631 ms pada cache dingin, serta median 500 ms dan maksimum 511 ms pada cache hangat. Unduhan setelah PDF siap membutuhkan median 31 ms dan maksimum 42 ms pada cache dingin, serta median 27 ms dan maksimum 34 ms pada cache hangat. PDFKit mengonfirmasi sepuluh unduhan berisi satu halaman A4 dan teks yang dapat diekstrak. Playwright mencocokkan byte unduhan dengan blob pratinjau.
- Event Timing mencatat latensi tertinggi 32 ms pada 150 interaksi editor sintetis berupa klik panel dan input keyboard. Data INP lapangan belum tersedia.
- Editor menunda render PDF untuk draf baru yang belum disunting. Lima audit ulang editor kosong menghasilkan median LCP 134 ms (maksimum 163 ms), CLS 0,0050, dan skor 100 pada semua percobaan. Audit pemulihan draf Classic masih mencatat CLS 0,1497 (main frame 0,0042).
- Penampil PDF dalam editor kini memulai dengan panel miniatur tertutup. Pembesaran, toolbar penampil, serta tautan untuk membuka dokumen di tab baru tetap tersedia. Lima audit pemulihan draf Classic pada ekspor statis dari CI menghasilkan median LCP 127 ms (maksimum 148 ms), median dan maksimum CLS 0,0345, serta skor 100 pada semua percobaan. Data mentah berada di `test-results/k032/`.
- Pada ekspor CI terakhir, PDF siap dalam median/maksimum 576/584 ms pada cache dingin dan 506/510 ms pada cache hangat. Unduhan setelah siap membutuhkan 30/48 ms dan 28/34 ms. Sepuluh PDF unduhan kembali lulus pemeriksaan A4, ekstraksi teks, serta kecocokan byte dengan pratinjau. Latensi tertinggi yang tercatat pada seluruh rangkaian interaksi laboratorium tetap 32 ms.
- Lint, 89 tes unit, build statis dengan pemeriksaan tipe, dan Prettier pada berkas aplikasi dan tes terkait lulus. Tes reset memeriksa petunjuk pengisian dan hilangnya tautan PDF setelah reset. Tes pratinjau memverifikasi pembesaran dan pengaturan panel miniatur. Seluruh 46 tes Chromium lulus setelah perubahan terakhir (49,8 detik, kode 0). K-033 memenuhi prasyarat.

### K-033 · BLOCKED

- `Dockerfile` memakai Node sesuai `.nvmrc` dan instalasi dari lockfile. Tahap runtime NGINX tanpa root menerima hasil ekspor serta peta CSP. `.dockerignore` membatasi konteks build pada sumber dan konfigurasi yang diperlukan.
- `deploy/nginx.conf` menyiapkan rute ekspor statis, halaman 404, endpoint kesehatan, dan header cache. `scripts/write-nginx-csp.mjs` menghasilkan hash skrip inline per halaman dari keluaran build yang akan disajikan.
- Entri `npm run ci` merangkai lint, pemeriksaan tipe, tes unit, dan build statis. Entri ini dapat dipanggil oleh penyedia CI setelah `npm ci`. Repositori lokal belum punya remote atau penyedia CI yang dikonfirmasi, sehingga belum ada konfigurasi khusus penyedia.
- Instalasi `npm ci` dan `npm run ci` lulus pada salinan bersih dalam proyek dengan Node 26.13.0 dan npm 11.20.0. Lint, pemeriksaan tipe, 89 tes unit, dan build statis lulus (kode 0). npm mencatat peringatan dukungan ESLint 9.39.5 dan cakupan kebijakan skrip instalasi `fsevents`. Log berada di `test-results/k033/ci.log`.
- Ekspor CI menghasilkan 144 berkas. Peta CSP mencakup 18 HTML dengan 135 skrip inline yang cocok dengan hash. Pemeriksaan berkas ekspor tidak menemukan nama berkas konfigurasi sensitif atau pola kunci privat dan token yang diperiksa.
- NGINX 1.31.10 dikompilasi dan diuji di macOS lewat soket Unix di dalam proyek. Salinan konfigurasi produksi memakai soket dan jalur lokal ke hasil ekspor CI dan peta CSP. `nginx -t` lulus. Empat belas rute mengembalikan HTML dan CSP yang sesuai. `/healthz` memberi 200, rute tak dikenal memberi 404, pengalihan ke URL kanonis memberi 308 dengan kueri utuh, dan header cache aset statis sesuai untuk respons 200 dan 206.
- Chromium menerima respons HTTP NGINX melalui soket via Playwright. CSP aktif tanpa pelanggaran pada alur yang diuji, draf sintetis pulih setelah muat ulang, dan byte PDF unduhan cocok dengan pratinjau. Bukti berada di `test-results/k033/nginx-native/result.jsonl`.
- Skrip `node scripts/verify-container-http.mjs <origin-uji>` memeriksa respons HTTP yang akan disajikan container di VM. Pemeriksaannya mencakup kesehatan server, rute utama, 404, pengalihan, `noindex` editor, kecocokan hash CSP dengan skrip inline, serta cache aset untuk respons 200 dan 206. Skrip lulus terhadap NGINX di Mac melalui soket Unix dan mendeteksi konfigurasi uji yang tidak mengirim header CSP. Sintaks, ESLint, dan Prettier untuk skrip lulus.
- Tahap build diulang di macOS dengan kumpulan berkas aplikasi dari instruksi `COPY` tahap build Dockerfile dan `package-lock.json` asli. Instalasi bersih, build statis, dan pembuatan peta CSP lulus. Dengan origin sintetis `https://karirku.example`, 13 halaman publik memiliki canonical dan Open Graph yang sesuai dengan sitemap, serta editor tetap `noindex`. Ekspor berisi 144 berkas, termasuk 18 HTML dengan hash CSP yang sesuai untuk 148 skrip inline. Pemeriksaan pola kredensial yang sama tidak menemukan temuan.
- Hasil build tersebut lulus uji HTTP NGINX melalui soket Unix dan uji Chromium. Sebanyak 14 rute menyajikan CSP yang benar, draf sintetis pulih setelah muat ulang, dan byte unduhan PDF cocok dengan pratinjau tanpa pelanggaran CSP pada alur yang diuji. Log build, HTTP, dan pemeriksaan ekspor berada di `test-results/k033/builder-inputs.vYUb0t/`. Tahap ini dijalankan langsung dengan Node di Mac. Lingkungan Linux dan runtime container masih menunggu VM.
- Pemilik menetapkan verifikasi Docker dilakukan nanti di VM server. Build image, pemeriksaan isi image, uji runtime, dan pemeriksaan header dari container menunggu kesiapan serta izin akses uji di VM. Registry Docker Hub telah mengembalikan manifest kedua tag dasar untuk `linux/amd64` dan `linux/arm64`. CI eksternal menunggu remote dan penyedia yang dikonfirmasi. K-034 memerlukan prasyarat dan izin rilis terpisah.
- Persiapan Ubuntu VM memakai satu layanan Compose `karirku-web`. Port host `127.0.0.1:3001` mengarah ke NGINX non-root di port container 3000. Restart memakai `unless-stopped`, dengan batas runtime 1 vCPU, 256 MiB, dan rotasi log. Build multi-stage tetap memakai ekspor Next.js statis dan peta CSP HTML yang sudah disetujui. Runtime berisi NGINX dan artefak statis.
- Docker Compose v5.8.1 lulus `config --quiet`. Keluaran `config --format json` mengonfirmasi pemetaan loopback, restart, batas resource, tag image, dan argumen build. Instalasi bersih `npm ci --offline --no-audit --no-fund` dari cache lokal dan build produksi dari berkas tahap build Dockerfile lulus di macOS. Pemeriksaan tipe dari build, lint, 89 tes unit, Prettier untuk berkas terkait, dan `git diff --check` lulus.
- Build menghasilkan 144 berkas ekspor. Hash 148 skrip inline cocok dengan CSP untuk 18 berkas HTML. Pemeriksaan pola kredensial pada ekspor tidak menemukan temuan. Canonical dan sitemap memakai origin sintetis. NGINX lokal melalui soket Unix lulus uji sintaks dan `scripts/verify-container-http.mjs`, termasuk health check, rute, CSP, noindex editor, dan cache aset.
- Workspace tidak memiliki daemon Docker. Build image, pemeriksaan isi image, dan uji runtime Compose di Linux belum diverifikasi dari workspace. Pemilik dapat melakukan verifikasi tanpa memberikan akses VM.
- Remote GitHub yang aktif menjadi dasar konfigurasi `.github/workflows/ci.yml`. Workflow menjalankan instalasi bersih, `npm run ci`, build image, lalu memverifikasi UID non-root dan respons HTTP dari container Ubuntu. YAML valid dan rangkaian `npm run ci` lulus lokal tanpa akses VM. Workflow belum dijalankan di GitHub.

### K-034 · IN_PROGRESS

- Pemilik melaporkan sudah melakukan deployment ke `https://karirku.goesadie.my.id`. `node scripts/verify-container-http.mjs https://karirku.goesadie.my.id` lulus (kode 0) untuk HTTPS, health check, rute publik dan editor, CSP, noindex editor, respons 404, pengalihan dan cache aset.
- Pemeriksaan terpisah mendapat HTTP 200 untuk beranda, galeri, `robots.txt` dan `sitemap.xml`. Beranda dan galeri masih `noindex` tanpa canonical. Sitemap kosong dan `robots.txt` belum merujuk ke sitemap. Hasil ini sesuai dengan perilaku build tanpa `KARIRKU_SITE_ORIGIN` yang terisi. Periksa argumen origin saat build rilis berikutnya dan verifikasi ulang hasil publik.
- Setelah pemilik melaporkan pembaruan, beranda dan galeri memakai canonical di domain produksi dan dapat diindeks. Editor tetap `noindex, nofollow`. `robots.txt` merujuk ke sitemap yang memuat 13 URL produksi. `/healthz` mengembalikan HTTP 200, dan pengujian ulang `node scripts/verify-container-http.mjs https://karirku.goesadie.my.id` lulus (kode 0).
- Bagian rollback di README mencatat cara menyimpan tag image sehat, mengganti container dengan image tersebut, mencocokkan ID image dan memeriksa kesehatan lokal serta publik. Docker Compose v5.8.1 mengonfirmasi pemilihan tag uji melalui `config --images`. Pemeriksaan sintaks kedua blok shell, Prettier README dan `git diff --check` lulus. Pemeriksaan HTTP publik juga kembali lulus sebelum uji rollback.
- Konfigurasi VM, build image di VM, dan rollback belum diverifikasi. Pemilik menunda rollback dan mengizinkan verifikasi K-035 berjalan.

### K-035 · IN_PROGRESS

- Pengujian Chromium terhadap situs produksi memakai draf sintetis tanpa login. Hasilnya 16 dari 18 skenario lulus. Unduhan dan PDFKit lulus untuk PDF multihalaman A4 keenam template, dengan teks yang dapat diseleksi. Tes juga mencakup kecocokan byte PDF dengan pratinjau, pergantian template tanpa kehilangan draf, penyimpanan dan reset, galeri, serta editor pada emulasi mobile. Artefak berada di `test-results/k035.W5ilEN/`.
- Dua skenario gagal hanya pada asersi tanpa percobaan permintaan eksternal. Fitur foto dan alur simpan, unduh serta reset mencapai asersi akhir. Chromium mencatat percobaan memuat skrip `static.cloudflareinsights.com`. Pemeriksaan terpisah mencatat `requestfailed` dengan alasan `csp` serta pelanggaran `script-src-elem`. Pertahankan CSP, nonaktifkan penyisipan beacon Cloudflare untuk editor, lalu ulangi dua tes.
- `node scripts/verify-container-http.mjs https://karirku.goesadie.my.id` lulus. Tiga pemeriksaan singkat `/healthz` mendapat HTTP 200 dengan isi `ok`. Pemantauan berkala dan riwayat uptime belum terverifikasi. Beranda, galeri, editor dan lima halaman informasi tidak menampilkan tautan umpan balik saat diperiksa. Kanal publik menunggu konfirmasi pemilik.
- Tinjauan syarat rilis memakai bukti K-029 untuk responsivitas, K-039 sampai K-041 untuk konfigurasi desain dan matriks PDF, dan uji publik K-034/K-035 untuk HTTPS serta halaman privasi. K-035 tetap terbuka sampai celah operasional dan pemeriksaan privasi produksi selesai. Rollback tetap tercatat di K-034.
- Sebanyak 28 skenario Chromium yang tersisa dijalankan pada produksi. Formulir, validasi, konflik dan pemulihan draf, pratinjau, pengurutan bagian, navigasi keyboard serta halaman informasi lulus. Hasil awal 27 lulus dan satu timeout 5 detik saat menunggu PDF dengan Noto Serif. Tes empat font yang sama lulus saat diulang sendiri tanpa perubahan kode atau batas waktu. Dari 46 skenario unik, 44 lulus setelah satu pengulangan dan dua tes privasi tetap gagal karena Cloudflare Insights. Artefak lanjutan berada di `test-results/k035-lanjutan.UIyxNo/`.
- Perbaikan lokal memakai `Cache-Control: public, no-cache, no-transform` pada HTML NGINX dan mempertahankan CSP beserta cache immutable aset Next.js. Skrip verifikasi HTTP memeriksa direktif cache, hash CSP, dan ketiadaan skrip Cloudflare Insights pada HTML. Uji sintaks NGINX dan skrip HTTP lulus terhadap build statis melalui soket Unix.
- Footer menyediakan tautan ke GitHub Issues repo KarirKu yang telah dikonfirmasi publik dan mengaktifkan Issues. Workflow Uptime disiapkan untuk memeriksa `/healthz` setiap 30 menit dan menyimpan hasil di GitHub Actions. YAML dan perintah cek publik lulus. Penjadwalan di GitHub dan tampilan tautan pada produksi masih menunggu rilis.
- Enam tes Chromium yang sudah tersedia lulus (47,1 detik, kode 0) terhadap NGINX lokal via soket Unix. Cakupan meliputi privasi, foto, empat font, tautan umpan balik dan PDF A4 multihalaman Horizon/Studio. Pemeriksaan penyematan font tetap sama dengan batas tunggu 15 detik untuk mengakomodasi respons aset font yang lambat. Artefak berada di `test-results/k035-lokal/`.

### Daftar penutupan rilis

Pemilik meminta agar pemeriksaan yang masih bisa dijalankan diteruskan dan pekerjaan berikut ditangani bersama di akhir.

- [ ] K-033 — Catat hasil workflow CI GitHub, termasuk build image dan runtime Docker di Linux.
- [ ] K-034 — Verifikasi rollback dan pemulihan ke image rilis sesuai prosedur README.
- [ ] K-035 — Setelah rilis, verifikasi header `no-transform` dan ulangi tes privasi produksi serta tes empat font.
- [ ] K-035 — Konfirmasi workflow Uptime berjalan berkala, tautan umpan balik tampil, dan kesebelas template tersedia di produksi.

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
