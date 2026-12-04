import Link from "next/link";
import { publicMetadata } from "../../../lib/public-metadata";

export const metadata = publicMetadata(
  "/privacy",
  "Privasi | KarirKu",
  "Pelajari lokasi penyimpanan draf dan foto CV, penggunaan perangkat bersama, serta cara menghapus data.",
);

export default function PrivacyPage() {
  return (
    <>
      <h1>Privasi</h1>
      <p className="text-body-large">
        Isi draf CV dan foto opsional tersimpan di penyimpanan lokal browser
        (IndexedDB). Browser membuat file PDF di perangkatmu tanpa mengirim isi
        CV atau foto ke server KarirKu.
      </p>
      <section>
        <h2>Di mana draf dapat dibuka</h2>
        <p>
          Draf yang berhasil disimpan dapat dimuat kembali pada situs, browser,
          dan profil yang sama. Draf tidak disinkronkan ke perangkat lain.
          Penghapusan data situs, sesi privat yang berakhir, atau pembatasan
          penyimpanan oleh browser dapat membuat draf tidak tersedia lagi.
        </p>
      </section>
      <section>
        <h2>Perangkat bersama</h2>
        <p>
          Orang lain yang membuka KarirKu dari profil browser yang sama dapat
          melihat draf yang tersimpan. Hindari memasukkan informasi sensitif
          yang tidak diminta perekrut.
        </p>
      </section>
      <section>
        <h2>Cara menghapus data</h2>
        <p>
          Di <Link href="/builder">editor CV</Link>, pilih{" "}
          <strong>Reset draf</strong>, lalu konfirmasi dengan{" "}
          <strong>Hapus draf</strong> untuk menghapus isi, pengaturan, dan foto
          yang tersimpan. Kamu juga bisa menghapus data situs KarirKu lewat
          pengaturan browser.
        </p>
        <p>
          File PDF yang sudah diunduh perlu dihapus secara terpisah dari folder
          unduhan atau lokasi tempat kamu menyimpannya.
        </p>
      </section>
    </>
  );
}
