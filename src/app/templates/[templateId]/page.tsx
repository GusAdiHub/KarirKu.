import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  templateCategories,
  templateExamples,
} from "../../../features/cv/showcase/template-gallery";
import { publicMetadata } from "../../../lib/public-metadata";

type Props = { params: Promise<{ templateId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return templateExamples.map(({ id }) => ({ templateId: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { templateId } = await params;
  const example = templateExamples.find(({ id }) => id === templateId);
  if (!example) notFound();
  return publicMetadata(
    example.detail,
    `Template CV ${example.name} | KarirKu`,
    example.description,
    {
      path: example.image,
      alt: `Contoh CV ${example.name} dengan data sintetis`,
    },
  );
}

export default async function TemplateDetailPage({ params }: Props) {
  const { templateId } = await params;
  const example = templateExamples.find(({ id }) => id === templateId);
  if (!example) notFound();

  return (
    <main className="site-container py-10 sm:py-14">
      <Link
        href="/templates"
        className="inline-flex min-h-11 items-center text-small font-semibold text-primary underline underline-offset-4"
      >
        Kembali ke galeri
      </Link>
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12">
        <div className="space-y-5">
          <p className="text-small text-muted">
            {templateCategories[example.category]}
          </p>
          <h1 className="text-h2 sm:text-h1">{example.name}</h1>
          <p className="text-body-large text-muted">{example.description}</p>
          <p className="text-small text-muted">
            {example.category === "ats"
              ? "Tata letak sederhana mendukung pembacaan berurutan. KarirKu tidak menjamin kelulusan ATS."
              : "Ikuti petunjuk format CV dari perekrut saat memilih template."}
          </p>
          <ul className="list-disc space-y-2 pl-5 text-small text-muted">
            <li>
              {example.supportsColor
                ? "Warna aksen dapat diubah."
                : "Warna hitam putih."}
            </li>
            {example.supportsPhoto && <li>Foto lokal opsional.</li>}
            <li>Ekspor PDF A4 multihalaman.</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link
              href={example.builder}
              className="ui-button border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover"
            >
              Gunakan {example.name}
            </Link>
            <a
              href={example.pdf}
              target="_blank"
              rel="noreferrer"
              className="ui-button border-input-border bg-surface text-ink hover:bg-selected"
            >
              Buka contoh PDF
            </a>
          </div>
        </div>
        <figure className="min-w-0 rounded-panel border border-border bg-preview-canvas p-4 sm:p-7">
          <Image
            src={example.image}
            alt={`Pratinjau CV ${example.name} dengan data sintetis`}
            width={520}
            height={735}
            unoptimized
            className="mx-auto h-auto w-full max-w-lg bg-white shadow-sm"
          />
        </figure>
      </div>
    </main>
  );
}
