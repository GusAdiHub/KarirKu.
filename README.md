# KarirKu

KarirKu adalah pembuat CV yang mengutamakan privasi. Draf tersimpan di browser dan PDF dibuat di perangkat. Status verifikasi tercatat di [daftar tugas](docs/TASKS.md).

## Menyiapkan lingkungan lokal

Gunakan Node.js 26.13.0 dan npm 11.20.0, sesuai versi yang tercatat di `.nvmrc` dan `package.json`. Jalankan `npm ci` untuk memasang dependensi sesuai `package-lock.json`. npm memerlukan akses ke registry jika cache lokal belum lengkap.

Jalankan `npm run dev` dan buka `http://127.0.0.1:3000`. Server pengembangan mendengarkan di alamat loopback lokal. Skrip pengembangan dan build menggunakan Webpack bawaan Next.js.

- Buka `/templates` untuk melihat sebelas template dan PDF contoh. Memilih template dari galeri mempertahankan isi draf yang ada.
- Buka `/builder` untuk membuat, mengedit, dan mengunduh CV. Panel **Tampilan** mengatur font dan ukuran dokumen. Horizon, Harbor, dan keempat template Kreatif mendukung foto opsional.

## Pemeriksaan

| Perintah                | Kegunaan                                                  |
| ----------------------- | --------------------------------------------------------- |
| `npm run lint`          | Memeriksa kode dengan ESLint.                             |
| `npm run typecheck`     | Menghasilkan tipe rute Next.js lalu memeriksa TypeScript. |
| `npm test`              | Menjalankan tes unit dengan Vitest.                       |
| `npm run build`         | Membuat build produksi Next.js.                           |
| `npm run test:e2e`      | Menjalankan seluruh tes Chromium melalui Playwright.      |
| `npm run test:chromium` | Memeriksa beranda dan pratinjau PDF Classic di editor.    |
| `npm run format`        | Merapikan format file proyek dengan Prettier.             |

Sebelum menjalankan tes Playwright untuk pertama kali, pasang browser uji dengan `npx playwright install chromium`.

Di Terminal lokal, Playwright memakai server KarirKu yang sudah berjalan di `http://127.0.0.1:3000` atau menjalankannya otomatis jika port kosong. Jika KarirKu berjalan di port lain, sesuaikan dengan `KARIRKU_E2E_PORT=3001 npm run test:chromium`. Di CI, Playwright memulai server uji sendiri di port 3100 secara bawaan. Status pengujian tiap tahap tercatat di daftar tugas.

Saat membuat build publik, isi `KARIRKU_SITE_ORIGIN` dengan origin HTTPS yang
sudah disetujui, tanpa path. Build memakai origin itu untuk canonical, Open
Graph, dan sitemap. Build tanpa origin menandai halaman publik sebagai
`noindex`. Editor selalu menggunakan `noindex, nofollow`.

## Deployment dengan Docker

Docker membuat ekspor statis Next.js dan menyajikannya dengan NGINX non-root.
Compose menjalankan `karirku-web` dengan restart `unless-stopped`, batas
runtime 1 vCPU dan 256 MiB, serta rotasi log. Port 3000 di container dipetakan
ke `127.0.0.1:3001` di Ubuntu.

Untuk menguji secara privat di VM, jalankan perintah berikut sebelum rute
publik Cloudflare Tunnel diarahkan ke layanan ini.

```sh
docker compose config --quiet
docker compose build web
docker compose up -d --wait --no-build web
curl --fail http://127.0.0.1:3001/healthz
```

Jika Node.js tersedia di VM, jalankan `node scripts/verify-container-http.mjs`
untuk memeriksa health check, rute, CSP, dan cache aset.

NGINX mengirim `Cache-Control: no-transform` pada halaman agar proxy
mempertahankan HTML dan hash CSP. Setelah perubahan masuk ke GitHub, CI
menjalankan `npm run ci` dan uji container Linux. Workflow Uptime memeriksa
`/healthz` publik setiap 30 menit dan mencatat hasilnya di tab Actions.

Sebelum build publik, atur `KARIRKU_SITE_ORIGIN` ke origin HTTPS yang
disetujui. `KARIRKU_IMAGE_TAG` dapat diisi dengan tag rilis yang unik agar
image sebelumnya tetap tersedia untuk rollback. Setelah build dan pemeriksaan
lulus, gunakan `http://127.0.0.1:3001` sebagai origin pada Cloudflare Tunnel
yang berjalan di VM.

### Rollback rilis

Sebelum mengganti rilis, simpan image container yang saat ini sehat dengan tag
baru. Jalankan dari direktori Compose yang dipakai untuk deployment.

```sh
backup_tag="backup-$(date -u +%Y%m%dT%H%M%SZ)"
current_image=$(docker container inspect --format '{{.Image}}' karirku-web) &&
  docker image tag "$current_image" "karirku-web:$backup_tag" &&
  printf '%s\n' "$backup_tag"
```

Untuk rollback, isi `rollback_tag` dengan tag image sehat yang ingin
dipulihkan. Compose memakai image yang sudah tersimpan di VM. Pergantian
container dapat menyebabkan jeda singkat.

```sh
rollback_tag="ganti-dengan-tag-backup"
rollback_image=$(docker image inspect --format '{{.Id}}' "karirku-web:$rollback_tag") &&
  KARIRKU_IMAGE_TAG="$rollback_tag" docker compose up -d --wait --wait-timeout 120 --no-build --pull never web &&
  test "$(docker container inspect --format '{{.Image}}' karirku-web)" = "$rollback_image" &&
  curl --fail http://127.0.0.1:3001/healthz &&
  curl --fail https://karirku.goesadie.my.id/healthz
```

Untuk menguji rollback setelah rilis baru, simpan juga tag rilis baru agar
bisa dijalankan kembali dengan perintah yang sama. Setelah setiap pergantian,
periksa beranda dan editor pada domain publik. Jika Node.js tersedia, jalankan
`node scripts/verify-container-http.mjs https://karirku.goesadie.my.id`.

## Prototipe PDF K-002

Setelah server pengembangan berjalan, buka `http://127.0.0.1:3000/prototipe-pdf`. Gunakan data sintetis panjang untuk mencoba PDF multihalaman atau data minimal untuk memeriksa penggantian pratinjau. Tombol **Unduh PDF** memakai blob yang sama dengan pratinjau. Geist Regular hanya digunakan sebagai font uji. Lisensinya tersedia di [Geist-OFL.txt](public/prototipe-pdf/Geist-OFL.txt).

- Build statis prototipe: `KARIRKU_STATIC_EXPORT=1 npm run build`. Berkas HTML, JavaScript dan font lokal dihasilkan di `out/`.
- Tes unduhan dan pratinjau: `npm run test:e2e -- e2e/pdf-prototype.spec.ts`. Tes menghasilkan `prototipe-multihalaman.pdf` di dalam `test-results/`.
- Pemeriksaan isi PDF di macOS: `swift scripts/verify-pdf-prototype.swift <path-ke-pdf>`.

## Fondasi tampilan K-003

Buka `http://127.0.0.1:3000/sistem-desain` untuk melihat token, tipografi, dan contoh interaksi komponen. Contoh formulir beroperasi di halaman dan tidak menyimpan data. Jalankan `npm run test:e2e -- e2e/design-system.spec.ts` untuk memeriksa responsivitas, font lokal, kontras, dan navigasi keyboard.
