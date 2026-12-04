import Link from "next/link";
import { publicMetadata } from "../../../lib/public-metadata";

export const metadata = publicMetadata(
  "/guide",
  "Panduan Menulis CV | KarirKu",
  "Pelajari cara memilih pengalaman yang relevan, menulis kontribusi, dan memeriksa PDF sebelum mengirim CV.",
);

export default function GuidePage() {
  return (
    <>
      <h1>Panduan Menulis CV</h1>
      <p className="text-body-large">
        Siapkan satu versi CV untuk posisi yang kamu lamar. Gunakan deskripsi
        lowongan untuk menentukan pengalaman dan keterampilan mana yang paling
        relevan.
      </p>
      <section>
        <h2>Siapkan informasi utama</h2>
        <p>
          Pastikan nama dan kontak mudah dibaca. Pilih pengalaman kerja, magang,
          organisasi, pendidikan, atau proyek yang membantu menjelaskan
          kualifikasimu. Jika hanya ingat tahunnya, cukup tulis tahun tersebut.
        </p>
      </section>
      <section>
        <h2>Tulis kontribusi yang konkret</h2>
        <p>
          Jelaskan tindakanmu, konteks pekerjaan, dan hasilnya. Sertakan angka
          jika kamu bisa memverifikasinya. Letakkan informasi paling relevan di
          bagian yang mudah ditemukan.
        </p>
      </section>
      <section>
        <h2>Periksa sebelum mengirim</h2>
        <p>
          Baca ulang ejaan, cek tautan dan kontak, lalu buka PDF untuk
          memastikan semua halaman terbaca. Ikuti format file dan petunjuk
          pengiriman dari perekrut.
        </p>
      </section>
      <p>
        <Link href="/builder">Mulai membuat CV</Link> atau{" "}
        <Link href="/faq">baca pertanyaan umum tentang CV</Link>.
      </p>
    </>
  );
}
