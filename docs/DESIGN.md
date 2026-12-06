# KarirKu — Spesifikasi Desain v1.1
Arah dan baseline visual disetujui pada K-000: Editorial Green × Monochrome Minimal (Quiet Professionalism), termasuk ukuran, wordmark dan copy di bawah. Aset logo final belum tersedia. Scope produk mengikuti PRD, bukan tambahan fitur dari mockup.

## D1. Identitas dan token website
Wordmark `karirku.` lowercase; karakter tenang, profesional, ramah. Light-first, dark mode ditunda. Sekitar 80% netral, 15% hijau dan 5% aksen sebagai pedoman visual, bukan ukuran matematis wajib.
| Token | HEX / fungsi |
|---|---|
| primary | #174D37, CTA dan fokus |
| primary-hover | #103B2A |
| ink | #171A18, teks utama |
| canvas | #F8F9F6 |
| surface | #FFFFFF |
| selected | #E6EFE8 |
| muted | #626963, teks sekunder |
| border | #DFE3DE, divider dekoratif |
| input-border | #828A83, batas kontrol |
| soft-ink | #292E2A |
| error | #B91C1C |
| error-bg | #FCE8E6 |
| preview-canvas | #ECEFEB |
Gunakan token semantik CSS; jangan hardcode acak. Border kontrol dan indikator fokus harus dapat dibedakan; uji kontras teks normal 4.5:1, teks besar 3:1, komponen/fokus 3:1 terhadap sekitarnya. Jangan mengandalkan warna saja.

## D2. Tipografi, spacing, komponen
Geist heading, Inter body, Geist Mono opsional untuk data teknis; font lokal. Display 64/600, H1 48/600, H2 36/600, H3 24/600, body besar 18/400, body 16/400, small 14/400, caption 12/500; line-height heading 1.1–1.25, body 1.5. Mobile display 36–40. Spacing dasar 4; skala 4,8,12,16,24,32,48,64 px. Container 1280 px maksimum, padding mobile 16 dan desktop 32. Radius tombol 6–8, card 8–12; border 1 px, shadow tipis hanya dokumen/dropdown. Lucide icons 16/20/24; label aksesibel untuk icon-only.
Tombol utama hijau teks putih, sekunder border, tersier teks, destruktif merah. Tinggi input 44 px, tombol 40–48 px, target sentuh minimal 44×44. Label di luar input, helper/error dekat field, placeholder bukan pengganti label. Focus ring terlihat, disabled tidak menyesatkan, loading mencegah klik duplikat. Card seperlunya; whitespace/divider lebih diutamakan.

## D3. Halaman publik
Navbar wordmark kiri, Template/Cara kerja/Panduan di tengah, CTA kanan; mobile menu aksesibel. Hero terpusat, headline “Langkah besar dimulai dari satu CV.”, deskripsi gratis/tanpa watermark/tanpa akun, CTA “Mulai buat CV”, sekunder “Lihat template”. Showcase editor aktual dengan data sintetis. Urutan: hero, showcase, tiga manfaat, galeri, tiga langkah, privasi, FAQ, CTA akhir, footer. Galeri filter kategori ATS/Modern/Creative, preview A4 aktual, label kemampuan dan tombol gunakan. Detail template menjelaskan karakter dan keterbatasan ATS. Tentang/panduan/FAQ/privasi/ketentuan memakai typography editorial yang konsisten. Jangan tampilkan klaim pengguna, testimoni, logo mitra fiktif.

## D4. Workspace
Desktop topbar 64 px (judul CV, status simpan aktual, preview, Unduh PDF), rail 72 px (Konten, Template, Tampilan, Bantuan), panel editor 360–440 px, canvas sisa ruang. Form dibagi per bagian, accordion dan item ringkas dengan edit/hapus/tambah; pengurutan drag serta tombol naik/turun yang aksesibel. Preview kertas putih mengikuti ukuran yang dipilih di canvas abu kehijauan; zoom, fit-to-width, halaman saat ini/jumlah halaman; scroll independen tanpa memotong kertas. Preview dan ekspor memakai renderer sama. Mode mobile edit/preview bergantian; tetap mempertahankan fokus/data ketika berpindah. Panel Tampilan berisi opsi yang tersedia pada template saat ini.
Breakpoint: ≥1280 tiga area; 1024–1279 panel ringkas dan preview fleksibel; 768–1023 mode bergantian; 360–767 single column; 320–359 compact. Tidak ada overflow horizontal halaman; zoom dokumen boleh scroll di dalam canvas. Download tetap mudah dijangkau tanpa menutupi form atau keyboard.

## D5. Template CV (terpisah dari brand website)
| ID stabil | Nama / kategori | Layout dan warna | Foto |
|---|---|---|---|
| ats-classic | Classic / ATS | single-column, hitam putih, nama tengah, divider, pengalaman dahulu | Tidak |
| fresh-graduate | Graduate / ATS | single-column, hitam putih, pendidikan dan organisasi dahulu | Tidak |
| minimal-professional | Nordic / Modern | single-column, nama kiri, aksen heading, banyak whitespace | Tidak |
| executive | Executive / Modern | single-column, header berwarna, hierarki formal | Tidak |
| horizon | Horizon / Modern | dua kolom, sidebar lembut sekitar 32%, kontak/skill di sidebar | Opsional |
| metro | Metro / Modern | satu kolom dengan blok identitas lembut dan garis tegas | Tidak |
| harbor | Harbor / Modern | panel biru gelap untuk foto, kontak, pendidikan, keterampilan; nama besar dan pengalaman bergaris di kolom utama | Opsional |
| studio | Studio / Creative | editorial asimetris, terakota dengan blok warna hangat dan foto berbingkai | Opsional |
| pop | Pop / Creative | header magenta, aksen kuning dan mint, foto bulat | Opsional |
| collage | Collage / Creative | blok lavender asimetris, aksen mint dan persik, bingkai foto | Opsional |
| gallery | Gallery / Creative | panel biru dan persik, foto besar di kiri, proyek didahulukan | Opsional |
Semua bagian data didukung; bagian kosong tidak tampil. Urutan default berdasarkan template, preferensi pengguna dipertahankan jika kompatibel. Pada dua kolom, pengurutan berlaku dalam wilayah yang didukung; jelaskan batasnya. Halaman lanjutan tidak mengulang foto besar atau header dekoratif jika mengurangi ruang; lanjutkan isi secara wajar, tanpa pemotongan. ATS hanya Classic/Graduate, jangan menjamin lolos.

Pada Harbor, bagian informasi pribadi mengatur kontak dan foto di panel kiri serta nama dan posisi di bagian atas kolom utama. Foto berbingkai sudut tumpul. Aksen default biru gelap `#15334C` dengan garis hijau kebiruan `#27988D`; warna teks panel menyesuaikan kontras terhadap aksen yang dipilih.

Pada Studio, judul bagian lebih besar dengan garis pemisah tipis. Nama entri ditonjolkan, dengan instansi atau peran terkait dan periode pada baris terpisah. Informasi pendukung memakai warna netral yang lebih lembut. Nama bulan pada tanggal yang memiliki ketelitian bulan ditampilkan dalam bahasa Indonesia. Blok **Tautan profil** berada di bawah kontak dengan label LinkedIn, GitHub, atau Portofolio sesuai isian. Tautan proyek, repositori, dan kredensial memakai label singkat yang dapat diklik dalam baris tersendiri pada entri terkait.

Pada Studio, dropdown **Versi pratinjau** berada di toolbar **Pratinjau CV** sejajar dengan dropdown pembesaran. **Softcopy** menjadi bawaan dan memakai label tautan singkat. **Hardcopy** menampilkan setiap tautan sebagai QR hitam putih dengan label yang dapat diklik di bawahnya. Alamat yang melebihi kapasitas QR tetap tampil sebagai teks. Tombol **Unduh PDF** membuka menu ringkas dengan dua pilihan yang sama. Mengunduh salah satu versi mempertahankan pilihan di panel pratinjau.

## D6. Kustomisasi dokumen
| Preset | Aksen | Latar lembut |
|---|---|---|
| Monochrome | #18181B | #F4F4F5 |
| Forest Green | #174D37 | #E6EFE8 |
| Navy Blue | #23395B | #E7EDF5 |
| Royal Indigo | #4F46A5 | #EEECFA |
| Terracotta | #A45138 | #F6E8E1 |
| Burgundy | #783345 | #F5E7EB |
| Sage Green | #536B52 | #E6EDE3 |
| Mustard | #9B7025 | #F7EED9 |
| Slate Blue | #486581 | #E5EDF4 |
Default Nordic forest, Executive navy, Horizon sage, Metro teal, Studio terakota, Pop magenta, Collage ungu, dan Gallery biru. Aksen sekunder Kreatif mengikuti palet template. HEX enam digit dengan color picker, validasi kontras; warna aksen tidak otomatis menjadi warna seluruh teks. Untuk warna custom gunakan latar putih/netral atau turunan terang yang teruji. Classic/Graduate monokrom tetap, tanpa pilihan warna. Font usulan Inter, Noto Sans, Noto Serif, Liberation Sans; verifikasi lisensi dan embedding sebelum mengunci. Ukuran body 10/11/12 pt, line spacing 1.15/1.35/1.5, margin 12/16/20 mm. Default tengah. Ukuran kertas A4 (210 × 297 mm) menjadi bawaan, dengan pilihan F4 (210 × 330 mm) dan Letter (215,9 × 279,4 mm). Ukuran heading relatif konsisten, jangan mengecilkan teks otomatis agar muat satu halaman. Foto lokal dapat disembunyikan/dihapus, area kosong runtuh jika tanpa foto. Tidak menggunakan grafik skill atau ikon sebagai pengganti informasi kontak. Jangan tampilkan fitur yang belum bekerja.

Gunakan Mustard sebagai aksen visual dan pilih teks gelap yang mencapai kontras minimal 4,5:1 pada latar yang dipakai.

## D7. State, copy dan aksesibilitas
Dropdown pemilihan memakai elemen select bawaan browser dengan tinggi kontrol, batas, fokus, dan panah yang seragam. Menu navigasi seluler dan menu unduhan berbagi gaya panel dan baris pilihan.

Empty state menjelaskan tindakan berikutnya, mis. “Belum ada pengalaman” + “Tambah pengalaman”. Status simpan: menyimpan, tersimpan di perangkat, gagal menyimpan; jangan klaim berhasil sebelum operasi sukses. Preview mempertahankan hasil sebelumnya saat loading, tampilkan error dan coba lagi. Download: persiapan, berhasil membuat PDF, gagal; jangan klaim file tersimpan jika browser hanya memulai unduhan. Reset dialog konfirmasi eksplisit, fokus kembali ke pemicu, aksi destruktif jelas. Privasi: isi CV disimpan di browser, dapat hilang bila storage dihapus; perangkat bersama perlu perhatian. Bahasa Indonesia natural dan konsisten, data CV boleh bahasa pengguna.
Motion hover/focus 150 ms, accordion/modal/selection 200 ms, transisi halaman maksimal 250 ms jika perlu; hormati prefers-reduced-motion. Tidak ada parallax, splash panjang, gradient berlebihan, glassmorphism, emoji ikon, shadow tebal, rounded card berlebihan. Keyboard, focus order, label, pesan error, aria-live untuk status yang relevan; dialog trap fokus dan Escape. Uji 320, 360, 768, 1024, 1280, 1440 px, zoom browser dan keyboard. Kontras seluruh state termasuk preset dokumen.

## D8. Kriteria verifikasi visual
Periksa landing, galeri/detail, editor desktop/mobile, state kosong/loading/error, modal reset, penggantian template, konfigurasi dan download. Tidak ada placeholder produksi, overflow tak disengaja, teks terpotong, atau kontrol inert. Tinjau hasil PDF aktual untuk sebelas template dengan konten pendek/panjang dan foto/tanpa foto pada template pendukung. Referensi gaya Linear/Notion bersifat inspirasi, bukan salinan. Perubahan token, layout utama atau kemampuan template memerlukan persetujuan pemilik. Catat hasil nyata di TASKS.md.
