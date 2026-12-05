import { TemplateGalleryPanel } from "../../features/cv/showcase/template-gallery-panel";
import { publicMetadata } from "../../lib/public-metadata";

export const metadata = publicMetadata(
  "/templates",
  "Template CV Gratis | KarirKu",
  "Lihat pilihan template CV gratis, dari format ATS sederhana hingga desain kreatif dengan foto opsional.",
);

export default function TemplatesPage() {
  return (
    <main className="site-container space-y-8 py-12 sm:py-16">
      <div className="max-w-[58ch] space-y-3">
        <h1 className="text-h2 text-ink sm:text-h1">Template CV</h1>
        <p className="text-body-large text-muted">
          Lihat contoh setiap template dan pilih tata letak yang sesuai dengan
          lamaranmu.
        </p>
      </div>
      <TemplateGalleryPanel />
    </main>
  );
}
