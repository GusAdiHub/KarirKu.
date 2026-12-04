import Link from "next/link";
import type { ReactNode } from "react";
import { InformationFooter } from "../../components/public/information-footer";

export default function TemplatesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="site-container flex min-h-16 items-center justify-between gap-3 py-2">
          <Link
            href="/"
            aria-label="KarirKu, beranda"
            className="inline-flex min-h-11 items-center font-heading text-h3 font-semibold text-primary"
          >
            karirku.
          </Link>
          <Link
            href="/builder"
            className="ui-button border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover"
          >
            Mulai buat CV
          </Link>
        </div>
      </header>
      {children}
      <InformationFooter />
    </>
  );
}
