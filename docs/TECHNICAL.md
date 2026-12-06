# KarirKu — Spesifikasi Teknis

Status: fondasi stack disetujui pada K-000. Inisialisasi memerlukan izin memulai K-001. Sumber produk: PRD v1.1 dan DESIGN.md.

## T1. Scope dan arsitektur
MVP bersifat local-first: website publik dan editor menggunakan Next.js; browser menangani data CV, penyimpanan, pratinjau dan pembuatan PDF. Tidak ada API aplikasi, autentikasi, database, AI atau pemrosesan CV di server. Halaman pemasaran publik dapat dirender statis; modul khusus browser tidak boleh dijalankan saat rendering server. Utamakan static export jika semua rute dan dependensi mendukungnya; jika tidak, gunakan runtime Next.js standalone tanpa pemrosesan CV. Verifikasi pada tugas fondasi.

```mermaid
flowchart LR
  U[Browser] --> E[Editor]
  E --> S[State CV dan validasi]
  S --> L[Adaptor penyimpanan lokal]
  S --> R[Renderer dokumen PDF bersama]
  R --> P[Pratinjau]
  R --> D[Unduhan PDF]
  H[Hosting web publik] --> U
```

## T2. Fondasi stack dan kandidat per fitur
| Bagian | Pilihan |
|---|---|
| Framework | Next.js 16 App Router, React 19, TypeScript 6.0.x dalam mode strict |
| UI | Tailwind CSS 4; pilih komponen shadcn/ui sesuai kebutuhan dan baseline DESIGN |
| State | Zustand |
| Form / validasi | React Hook Form, Zod |
| PDF | @react-pdf/renderer, bergantung pada uji kelayakan |
| Penyimpanan | Utamakan IndexedDB; adaptor mengisolasi penyimpanan |
| Pengurutan | dnd-kit (usulan; pengurutan masuk MVP) |
| Pengujian | Vitest, Testing Library, Playwright (usulan) |
| Perangkat pengembangan | Node.js 26 LTS, npm dengan `package-lock.json` yang dilacak Git, ESLint CLI, Prettier |
| Deployment | Docker, Ubuntu VM pada Proxmox, Cloudflare HTTPS/Tunnel jika disetujui |

Tetapkan versi paket yang kompatibel saat inisialisasi dan catat versi Node/npm yang dipakai. Gunakan dokumentasi resmi dan tipe dari library terpasang. Catat versi, perintah dan keputusan kelayakan di TASKS. Hindari duplikasi library state, mesin PDF dan layanan yang tidak diperlukan.

## T3. Usulan struktur kode
```text
src/
  app/                 # rute publik dan kerangka builder
  components/          # UI bersama, setelah desain disetujui
  features/cv/
    model/             # skema, tipe, default, migrasi
    store/             # state dan aksi
    persistence/       # adaptor penyimpanan
    editor/            # form dan pengaturan bagian
    templates/         # registri dan komponen dokumen PDF
    rendering/         # pengaturan proses pratinjau/ekspor
    validation/        # utilitas validasi domain
  lib/                 # utilitas umum
  tests/               # data uji/utilitas bersama jika diperlukan
```
Pisahkan logika fitur dari rute. Tempatkan tes unit dekat kode terkait jika praktis; tes E2E dapat berada di `e2e/`. Jangan membuat folder kosong hanya untuk mencocokkan struktur. Rute usulan: `/`, `/templates`, `/templates/[slug]`, `/builder`, `/about`, `/faq`, `/privacy`, `/terms`, `/guide`. Slug template statis berasal dari registri. Editor harus noindex; jangan mengekspos data CV dalam parameter rute.

## T4. Kontrak data
Kontrak v1 usulan; skema Zod menjadi acuan validasi runtime dan tipe TypeScript diturunkan darinya. Semua item berulang memiliki ID unik dan stabil. Tanggal menggunakan YYYY-MM (atau YYYY jika didukung secara eksplisit); jangan mengarang tanggal yang tidak tersedia. Tanggal pengalaman dan sertifikasi juga menerima YYYY-MM-DD. Formulir magang dan sertifikasi menyediakan pemilih kalender bawaan browser. Kolom opsional kosong tidak dirender. Skema draf menerima input belum lengkap; ekspor memvalidasi data wajib yang bermakna (minimal nama, masih usulan; konfirmasi pemilik). URL dibatasi ke skema http/https yang aman; validasi email/telepon tanpa pembatasan lokal yang berlebihan.

| Objek | Kolom |
|---|---|
| Resume | schemaVersion: 1, id, title, createdAt, updatedAt, personal, experience[], education[], organizations[], skills[], projects[], certifications[], design, photoRef opsional |
| Personal | fullName, professionalTitle, email, phone, location, linkedinUrl, githubUrl, portfolioUrl, summary |
| Experience | id, company, title, employmentType, location, startDate, endDate, current, description, achievements[] |
| Education | id, institution, degree, field, startDate, endDate, current opsional, gpa, description |
| Organization | id, name, position, startDate, endDate, responsibilities, achievements[] |
| Skill | id, name, category (technical/soft/tools/languages) |
| Project | id, name, role, description, technologies[], url, repositoryUrl |
| Certification | id, name, issuer, issueDate, expirationDate, credentialUrl |
| Design | templateId, paperSize per CV (bawaan A4), dan preferensi berdasarkan ID template. Preferensi mencakup sectionOrder[], hiddenSections[], fontFamily, fontSize, accentColor, margins, lineSpacing, photoVisible, pdfVersion (Studio), language |

ID template stabil: `ats-classic` (Classic), `minimal-professional` (Nordic), `fresh-graduate` (Graduate), `executive`, `horizon`, `metro`, `harbor`, `studio`, `pop`, `collage`, dan `gallery`. Registry menyatakan kategori, layout dan kemampuan warna/foto/font; jangan mengganti ID lama. ID tambahan memakai skema draf v1 yang sama. ID bagian stabil lintas template. Bagian kustom ditunda. Foto opsional lokal pada Horizon, Harbor, dan seluruh template Kreatif: simpan blob dalam IndexedDB dengan referensi pada Resume; validasi format JPEG/PNG/WebP, batas masukan 5 MB, normalisasi maksimum 1024 px dan hapus metadata melalui encode ulang. Reset menghapus blob dan URL sementara. NIK, agama, status pernikahan dan alamat rumah lengkap tidak diwajibkan. Gunakan teks biasa, bukan HTML bebas. Pisahkan string masukan pengguna dari tampilan template. Gunakan fungsi migrasi untuk versi skema mendatang; tolak versi masa depan yang tidak didukung tanpa merusak data yang ada.

## T5. State dan penyimpanan
Gunakan satu state CV sebagai acuan utama; state form boleh menampung nilai sementara tetapi disinkronkan melalui aksi eksplisit. ID stabil, perubahan immutable, pergantian template deterministik. Lakukan hidrasi sekali sebelum mengaktifkan autosave; hindari menimpa draf yang ada dengan default. Terapkan debounce penyimpanan (usulan 300–500ms), selesaikan penulisan tertunda jika memungkinkan, tampilkan status menyimpan/tersimpan/error secara akurat. Tangani storage tidak tersedia, kuota, data rusak dan banyak tab (peringatkan atau cegah penimpaan diam-diam). Reset membutuhkan konfirmasi dan menghapus data tersimpan beserta penulisan tertunda. Jangan menjanjikan storage browser permanen. F-018 (cadangan/impor JSON) ditunda sesuai PRD. Saat fitur itu disetujui, validasi skema dan konfirmasi wajib sebelum penggantian data.

## T6. Rendering dan ekspor
Satu definisi dokumen PDF bersama per template, digunakan ulang untuk pratinjau dan ekspor. Utamakan blob PDF yang dibuat di browser dan ditampilkan pada pratinjau; debounce render yang mahal dan abaikan hasil kedaluwarsa. Pertahankan pratinjau sebelumnya saat memperbarui, tampilkan error dan cabut object URL yang tidak digunakan. A4, multihalaman, urutan baca jelas, teks dapat diseleksi, font tertanam/lokal, tautan aman yang dapat diklik, tanpa watermark. Jangan mengambil jalan pintas screenshot-to-PDF. Hilangkan bagian kosong; tangani deskripsi panjang, kata tanpa spasi, Unicode, pemisah halaman dan konten berukuran berlebih. Pertahankan data saat mengganti template. Nama file `cv_Nama Lengkap.pdf` harus disanitasi agar aman untuk sistem file. Uji ekstraksi teks aktual dan urutan baca; tidak ada jaminan kelulusan ATS. Jika renderer gagal pada uji kelayakan browser/paginasi/ekstraksi teks, hentikan dan usulkan alternatif sebelum mengganti mesin.

## T7. Keamanan dan privasi
HTTPS, rendering teks aman, tanpa HTML bebas atau URL tidak aman, tanpa log sensitif atau session replay pada editor. Simpan font/aset secara lokal jika praktis. Jangan mengirim isi CV; jika analytics disetujui kemudian, gunakan nama event anonim saja, tanpa data form atau pengenal turunan CV. Verifikasi permintaan jaringan menggunakan data CV sintetis. Tetapkan CSP yang kompatibel dengan renderer dan worker; jangan melemahkannya tanpa alasan. Validasi JSON impor, batasi ukuran dan tolak skema tidak valid. Pemberitahuan privasi menjelaskan penyimpanan perangkat, risiko perangkat bersama dan penghapusan. Jangan mengklaim privasi mutlak atau kepatuhan hukum tanpa peninjauan.

## T8. Pengujian dan syarat rilis
Usulan script yang dibuat/diverifikasi saat setup: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`. Gunakan script aktual setelah inisialisasi. Unit: skema, aksi, migrasi, nama file, penyimpanan. Integrasi: form, pergantian template, reset, kegagalan. E2E: alur tanpa login, reload, mobile, unduhan PDF dan privasi. Data uji PDF: kosong/minimal, panjang multihalaman, Unicode, URL; ekstraksi teks dan perbandingan visual. Verifikasi K-029 untuk MVP mencakup Chrome/Chromium, Edge, Firefox dan WebKit di desktop, serta emulasi Android di Chromium dan iOS di WebKit. Catat versi browser dan profil emulasi yang diuji. Navigasi keyboard, fokus, label, kontras dan target WCAG 2.2 AA. Target performa sesuai PRD: LCP <=2.5s, INP <=200ms, CLS <=0.1, Lighthouse >=90, PDF standar <=5s; catat perangkat dan metode pengukuran, bedakan pengukuran laboratorium dan lapangan.

## T9. Deployment dan operasional
Build container yang dapat direproduksi menggunakan lockfile; jalankan sebagai non-root jika sesuai. Hosting statis atau runtime standalone sesuai keputusan T1. Tidak ada database publik, rahasia dalam bundle client atau port terbuka yang tidak diperlukan. Ubuntu VM pada Proxmox; path, port, tunnel dan DNS aktual wajib diperiksa/disetujui, jangan ditebak. Domain usulan `cv.goesadie.my.id` belum diverifikasi. Validasi container lokal, health check, HTTPS, rute publik, alur PDF, noindex dan rollback sebelum rilis publik. Simpan image/tag sebelumnya untuk rollback. Pemeriksaan CI sebelum deployment; deployment produksi manual sampai pemilik menyetujui otomatisasi. Pantau uptime tanpa data CV. README mencatat setup, perintah dan variabel env aktual (jika ada); jangan mengarang rahasia atau nilai konfigurasi.

## T10. Keputusan tertunda
- Verifikasi resolusi dependensi, instalasi bersih, dan skrip fondasi pada K-001. Pilih paket pendukung saat diperlukan, sesuai cakupan tugas dan persetujuan pemilik.
- Uji ekspor statis sebagai target awal dan `@react-pdf/renderer` v4 sebagai kandidat pada K-002. Pertimbangkan standalone jika uji membuktikan kebutuhan runtime. Verifikasi lisensi, cakupan karakter, dan embedding berkas font sebelum mengunci pilihan PDF.
- Pemilik menetapkan target versi minimum Chrome/Edge 111+, Firefox 128+, serta Safari/iOS 16.4+. Penerimaan K-029 untuk MVP mengikuti metode pengujian T8. Konfirmasi contoh CV standar dan kondisi pengukuran target PDF sebelum K-032.
- F-015–017 dan F-019–021 masuk MVP; F-018 tetap ditunda.
- Konfirmasi validasi minimum ekspor, ketelitian tanggal dan bahasa dokumen sebelum tugas terdampak. Usulan awal: nama sebagai syarat minimum ekspor, dukungan YYYY-MM dan YYYY tanpa mengisi bulan yang tidak diketahui, label Indonesia dan isi CV sesuai bahasa pengguna.
- Analitik membutuhkan persetujuan tambahan. Verifikasi domain, VM, akses dan CI menjelang tugas rilis.

## T11. Registri dan konfigurasi template
Token UI website tidak boleh dipakai sebagai konfigurasi warna dokumen. Validasi ID template dan opsi desain dengan skema; simpan preferensi per template agar perubahan sementara tidak menghapus preferensi lama. Gunakan enum ukuran/spacing/margin dari DESIGN, HEX enam digit, font lokal tertanam dengan lisensi yang diperiksa. Warna teks pada latar putih minimal 4.5:1; untuk header berwarna pilih hitam/putih yang memenuhi kontras atau tolak kombinasi. Classic/Graduate tetap monokrom; kontrol warna/foto yang tidak didukung disembunyikan dengan penjelasan. Foto tidak wajib dan tidak boleh menggantikan teks kontak. Dua kolom harus memiliki strategi lanjutan halaman yang jelas; jangan menggunakan tinggi tetap yang memotong isi.

Matriks uji: sebelas template × data minimal, normal, panjang, Unicode; setiap preset pada template berwarna; setiap pilihan font, ukuran, spacing, margin dan nilai batas HEX; kombinasi ekstrem representatif termasuk teks panjang dan margin lebar; foto/tanpa foto pada template yang mendukung. Uji pergantian template dan pemulihan storage, ekstraksi teks semua template, urutan baca khusus ATS, kesesuaian preview dan unduhan aktual. Tidak perlu produk Kartesius seluruh konfigurasi; catat cakupan dan kombinasi risiko.
