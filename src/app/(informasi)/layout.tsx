import Link from "next/link";
import type { ReactNode } from "react";
import { InformationFooter } from "../../components/public/information-footer";

export default function InformationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b border-border bg-canvas">
        <div className="site-container flex items-center py-2">
          <Link
            href="/"
            aria-label="KarirKu, beranda"
            className="inline-flex min-h-11 items-center font-heading text-h3 font-semibold text-primary"
          >
            karirku.
          </Link>
        </div>
      </header>
      <main className="site-container py-12 lg:py-16">
        <article className="mx-auto max-w-[66ch] space-y-8 text-soft-ink [&_h1]:text-h2 [&_h1]:text-ink [&_h1]:lg:text-h1 [&_h2]:mb-3 [&_h2]:text-h3 [&_h2]:text-ink [&_section_p+p]:mt-3 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </article>
      </main>
      <InformationFooter />
    </>
  );
}
