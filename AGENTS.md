# AGENTS.md — KarirKu

## 1. Konteks dan otoritas
KarirKu adalah CV builder publik, gratis, dan mengutamakan privasi. MVP berjalan di browser tanpa akun wajib, backend, database, AI, pembayaran atau berbagi CV publik. Ekspor PDF gratis, tanpa watermark, dengan teks yang dapat diseleksi. Jangan menjanjikan kelulusan ATS.

| Sumber | Tanggung jawab |
|---|---|
| `docs/PRD.md` | Scope dan kebutuhan produk yang disetujui |
| `docs/WBS.md` | Hierarki hasil pekerjaan dan cakupan kebutuhan |
| `docs/TASKS.md` | Tugas, dependensi, status dan bukti verifikasi |
| `docs/TECHNICAL.md` | Arsitektur dan batasan teknis |
| `docs/DESIGN.md` | Spesifikasi visual dan interaksi yang disetujui |
| `README.md` | Cara setup dan penggunaan aktual setelah repositori tersedia |

Instruksi eksplisit terbaru pemilik project lebih diutamakan daripada dokumen project. PRD mengatur scope produk; TECHNICAL mengatur implementasi; DESIGN mengatur keputusan visual. WBS dan TASKS harus mengacu pada sumber tersebut. Jika terjadi konflik, jangan memilih atau mengubah scope diam-diam: catat konflik dan minta keputusan pemilik. Kode aktual merupakan bukti perilaku saat ini, bukan kebutuhan yang disetujui.

## 2. Alur kerja setiap sesi
1. Baca file ini dan bagian tugas aktif di `docs/TASKS.md`.
2. Baca tugas terpilih, dependensi, bagian WBS dan PRD/TECHNICAL yang dirujuk. Baca DESIGN hanya untuk pekerjaan visual. Jangan memuat semua dokumen secara default.
3. Periksa file repositori, manifest paket, lockfile, script dan perubahan yang sudah ada. Jangan mengasumsikan keberadaan file, perintah, API atau dependensi.
4. Periksa kriteria penerimaan dan prasyarat. Jika sumber wajib belum tersedia atau keputusan belum jelas, tandai tugas terkait BLOCKED; lanjutkan hanya pekerjaan independen yang disetujui.
5. Sampaikan rencana implementasi singkat, lalu kerjakan solusi lengkap paling sederhana dalam scope tugas. Jangan memulai tugas lain tanpa izin eksplisit atau kelompok tugas yang disetujui.
6. Jalankan pemeriksaan relevan menggunakan script aktual repositori; periksa hasilnya. Perbarui TASKS dengan bukti, keterbatasan, status dan tugas berikutnya yang memenuhi syarat.

## 3. Aturan teknis wajib
- Jangan mengarang kebutuhan, data pengguna, hasil tes, endpoint, skema atau API library. Verifikasi API berdasarkan versi terpasang atau dokumentasi resmi.
- Jangan menambah dependensi, mengubah arsitektur, memperluas scope atau memasukkan layanan eksternal tanpa alasan dan persetujuan pemilik. Pilihan dependensi di TECHNICAL masih usulan sampai disetujui.
- Gunakan kembali komponen yang ada; hindari refactoring yang tidak relevan dan abstraksi spekulatif. Pertahankan perubahan pengguna; jangan reset, force-push atau menghapus file yang tidak terkait.
- Simpan isi CV secara lokal. Jangan memasukkannya ke log, analytics, URL, telemetri, permintaan font eksternal yang memuat data pengguna atau layanan pihak ketiga. Gunakan data uji sintetis saja.
- Jangan merilis implementasi tiruan sebagai fitur yang berfungsi. Jangan mengarang pengalaman kerja atau pencapaian pengguna.
- Ikuti DESIGN.md: token website terpisah dari konfigurasi dokumen CV. Gunakan satu skema CV dan registri enam template; jangan mengklaim template Modern/Creative lolos ATS. Gunakan bahasa Indonesia untuk dokumentasi, komunikasi dan UI; identifier kode tetap bahasa Inggris.
- Jangan menyembunyikan kegagalan, menonaktifkan pemeriksaan agar lulus, atau mengklaim berhasil hanya dari inspeksi kode.
- Jangan melakukan deployment publik, mengubah DNS, membuka port atau memakai kredensial produksi tanpa izin eksplisit pemilik.

## 4. Pengendalian perubahan
Perubahan AGENTS, PRD, WBS serta keputusan TECHNICAL atau DESIGN memerlukan persetujuan pemilik. TASKS boleh diperbarui untuk progres aktual, hambatan dan bukti; scope baru perlu persetujuan. README boleh mencerminkan setup yang sudah diverifikasi. Jangan mengubah kebutuhan agar implementasi yang gagal terlihat lulus.

## 5. Syarat penyelesaian
Tugas hanya berstatus DONE jika kriteria penerimaan terpenuhi, pemeriksaan otomatis yang relevan benar-benar lulus dan bukti tercatat. Gunakan BLOCKED jika prasyarat belum tersedia; gunakan IN_PROGRESS jika implementasi ada tetapi verifikasi belum selesai. Laporkan tes yang belum dijalankan secara eksplisit. Laporan akhir memuat ID tugas, perubahan, pemeriksaan/hasil, keterbatasan dan tugas berikutnya yang memenuhi syarat. Ringkas bukti dan jangan sertakan nilai sensitif.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
