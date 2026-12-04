import Link from "next/link";
import { publicMetadata } from "../../../lib/public-metadata";

export const metadata = publicMetadata(
  "/terms",
  "Ketentuan Penggunaan | KarirKu",
  "Baca ketentuan KarirKu tentang penggunaan editor, hasil lamaran, dan penyimpanan dokumen.",
);

export default function TermsPage() {
  return (
    <>
      <h1>Ketentuan Penggunaan</h1>
      <section>
        <h2>Penggunaan KarirKu</h2>
        <p>
          KarirKu menyediakan alat bantu untuk menyusun CV. Gunakan informasi
          yang akurat dan materi yang boleh kamu gunakan. Periksa kembali isi
          dan tautan pada CV sebelum mengirimnya kepada perekrut.
        </p>
      </section>
      <section>
        <h2>Hasil lamaran</h2>
        <p>
          Keputusan seleksi berada pada pemberi kerja. Penggunaan KarirKu tidak
          menjamin kelulusan ATS, panggilan wawancara, atau tawaran kerja.
        </p>
      </section>
      <section>
        <h2>Penyimpanan draf dan dokumen</h2>
        <p>
          Untuk menyimpan salinan di luar browser, unduh CV yang sudah selesai.
          Lihat halaman <Link href="/privacy">Privasi</Link> untuk mengetahui
          cara kerja penyimpanan dan penghapusan draf.
        </p>
      </section>
    </>
  );
}
