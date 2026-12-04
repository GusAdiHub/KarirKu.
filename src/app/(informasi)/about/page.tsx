import Link from "next/link";
import { publicMetadata } from "../../../lib/public-metadata";

export const metadata = publicMetadata(
  "/about",
  "Tentang KarirKu",
  "Kenali KarirKu, pembuat CV gratis yang menyimpan draf di browser dan dapat digunakan tanpa akun.",
);

export default function AboutPage() {
  return (
    <>
      <h1>Tentang KarirKu</h1>
      <p className="text-body-large">
        KarirKu membantu mahasiswa, pencari kerja, pekerja lepas, dan
        profesional menyusun CV tanpa perlu mengatur tata letak dari awal.
      </p>
      <section>
        <h2>Isi CV sesuai pengalamanmu</h2>
        <p>
          Mulai dari bagian yang relevan, seperti pendidikan, pengalaman,
          proyek, atau keterampilan. Fokus pada peran dan hasil yang bisa kamu
          jelaskan saat wawancara.
        </p>
      </section>
      <section>
        <h2>Draf di browser sendiri</h2>
        <p>
          KarirKu dirancang agar kamu bisa membuat CV tanpa akun dan menyimpan
          draf di browser yang kamu gunakan. Baca cara penyimpanan dan
          penghapusan draf di halaman <Link href="/privacy">Privasi</Link>.
        </p>
      </section>
      <p>
        <Link href="/guide">Baca panduan menulis CV</Link> atau{" "}
        <Link href="/templates">lihat pilihan template</Link>.
      </p>
    </>
  );
}
