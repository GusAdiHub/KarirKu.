import {
  createCvId,
  createResume,
  resumeSchema,
  type Resume,
} from "../model/resume";
import { resumeReducer, type ResumeAction } from "../store/resume-reducer";
import {
  DraftConflict,
  indexedDbDraftStorage,
  type DraftStorage,
  type Revision,
} from "./draft-storage";

type SaveStatus =
  "loading" | "empty" | "pending" | "saving" | "saved" | "resetting" | "error";
type StorageIssue = "unavailable" | "quota" | "invalid-draft" | "conflict";

interface DraftSnapshot {
  resume: Resume | null;
  status: SaveStatus;
  issue: StorageIssue | null;
  photo?: Blob;
}

function classifyError(error: unknown): StorageIssue {
  if (error instanceof DraftConflict) return "conflict";
  if (error instanceof DOMException && error.name === "QuotaExceededError")
    return "quota";
  return "unavailable";
}

export class DraftSession {
  private snapshot: DraftSnapshot = {
    resume: null,
    status: "loading",
    issue: null,
  };
  private readonly listeners = new Set<() => void>();
  private revision: Revision = null;
  private hydrated = false;
  private dirty = false;
  private timer?: ReturnType<typeof setTimeout>;
  private loading?: Promise<void>;
  private saving?: Promise<void>;
  private resetting?: Promise<boolean>;
  private photo?: Blob;
  private storedPhotoRef?: string;

  constructor(private readonly storage: DraftStorage = indexedDbDraftStorage) {}

  getSnapshot = () => this.snapshot;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private publish(
    status: SaveStatus,
    resume = this.snapshot.resume,
    issue: StorageIssue | null = null,
  ) {
    this.snapshot = {
      status,
      resume,
      issue,
      ...(this.photo && resume?.photoRef ? { photo: this.photo } : {}),
    };
    for (const listener of this.listeners) listener();
  }

  hydrate(): Promise<void> {
    if (this.hydrated) return Promise.resolve();
    this.loading ??= Promise.resolve()
      .then(async () => {
        this.publish("loading");
        try {
          const { revision, value, photo } = await this.storage.read();
          this.revision = revision;
          this.hydrated = true;
          if (this.dirty) {
            // Simpan suntingan dalam memori hanya jika pembacaan pertama menemukan tempat kosong.
            if (value !== null)
              this.publish("error", this.snapshot.resume, "conflict");
            else {
              this.publish("pending");
              this.scheduleSave();
            }
            return;
          }
          if (value === null) {
            this.publish("empty", this.snapshot.resume ?? createResume());
            return;
          }
          const parsed = resumeSchema.safeParse(value);
          if (parsed.success) {
            this.storedPhotoRef = parsed.data.photoRef;
            this.photo = parsed.data.photoRef ? photo : undefined;
            this.publish("saved", parsed.data);
          } else this.publish("error", null, "invalid-draft");
        } catch (error) {
          this.publish(
            "error",
            this.snapshot.resume ?? createResume(),
            classifyError(error),
          );
        }
      })
      .finally(() => {
        this.loading = undefined;
      });
    return this.loading;
  }

  private scheduleSave() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      void this.flush();
    }, 400);
  }

  dispatch(action: ResumeAction): void {
    this.apply(action, this.photo);
  }

  setPhoto(photo?: Blob): void {
    this.apply(
      {
        type: "setPhotoReference",
        photoRef: photo ? createCvId() : undefined,
        updatedAt: new Date().toISOString(),
      },
      photo,
    );
  }

  private apply(action: ResumeAction, photo: Blob | undefined) {
    const { resume, issue } = this.snapshot;
    if (!resume || this.resetting)
      throw new Error("Draf belum siap disunting.");
    const next = resumeReducer(resume, action);
    if (next === resume) return;
    this.photo = photo;
    this.dirty = true;
    if (issue === "conflict") {
      this.publish("error", next, issue);
      return;
    }
    this.scheduleSave();
    if (this.hydrated) this.publish("pending", next);
    else this.publish("error", next, "unavailable");
  }

  flush(): Promise<void> {
    clearTimeout(this.timer);
    if (this.resetting) return this.resetting.then(() => {});
    if (!this.dirty || this.snapshot.issue === "conflict")
      return Promise.resolve();
    if (!this.hydrated) {
      return this.hydrate().then(() =>
        this.hydrated ? this.flush() : undefined,
      );
    }
    this.saving ??= Promise.resolve()
      .then(async () => {
        while (this.dirty && !this.resetting && this.snapshot.resume) {
          const resume = this.snapshot.resume;
          const photo =
            resume.photoRef !== this.storedPhotoRef ? this.photo : undefined;
          this.publish("saving");
          try {
            this.revision = photo
              ? await this.storage.write(this.revision, resume, photo)
              : await this.storage.write(this.revision, resume);
            this.storedPhotoRef = resume.photoRef;
          } catch (error) {
            if (!this.resetting)
              this.publish("error", this.snapshot.resume, classifyError(error));
            return;
          }
          // Selama transaksi berjalan, pengguna mungkin sudah mengubah draf lagi.
          this.dirty = this.snapshot.resume !== resume;
          if (!this.dirty && !this.resetting) this.publish("saved");
        }
      })
      .finally(() => {
        this.saving = undefined;
      });
    return this.saving;
  }

  reset(confirmed: boolean): Promise<boolean> {
    if (!confirmed) return Promise.resolve(false);
    clearTimeout(this.timer);
    this.resetting ??= Promise.resolve()
      .then(async () => {
        await this.hydrate();
        if (!this.hydrated || this.snapshot.issue === "conflict") return false;
        this.publish("resetting");
        await this.saving;
        try {
          this.revision = await this.storage.write(this.revision, null);
          this.dirty = false;
          this.photo = undefined;
          this.storedPhotoRef = undefined;
          this.publish("empty", createResume());
          return true;
        } catch (error) {
          this.publish("error", this.snapshot.resume, classifyError(error));
          return false;
        }
      })
      .finally(() => {
        this.resetting = undefined;
      });
    return this.resetting;
  }
}

// Dipanggil saat editor dipasang di browser. Pemanggil melepas listener saat editor ditutup.
export function openBrowserDraft() {
  const session = new DraftSession();
  const flush = () => {
    void session.flush();
  };
  const onVisibilityChange = () => {
    if (document.visibilityState === "hidden") flush();
  };
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", onVisibilityChange);
  void session.hydrate();
  return {
    session,
    close() {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      return session.flush();
    },
  };
}
