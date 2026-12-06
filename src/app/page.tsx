import Link from "next/link";
import { InformationFooter } from "../components/public/information-footer";
import { Disclosure } from "../components/ui/disclosure";
import { ClassicShowcase } from "../features/cv/showcase/classic-showcase";
import { EditorLink } from "../features/cv/showcase/editor-link";
import { TemplateCard } from "../features/cv/showcase/template-card";
import { templateExamples } from "../features/cv/showcase/template-gallery";
import { publicMetadata } from "../lib/public-metadata";

export const metadata = publicMetadata(
  "/",
  "KarirKu | Buat CV Gratis",
  "Buat CV online dengan template ATS, Modern, dan Kreatif gratis. Simpan draf di browser dan unduh PDF tanpa akun atau watermark.",
);

const primary =
  "ui-button border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover";
const secondary =
  "ui-button border-input-border bg-surface text-ink hover:bg-selected";
const textLink =
  "inline-flex min-h-11 items-center rounded-control text-small font-semibold text-primary underline underline-offset-4";
const navLinks = [
  ["/templates", "Template"],
  ["#cara-kerja", "Cara kerja"],
  ["/guide", "Panduan"],
] as const;

const benefits = [
  [
    "Fokus pada isi",
    "Susun pendidikan, pengalaman, dan proyek dalam bagian yang mudah dipindai.",
  ],
  [
    "Kembali ke drafmu",
    "Sunting kembali CV dari browser dan profil yang sama.",
  ],
  [
    "Satu dokumen yang rapi",
    "Pilih tata letak sesuai kebutuhan dan unduh dokumen PDF tanpa watermark.",
  ],
];

const steps = [
  ["Buka editor", "Mulai draf baru atau buka draf yang sudah tersimpan."],
  [
    "Isi bagian yang relevan",
    "Tambahkan pengalaman, pendidikan, dan keterampilan yang sesuai dengan tujuanmu.",
  ],
  [
    "Periksa isinya",
    "Baca ulang tanggal, kontak, dan kontribusi sebelum membagikan CV.",
  ],
];

function MainNavLinks({ dropdown = false }: { dropdown?: boolean }) {
  return navLinks.map(([href, label]) => (
    <li key={href}>
      <Link
        href={href}
        className={
          dropdown
            ? "ui-dropdown-item"
            : "inline-flex min-h-11 items-center rounded-control px-2 text-small text-soft-ink hover:text-primary hover:underline"
        }
      >
        {label}
      </Link>
    </li>
  ));
}

export default function HomePage() {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="site-container grid min-h-18 grid-cols-[1fr_auto] items-center gap-3 py-2 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="KarirKu, beranda"
            className="inline-flex min-h-11 w-fit items-center font-heading text-h3 font-semibold text-primary"
          >
            karirku.
          </Link>
          <nav aria-label="Navigasi utama" className="hidden md:block">
            <ul className="flex gap-4">
              <MainNavLinks />
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-2">
            <Link href="/builder" className={primary}>
              Mulai buat CV
            </Link>
            <details className="relative md:hidden">
              <summary className="ui-button ui-dropdown-trigger cursor-pointer list-none border-input-border bg-surface text-ink hover:bg-selected">
                Menu
              </summary>
              <nav
                aria-label="Navigasi seluler"
                className="ui-dropdown-panel min-w-36"
              >
                <ul className="grid">
                  <MainNavLinks dropdown />
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section className="site-container pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <h1 className="mx-auto max-w-[16ch] text-display-mobile tracking-tight text-primary sm:text-display">
            Langkah besar dimulai dari satu CV.
          </h1>
          <p className="mx-auto mt-6 max-w-[48ch] text-body-large text-muted">
            Buat CV untuk melamar kerja, magang, atau menawarkan jasa. Pilih
            template dan unduh PDF gratis tanpa akun atau watermark.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <EditorLink />
            <Link href="/templates" className={secondary}>
              Lihat template
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="contoh-editor"
          className="site-container max-w-6xl"
        >
          <ClassicShowcase />
        </section>

        <section aria-labelledby="manfaat" className="site-container py-16">
          <h2 id="manfaat" className="text-h2">
            Susun CV dengan lebih mudah
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {benefits.map(([title, description]) => (
              <article
                key={title}
                className="border-t border-input-border pt-4"
              >
                <h3 className="text-h3">{title}</h3>
                <p className="mt-2 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="template"
          aria-labelledby="template-heading"
          className="scroll-mt-6 border-y border-border bg-surface"
        >
          <div className="site-container space-y-6 py-12 md:py-16">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="template-heading" className="text-h2">
                Template CV
              </h2>
              <Link href="/templates" className={textLink}>
                Lihat semua template
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {templateExamples
                .filter(({ id }) =>
                  ["ats-classic", "metro", "pop"].includes(id),
                )
                .map((example) => (
                  <TemplateCard
                    key={example.id}
                    example={example}
                    heading="h3"
                  />
                ))}
            </div>
          </div>
        </section>

        <section
          id="cara-kerja"
          aria-labelledby="cara-kerja-heading"
          className="site-container scroll-mt-6 py-16"
        >
          <h2 id="cara-kerja-heading" className="text-h2">
            Cara kerja
          </h2>
          <ol className="mt-6 grid list-decimal gap-6 pl-6 md:grid-cols-3 md:gap-10">
            {steps.map(([title, description]) => (
              <li
                key={title}
                className="pl-1 marker:font-semibold marker:text-primary"
              >
                <h3 className="text-h3">{title}</h3>
                <p className="mt-2 text-muted">{description}</p>
              </li>
            ))}
          </ol>
          <Link href="/guide" className={`${textLink} mt-4`}>
            Baca panduan menulis CV
          </Link>
        </section>

        <section aria-labelledby="privasi" className="bg-selected">
          <div className="site-container grid gap-4 py-12 md:grid-cols-2">
            <h2 id="privasi" className="text-h2 text-primary">
              Draf tersimpan di browsermu
            </h2>
            <div>
              <p>
                Draf disimpan di perangkat dan dapat dibuka kembali dari browser
                yang sama. Menghapus data situs dapat menghapus draf.
              </p>
              <Link href="/privacy" className={textLink}>
                Baca cara KarirKu menyimpan draf
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="site-container py-16">
          <div className="mx-auto max-w-2xl">
            <h2 id="faq-heading" className="text-h2">
              Pertanyaan umum
            </h2>
            <div className="mt-6 grid gap-3">
              <Disclosure label="Apakah saya perlu akun?">
                Editor bisa digunakan tanpa akun.
              </Disclosure>
              <Disclosure label="Apakah saya bisa melanjutkan draf?">
                Buka KarirKu di browser dan profil yang sama. Jika draf masih
                ada, tautan Lanjutkan draf muncul di beranda.
              </Disclosure>
              <Disclosure label="Apakah CV saya dijamin lolos ATS?">
                Tidak. Setiap pemberi kerja dapat menggunakan sistem dan aturan
                seleksi yang berbeda.
              </Disclosure>
            </div>
            <Link href="/faq" className={`${textLink} mt-3`}>
              Baca FAQ lengkap
            </Link>
          </div>
        </section>

        <section
          className="bg-primary py-12 text-center text-surface"
          aria-labelledby="mulai"
        >
          <div className="site-container">
            <h2 id="mulai" className="text-h2">
              Siap menyusun CV?
            </h2>
            <Link
              href="/builder"
              className="ui-button mt-6 border-surface bg-surface text-primary hover:border-selected hover:bg-selected focus-visible:outline-surface"
            >
              Mulai buat CV
            </Link>
          </div>
        </section>
      </main>
      <InformationFooter />
    </>
  );
}
