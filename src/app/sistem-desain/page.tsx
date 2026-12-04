import type { Metadata } from "next";
import Link from "next/link";
import { InteractionExample } from "./interaction-example";

export const metadata: Metadata = {
  title: "Sistem desain KarirKu",
  robots: { index: false, follow: false },
};

const swatches = [
  { label: "Utama", color: "bg-primary" },
  { label: "Utama hover", color: "bg-primary-hover" },
  { label: "Teks", color: "bg-ink" },
  { label: "Kanvas", color: "bg-canvas" },
  { label: "Permukaan", color: "bg-surface" },
  { label: "Terpilih", color: "bg-selected" },
  { label: "Teks sekunder", color: "bg-muted" },
  { label: "Pemisah", color: "bg-border" },
  { label: "Batas input", color: "bg-input-border" },
  { label: "Teks lembut", color: "bg-soft-ink" },
  { label: "Kesalahan", color: "bg-error" },
  { label: "Latar kesalahan", color: "bg-error-bg" },
  { label: "Kanvas pratinjau", color: "bg-preview-canvas" },
];

export default function DesignSystemPage() {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="site-container flex min-h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-heading text-h3 text-primary"
          >
            karirku.
          </Link>
          <a
            href="#komponen"
            className="ui-button border-transparent text-primary hover:bg-selected"
          >
            Komponen
          </a>
        </div>
      </header>
      <main className="site-container space-y-8 py-8 sm:space-y-12 sm:py-12">
        <h1 className="text-display-mobile lg:text-display">Sistem desain</h1>
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <section
            id="tipografi"
            aria-labelledby="tipografi-title"
            className="rounded-panel border border-border bg-surface p-4 sm:p-6 lg:p-8"
          >
            <h2 id="tipografi-title" className="text-h2">
              Tipografi
            </h2>
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-caption text-muted">Geist · Heading</p>
                <p className="mt-2 font-heading text-h3 sm:text-h2 lg:text-h1">
                  Langkah besar
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-caption text-muted">Inter · Teks</p>
                <p className="mt-2 text-body-large">Mulai dari satu CV.</p>
                <p className="mt-2 text-small text-muted">
                  Tulis dengan jelas agar pengalamanmu mudah dibaca.
                </p>
              </div>
            </div>
          </section>
          <section
            aria-labelledby="warna-title"
            className="rounded-panel border border-border bg-surface p-4 sm:p-6 lg:p-8"
          >
            <h2 id="warna-title" className="text-h2">
              Warna
            </h2>
            <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-4">
              {swatches.map(({ label, color }) => (
                <li key={label} className="min-w-0 space-y-1">
                  <div
                    aria-hidden="true"
                    className={`h-8 rounded-control border border-border ${color}`}
                  />
                  <span className="block text-caption text-ink">{label}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <InteractionExample />
      </main>
    </>
  );
}
