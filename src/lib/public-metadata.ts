import type { Metadata } from "next";

const configuredOrigin = process.env.KARIRKU_SITE_ORIGIN?.trim();

function parseSiteOrigin(value: string): string {
  const url = URL.parse(value);
  if (
    !url ||
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "KARIRKU_SITE_ORIGIN harus berupa origin HTTPS tanpa path.",
    );
  }
  return url.origin;
}

export const siteOrigin = configuredOrigin
  ? parseSiteOrigin(configuredOrigin)
  : undefined;

export function publicMetadata(
  path: string,
  title: string,
  description: string,
  image?: { path: string; alt: string },
): Metadata {
  if (!siteOrigin) {
    return { title, description, robots: { index: false } };
  }

  const url = new URL(path, siteOrigin).href;
  const preview = image ?? {
    path: "/contoh/classic.png",
    alt: "Contoh CV Classic dengan data sintetis",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "KarirKu",
      title,
      description,
      url,
      images: [
        { url: new URL(preview.path, siteOrigin).href, alt: preview.alt },
      ],
    },
  };
}
