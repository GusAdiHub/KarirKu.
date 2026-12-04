"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "../../components/ui/button";
import { ConfirmDialog } from "../../components/ui/confirm-dialog";
import { Disclosure } from "../../components/ui/disclosure";
import { TextField } from "../../components/ui/text-field";

export function InteractionExample() {
  const emailInput = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  function checkEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = emailInput.current;
    if (!input) return;

    if (input.validity.valueMissing || input.validity.typeMismatch) {
      setError(
        input.validity.valueMissing
          ? "Masukkan alamat email contoh."
          : "Gunakan format nama@example.com.",
      );
      setStatus("");
      input.focus();
      return;
    }

    setError("");
    setStatus("Format email sudah benar.");
  }

  return (
    <section
      id="komponen"
      aria-labelledby="komponen-title"
      className="rounded-panel border border-border bg-surface p-4 sm:p-6 lg:p-8"
    >
      <h2 id="komponen-title" className="text-h2">
        Komponen
      </h2>
      <p className="mt-2 text-muted">
        Gunakan data contoh untuk mencoba formulir.
      </p>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        <div className="space-y-4">
          <form noValidate onSubmit={checkEmail}>
            <TextField
              ref={emailInput}
              id="email-contoh"
              label="Alamat email contoh"
              hint="Contoh: ayu@example.com"
              type="email"
              autoComplete="off"
              required
              error={error}
              value={email}
              onChange={(event) => {
                setEmail(event.currentTarget.value);
                setError("");
                setStatus("");
              }}
            />
            <Button type="submit" className="mt-4">
              Periksa email
            </Button>
          </form>
          <ConfirmDialog
            trigger="Kosongkan contoh"
            title="Kosongkan formulir contoh?"
            description="Alamat email di formulir ini akan dikosongkan."
            confirm="Kosongkan"
            onConfirm={() => {
              setEmail("");
              setError("");
              setStatus("Formulir contoh dikosongkan.");
            }}
          />
          <p
            role="status"
            className={
              status
                ? "rounded-control bg-selected px-3 py-2 text-small text-primary"
                : "sr-only"
            }
          >
            {status}
          </p>
        </div>
        <div className="space-y-4">
          <Disclosure label="Cara kerja contoh">
            Pemeriksaan email berjalan di halaman ini. Data contoh tidak
            disimpan.
          </Disclosure>
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            <a
              className="ui-button border-transparent text-primary hover:bg-selected"
              href="#tipografi"
            >
              Lihat tipografi
            </a>
            <Button pending>Memproses…</Button>
            <Button disabled>Tidak tersedia</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
