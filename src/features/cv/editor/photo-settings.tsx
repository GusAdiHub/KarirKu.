import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { normalizePhoto } from "../model/normalize-photo";

export function PhotoSettings({
  present,
  visible,
  onChange,
  onVisibility,
}: {
  present: boolean;
  visible: boolean;
  onChange: (photo?: Blob) => void;
  onVisibility: (visible: boolean) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  return (
    <section aria-labelledby="cv-photo-heading" className="space-y-3">
      <h3 id="cv-photo-heading" className="text-h3">
        Foto CV
      </h3>
      <label className="grid gap-2 text-small font-semibold">
        Pilih foto
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={busy}
          aria-describedby="cv-photo-help"
          className="ui-input min-w-0 text-small font-normal"
          onChange={async (event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (!file) return;
            setError(undefined);
            setBusy(true);
            try {
              onChange(await normalizePhoto(file));
            } catch (failure) {
              setError(
                failure instanceof Error
                  ? failure.message
                  : "Foto gagal disiapkan.",
              );
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      <p id="cv-photo-help" className="text-small text-muted">
        Opsional. JPEG, PNG, atau WebP, maksimal 5 MB. Foto disimpan di
        perangkat ini.
      </p>
      {busy && (
        <p aria-live="polite" className="text-small text-muted">
          Memproses foto…
        </p>
      )}
      {error && (
        <p role="alert" className="text-small text-error">
          {error}
        </p>
      )}
      {present && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex min-h-11 items-center gap-2 text-small">
            <input
              type="checkbox"
              checked={visible}
              className="size-4 accent-primary"
              onChange={(event) => onVisibility(event.target.checked)}
            />
            Tampilkan foto
          </label>
          <Button
            variant="tertiary"
            disabled={busy}
            onClick={() => {
              setError(undefined);
              onChange();
            }}
          >
            Hapus foto
          </Button>
        </div>
      )}
    </section>
  );
}
