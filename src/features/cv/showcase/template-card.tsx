import Image from "next/image";
import Link from "next/link";
import { getTemplateExample, templateCategories } from "./template-gallery";

export function TemplateCard({
  example,
  heading: Heading = "h2",
}: {
  example: ReturnType<typeof getTemplateExample>;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-panel border border-border bg-surface">
      <Link
        href={example.detail}
        aria-label={`Detail template ${example.name}`}
        className="block bg-preview-canvas p-4 outline-offset-[-4px] sm:p-6"
      >
        <Image
          src={example.image}
          alt={`Pratinjau dokumen ${example.name}`}
          width={520}
          height={735}
          unoptimized
          className="mx-auto h-auto w-full max-w-80 bg-white shadow-sm"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <p className="text-small text-muted">
            {templateCategories[example.category]}
          </p>
          <Heading className="text-h3">{example.name}</Heading>
        </div>
        <p className="flex-1 text-small text-muted">{example.description}</p>
        {example.supportsPhoto && (
          <p className="text-small text-muted">Foto opsional</p>
        )}
        <Link
          href={example.builder}
          aria-label={`Gunakan ${example.name}`}
          className="ui-button w-fit border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover"
        >
          Gunakan
        </Link>
      </div>
    </article>
  );
}
