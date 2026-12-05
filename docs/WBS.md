# KarirKu — Struktur Rincian Pekerjaan (WBS)

Acuan: PRD v1.3. Scope: MVP saja. WBS menentukan hasil pekerjaan, bukan urutan pelaksanaan atau status tugas. ID kebutuhan mengacu pada PRD bagian 7; nomor bagian mencakup kebutuhan lintas fitur. TASKS.md adalah catatan pelaksanaan. Perubahan acuan memerlukan persetujuan pemilik.

| WBS | Hasil pekerjaan | Rujukan PRD |
|---|---|---|
| 1.0 | Fondasi project | 13, 14 |
| 1.1 | Project dan perangkat pengembangan yang dapat direproduksi | 13 |
| 1.2 | Arsitektur dan kelayakan renderer terverifikasi | 12, 13, 15 |
| 1.3 | Sistem desain yang disetujui dan fondasi UI yang dapat digunakan ulang | 11, F-014 |
| 2.0 | Website publik | 8.1, 8.2, 10 |
| 2.1 | Halaman utama dan alur awal pengguna | F-001 |
| 2.2 | Galeri template dan halaman detail | F-002 |
| 2.3 | Tentang, FAQ, panduan, privasi dan ketentuan | 10, 12 |
| 3.0 | Fondasi data CV | 14 |
| 3.1 | Model data tervalidasi dan independen dari template | F-004–F-010, 14 |
| 3.2 | State CV dan aksi pengelolaan | F-003 |
| 3.3 | Penyimpanan lokal, pemulihan dan penghapusan | F-013 |
| 4.0 | Editor CV | 8.3–8.10 |
| 4.1 | Kerangka editor dan navigasi responsif | F-003, F-014 |
| 4.2 | Informasi pribadi dan ringkasan | F-004 |
| 4.3 | Pendidikan | F-005 |
| 4.4 | Pengalaman kerja dan magang | F-006 |
| 4.5 | Pengalaman organisasi | F-007 |
| 4.6 | Keterampilan | F-008 |
| 4.7 | Sertifikasi | F-009 |
| 4.8 | Project dan portofolio | F-010 |
| 4.9 | Validasi editor, pengaturan bagian dan reset | F-003, 8.3 |
| 5.0 | Mesin template dan pratinjau | 8.2, 8.12, 15 |
| 5.1 | Renderer bersama dan registri template | F-002, F-011 |
| 5.2 | Classic (ATS) | F-002 |
| 5.3 | Nordic (Modern) | F-002 |
| 5.4 | Graduate (ATS) | F-002 |
| 5.5 | Pratinjau langsung, zoom dan pergantian template | F-011 |
| 5.6 | Executive (Modern) | F-002 |
| 5.7 | Horizon (Modern, dua kolom) | F-002 |
| 5.8 | Studio (Creative) | F-002 |
| 5.9 | Kustomisasi dokumen dan kemampuan template | F-015–017,F-019–021 |
| 5.10 | Metro, Pop, Collage, Gallery, dan pembaruan Studio | F-002,F-011,F-012,F-020 |
| 5.11 | Harbor, template Modern dengan panel samping berwarna dan foto opsional | F-002,F-011,F-012,F-020 |
| 6.0 | Ekspor PDF | F-012, 8.13, 15 |
| 6.1 | Pembuatan dan pengunduhan PDF di browser | F-012 |
| 6.2 | Pembagian halaman A4 dan penanganan konten berlebih | 8.13 |
| 6.3 | Ekstraksi teks PDF, urutan baca dan kesesuaian hasil | 8.13, 15 |
| 7.0 | Penjaminan kualitas | 11, 12, 22 |
| 7.1 | Verifikasi unit dan integrasi | 12, 22 |
| 7.2 | Alur pengguna menyeluruh (end-to-end) | 9, 22 |
| 7.3 | Responsivitas, aksesibilitas dan kompatibilitas | F-014, 11, 12 |
| 7.4 | Verifikasi keamanan dan privasi | 12 |
| 8.0 | Kemudahan ditemukan dan performa | 12, 16 |
| 8.1 | Metadata SEO, sitemap dan kontrol pengindeksan | 16 |
| 8.2 | Pengukuran dan optimasi performa | 12 |
| 9.0 | Rilis publik | 17, 18, 22 |
| 9.1 | Container yang dapat direproduksi dan CI | 13–14 |
| 9.2 | Deployment, HTTPS dan rollback | 13–14, 22 |
| 9.3 | Monitoring, umpan balik dan verifikasi rilis | 18, 22 |

## Scope yang ditunda
F-018 (cadangan JSON) tetap ditunda. F-015–017 dan F-019–021 masuk MVP v1.1. Autentikasi, sinkronisasi cloud, AI, berbagi CV publik, pembayaran, bagian kustom dan ekosistem karier bukan hasil pekerjaan MVP. Jangan menambah tugas tersebut sebelum diizinkan.

## Aturan cakupan
Setiap tugas MVP wajib merujuk satu atau lebih ID WBS tingkat terbawah dan ID/bagian PRD. Setiap WBS tingkat terbawah harus memiliki minimal satu tugas pelaksanaan. Verifikasi dan syarat rilis tidak boleh dilewati hanya karena kode fitur sudah tersedia.
