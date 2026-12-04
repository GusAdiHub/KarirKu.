"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { resumeSchema } from "../model/resume";
import { indexedDbDraftStorage } from "../persistence/draft-storage";

export function EditorLink() {
  const [hasDraft, setHasDraft] = useState(false);

  useEffect(() => {
    let active = true;
    let request = 0;
    const check = async () => {
      const current = ++request;
      let available = false;
      try {
        const { value } = await indexedDbDraftStorage.read();
        available = resumeSchema.safeParse(value).success;
      } catch {
        // Alur membuka editor tetap tersedia saat penyimpanan tidak dapat diakses.
      }
      if (active && current === request) setHasDraft(available);
    };
    void check();
    window.addEventListener("pageshow", check);
    return () => {
      active = false;
      window.removeEventListener("pageshow", check);
    };
  }, []);

  return (
    <Link
      href="/builder"
      className="ui-button border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover"
    >
      {hasDraft ? "Lanjutkan draf" : "Mulai buat CV"}
    </Link>
  );
}
