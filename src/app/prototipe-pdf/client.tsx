"use client";

import dynamic from "next/dynamic";

export const PdfPrototype = dynamic(() => import("./preview"), {
  ssr: false,
  loading: () => <p role="status">Memuat modul PDF…</p>,
});
