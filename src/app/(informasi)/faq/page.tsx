import Link from "next/link";
import { Disclosure } from "../../../components/ui/disclosure";
import { publicMetadata } from "../../../lib/public-metadata";

export const metadata = publicMetadata(
  "/faq",
  "Pertanyaan Umum | KarirKu",
  "Temukan jawaban tentang akun, PDF gratis, penyimpanan lokal, dan penggunaan template CV untuk lamaran.",
);

export default function FaqPage() {
  return (
    <>
      <h1>Pertanyaan Umum</h1>
      <div className="space-y-3">
        <Disclosure label="Apakah saya perlu akun?">
          Editor KarirKu dirancang untuk digunakan tanpa akun.
        </Disclosure>
        <Disclosure label="Apakah ekspor PDF berbayar?">
          Ekspor PDF KarirKu dirancang gratis dan tanpa watermark.
        </Disclosure>
        <Disclosure label="Apakah CV dijamin lolos ATS?">
          Setiap pemberi kerja dapat memakai sistem dan aturan seleksi yang
          berbeda. KarirKu tidak menjamin kelulusan ATS. Ikuti instruksi
          perekrut untuk format dan isi lamaran.
        </Disclosure>
        <Disclosure label="Bisakah saya membuka draf di perangkat lain?">
          Draf melekat pada browser dan profil yang digunakan saat mengedit.
          Baca halaman <Link href="/privacy">Privasi</Link> untuk memahami kapan
          draf dapat hilang.
        </Disclosure>
      </div>
      <p>
        <Link href="/guide">Baca panduan menulis CV</Link>
      </p>
    </>
  );
}
