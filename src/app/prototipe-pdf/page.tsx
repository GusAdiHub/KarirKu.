import type { Metadata } from "next";
import { PdfPrototype } from "./client";

export const metadata: Metadata = {
  title: "Prototipe PDF KarirKu",
  robots: { index: false, follow: false },
};

export default function PdfPrototypePage() {
  return (
    <main className="mx-auto max-w-4xl space-y-5 p-6">
      <h1 className="text-2xl font-semibold">Prototipe PDF KarirKu</h1>
      <p>Uji pratinjau dan unduhan dengan data sintetis.</p>
      <PdfPrototype />
    </main>
  );
}
