import Link from "next/link";

const links = [
  { href: "/about", label: "Tentang" },
  { href: "/guide", label: "Panduan" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privasi" },
  { href: "/terms", label: "Ketentuan" },
];

const linkClass =
  "inline-flex min-h-11 items-center text-small text-muted underline-offset-4 hover:text-primary hover:underline";

export function InformationFooter() {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
        <Link
          href="/"
          aria-label="KarirKu, beranda"
          className="inline-flex min-h-11 items-center font-heading text-h3 font-semibold text-primary"
        >
          karirku.
        </Link>
        <nav aria-label="Informasi KarirKu">
          <ul className="flex flex-wrap gap-x-5">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/GusAdiHub/KarirKu./issues"
                rel="noreferrer"
                className={linkClass}
              >
                Umpan balik (GitHub)
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
