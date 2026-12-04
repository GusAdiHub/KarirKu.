import type { Resume } from "../model/resume";

export type Revision = number | null;

export interface DraftStorage {
  read(): Promise<{ revision: Revision; value: unknown; photo?: Blob }>;
  write(
    expected: Revision,
    resume: Resume | null,
    photo?: Blob,
  ): Promise<number>;
}

function photoReference(value: unknown): string | undefined {
  if (typeof value !== "object" || value === null || !("photoRef" in value))
    return;
  return typeof value.photoRef === "string" ? value.photoRef : undefined;
}

export class DraftConflict extends Error {
  constructor() {
    super("Draf di perangkat telah berubah di tab lain.");
  }
}

const databaseName = "karirku";
const draftStore = "draft";
const photoStore = "photos";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    let blocked = false;
    request.onupgradeneeded = () => {
      request.result.createObjectStore(draftStore, { autoIncrement: true });
      request.result.createObjectStore(photoStore);
    };
    request.onblocked = () => {
      blocked = true;
      reject(new Error("Tutup tab lain agar penyimpanan dapat dibuka."));
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      if (blocked) {
        db.close();
        return;
      }
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

export const indexedDbDraftStorage: DraftStorage = {
  async read() {
    const db = await openDatabase();
    try {
      return await new Promise<{
        revision: Revision;
        value: unknown;
        photo?: Blob;
      }>((resolve, reject) => {
        const tx = db.transaction([draftStore, photoStore], "readonly");
        const cursor = tx.objectStore(draftStore).openCursor(null, "prev");
        let revision: Revision = null;
        let value: unknown = null;
        let photo: Blob | undefined;
        cursor.onsuccess = () => {
          if (cursor.result) {
            revision = Number(cursor.result.primaryKey);
            value = cursor.result.value;
            const ref = photoReference(value);
            if (ref) {
              const image = tx.objectStore(photoStore).get(ref);
              image.onsuccess = () => {
                if (image.result instanceof Blob) photo = image.result;
              };
            }
          }
        };
        tx.oncomplete = () => resolve({ revision, value, photo });
        tx.onabort = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  },

  async write(expected, resume, photo) {
    const db = await openDatabase();
    try {
      return await new Promise<number>((resolve, reject) => {
        const tx = db.transaction([draftStore, photoStore], "readwrite");
        const drafts = tx.objectStore(draftStore);
        const photos = tx.objectStore(photoStore);
        const cursor = drafts.openCursor(null, "prev");
        let conflict = false;
        let revision: number;
        cursor.onsuccess = () => {
          const current = cursor.result
            ? Number(cursor.result.primaryKey)
            : null;
          if (current !== expected) {
            conflict = true;
            tx.abort();
            return;
          }
          drafts.clear();
          if (resume === null) {
            photos.clear();
          } else {
            const previousRef = photoReference(cursor.result?.value);
            if (previousRef && previousRef !== resume.photoRef)
              photos.delete(previousRef);
            if (photo && resume.photoRef) photos.put(photo, resume.photoRef);
          }
          // Kunci otomatis terus bertambah sesudah clear, termasuk untuk tanda reset.
          const insert = drafts.add(resume);
          insert.onsuccess = () => {
            revision = Number(insert.result);
          };
        };
        tx.oncomplete = () => resolve(revision);
        tx.onabort = () => reject(conflict ? new DraftConflict() : tx.error);
      });
    } finally {
      db.close();
    }
  },
};
