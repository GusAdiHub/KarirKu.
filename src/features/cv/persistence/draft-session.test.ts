import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createResume, type Resume } from "../model/resume";
import { DraftSession, openBrowserDraft } from "./draft-session";
import {
  DraftConflict,
  indexedDbDraftStorage,
  type DraftStorage,
  type Revision,
} from "./draft-storage";

function memoryStorage(initial: unknown = null) {
  let value = initial;
  let revision: Revision = initial === null ? null : 1;
  let photo: Blob | undefined;
  return {
    read: vi.fn(async () => ({ revision, value, ...(photo ? { photo } : {}) })),
    write: vi.fn(
      async (expected: Revision, draft: Resume | null, upload?: Blob) => {
        if (expected !== revision) throw new DraftConflict();
        value = structuredClone(draft);
        photo = draft?.photoRef ? (upload ?? photo) : undefined;
        revision = (revision ?? 0) + 1;
        return revision;
      },
    ),
  } satisfies DraftStorage;
}

function title(session: DraftSession, value: string) {
  session.dispatch({
    type: "setTitle",
    title: value,
    updatedAt: new Date().toISOString(),
  });
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("hidrasi serentak membaca sekali dan tidak menyimpan draf awal", async () => {
  const existing = { ...createResume(), title: "Judul sintetis" };
  const storage = memoryStorage();
  const read = Promise.withResolvers<{ revision: number; value: Resume }>();
  storage.read.mockReturnValueOnce(read.promise);
  const session = new DraftSession(storage);
  const first = session.hydrate();
  const second = session.hydrate();
  expect(() => title(session, "Terlalu awal")).toThrow();
  read.resolve({ revision: 3, value: existing });
  await Promise.all([first, second, session.hydrate()]);
  await session.hydrate();
  await vi.runAllTimersAsync();
  expect(storage.read).toHaveBeenCalledTimes(1);
  expect(storage.write).not.toHaveBeenCalled();
  expect(session.getSnapshot()).toEqual({
    resume: existing,
    status: "saved",
    issue: null,
  });
});

test("autosave menggabungkan suntingan dan sesi baru memulihkan isi, tanggal dan preferensi", async () => {
  const storage = memoryStorage();
  const session = new DraftSession(storage);
  await session.hydrate();
  expect(session.getSnapshot().status).toBe("empty");
  const listener = vi.fn();
  const unsubscribe = session.subscribe(listener);
  title(session, "Contoh");
  await vi.advanceTimersByTimeAsync(200);
  const updatedAt = new Date().toISOString();
  session.dispatch({
    type: "addEntry",
    collection: "education",
    entry: { id: "pendidikan-uji", startDate: "2020", endDate: "2024-06" },
    updatedAt,
  });
  session.dispatch({ type: "selectTemplate", templateId: "studio", updatedAt });
  session.dispatch({
    type: "setSectionVisibility",
    section: "summary",
    visible: false,
    updatedAt,
  });
  expect(listener).toHaveBeenCalled();
  unsubscribe();
  listener.mockClear();
  await vi.advanceTimersByTimeAsync(399);
  expect(session.getSnapshot().status).toBe("pending");
  expect(storage.write).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(storage.write).toHaveBeenCalledTimes(1);
  expect(session.getSnapshot().status).toBe("saved");
  const later = new DraftSession(storage);
  await later.hydrate();
  expect(later.getSnapshot()).toEqual(session.getSnapshot());
  expect(listener).not.toHaveBeenCalled();
});

test("transaksi lama selesai sebelum transaksi terbaru dan tidak mengumumkan tersimpan terlalu awal", async () => {
  const storage = memoryStorage();
  const first = Promise.withResolvers<number>();
  const second = Promise.withResolvers<number>();
  storage.write
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  const session = new DraftSession(storage);
  const saved: string[] = [];
  session.subscribe(() => {
    const { status, resume } = session.getSnapshot();
    if (status === "saved" && resume) saved.push(resume.title);
  });
  await session.hydrate();
  title(session, "Lama");
  const pending = session.flush();
  await vi.advanceTimersByTimeAsync(0);
  expect(session.getSnapshot().status).toBe("saving");
  title(session, "Baru");
  await vi.advanceTimersByTimeAsync(500);
  expect(storage.write).toHaveBeenCalledTimes(1);
  first.resolve(1);
  await vi.advanceTimersByTimeAsync(0);
  expect(storage.write.mock.calls[1]).toEqual([
    1,
    expect.objectContaining({ title: "Baru" }),
  ]);
  expect(saved).toEqual([]);
  second.resolve(2);
  await pending;
  expect(saved).toEqual(["Baru"]);
});

test("sesi menyimpan foto dengan referensi baru dan tidak menyalin ulang foto pada setiap suntingan", async () => {
  const storage = memoryStorage();
  const session = new DraftSession(storage);
  await session.hydrate();

  const firstPhoto = new Blob(["foto uji pertama"], { type: "image/jpeg" });
  session.setPhoto(firstPhoto);
  await session.flush();
  const firstRef = session.getSnapshot().resume?.photoRef;
  expect(firstRef).toEqual(expect.any(String));
  expect(storage.write.mock.calls[0][2]).toBe(firstPhoto);

  title(session, "Nama draf yang baru");
  await session.flush();
  expect(storage.write.mock.calls[1]).toHaveLength(2);

  const later = new DraftSession(storage);
  await later.hydrate();
  expect(later.getSnapshot().photo).toBe(firstPhoto);
  expect(later.getSnapshot().resume?.photoRef).toBe(firstRef);

  const replacement = new Blob(["foto uji pengganti"], { type: "image/jpeg" });
  later.setPhoto(replacement);
  await later.flush();
  expect(later.getSnapshot().resume?.photoRef).not.toBe(firstRef);
  expect(later.getSnapshot().photo).toBe(replacement);
  later.setPhoto();
  await later.flush();
  expect(await storage.read()).not.toHaveProperty("photo");
  expect(later.getSnapshot().resume?.photoRef).toBeUndefined();
});

test("kuota penuh mempertahankan suntingan dan flush mencoba kembali", async () => {
  const storage = memoryStorage();
  storage.write.mockRejectedValueOnce(
    new DOMException("", "QuotaExceededError"),
  );
  const session = new DraftSession(storage);
  await session.hydrate();
  title(session, "Draf di memori");
  await session.flush();
  expect(session.getSnapshot()).toMatchObject({
    status: "error",
    issue: "quota",
    resume: { title: "Draf di memori" },
  });
  await session.flush();
  expect(session.getSnapshot().status).toBe("saved");
  expect((await storage.read()).value).toEqual(session.getSnapshot().resume);
});

test.each([null, { ...createResume(), title: "Sudah tersimpan" }])(
  "pemulihan setelah penyimpanan tidak tersedia melindungi draf di perangkat",
  async (existing) => {
    const storage = memoryStorage(existing);
    storage.read.mockRejectedValueOnce(new Error("Akses ditolak"));
    const session = new DraftSession(storage);
    await session.hydrate();
    expect(session.getSnapshot().issue).toBe("unavailable");
    title(session, "Dalam memori");
    expect(storage.write).not.toHaveBeenCalled();
    await session.flush();
    if (existing) {
      expect(session.getSnapshot()).toMatchObject({
        issue: "conflict",
        resume: { title: "Dalam memori" },
      });
      expect((await storage.read()).value).toEqual(existing);
      expect(await session.reset(true)).toBe(false);
      expect(storage.write).not.toHaveBeenCalled();
    } else {
      expect(session.getSnapshot().status).toBe("saved");
      expect((await storage.read()).value).toMatchObject({
        title: "Dalam memori",
      });
    }
  },
);

test.each([{ invalid: true }, { ...createResume(), schemaVersion: 2 }])(
  "draf rusak atau versi baru hanya dapat dihapus setelah konfirmasi",
  async (invalid) => {
    const storage = memoryStorage(invalid);
    const session = new DraftSession(storage);
    await session.hydrate();
    expect(session.getSnapshot()).toEqual({
      status: "error",
      issue: "invalid-draft",
      resume: null,
    });
    expect(() => title(session, "Baru")).toThrow();
    expect(await session.reset(false)).toBe(false);
    await session.flush();
    expect(storage.write).not.toHaveBeenCalled();
    expect((await storage.read()).value).toEqual(invalid);
    expect(await session.reset(true)).toBe(true);
    expect((await storage.read()).value).toBeNull();
    expect(session.getSnapshot().status).toBe("empty");
  },
);

test("reset membatalkan debounce dan menunggu transaksi aktif sebelum menghapus", async () => {
  const storage = memoryStorage();
  const started = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  const write = storage.write.getMockImplementation()!;
  storage.write.mockImplementationOnce(async (revision, draft) => {
    started.resolve();
    await release.promise;
    return write(revision, draft);
  });
  const session = new DraftSession(storage);
  await session.hydrate();
  title(session, "Sedang ditulis");
  const pending = session.flush();
  await started.promise;
  title(session, "Masih tertunda");
  const reset = session.reset(true);
  expect(() => title(session, "Terlambat")).toThrow();
  release.resolve();
  await pending;
  expect(await reset).toBe(true);
  await vi.runAllTimersAsync();
  expect(
    storage.write.mock.calls.map(([rev, cv]) => [rev, cv?.title ?? null]),
  ).toEqual([
    [null, "Sedang ditulis"],
    [1, null],
  ]);
  expect(session.getSnapshot().status).toBe("empty");
  const reopened = new DraftSession(storage);
  await reopened.hydrate();
  expect(reopened.getSnapshot().status).toBe("empty");
});

test("reset yang gagal mempertahankan draf sampai penghapusan berhasil", async () => {
  const existing = createResume();
  const storage = memoryStorage(existing);
  storage.write.mockRejectedValueOnce(new Error("Tidak tersedia"));
  const session = new DraftSession(storage);
  await session.hydrate();
  expect(await session.reset(true)).toBe(false);
  expect(session.getSnapshot()).toMatchObject({
    status: "error",
    issue: "unavailable",
    resume: existing,
  });
  expect((await storage.read()).value).toEqual(existing);
  expect(await session.reset(true)).toBe(true);
  expect((await storage.read()).value).toBeNull();
});

test("revisi reset mencegah tab dengan revisi kosong menghidupkan kembali draf", async () => {
  const storage = memoryStorage();
  const active = new DraftSession(storage);
  const stale = new DraftSession(storage);
  await Promise.all([active.hydrate(), stale.hydrate()]);
  title(stale, "Suntingan tab lama");
  expect(await active.reset(true)).toBe(true);
  await stale.flush();
  expect(stale.getSnapshot()).toMatchObject({
    status: "error",
    issue: "conflict",
    resume: { title: "Suntingan tab lama" },
  });
  title(stale, "Suntingan setelah konflik");
  await vi.runAllTimersAsync();
  expect(await stale.reset(true)).toBe(false);
  expect((await storage.read()).value).toBeNull();
});

test.each(["pagehide", "visibilitychange", "close"])(
  "perubahan tertunda segera ditulis saat %s",
  async (event) => {
    const storage = memoryStorage();
    vi.spyOn(indexedDbDraftStorage, "read").mockImplementation(storage.read);
    vi.spyOn(indexedDbDraftStorage, "write").mockImplementation(storage.write);
    const windowEvents = new EventTarget();
    const documentEvents = Object.assign(new EventTarget(), {
      visibilityState: "visible",
    });
    vi.stubGlobal("window", windowEvents);
    vi.stubGlobal("document", documentEvents);
    const { session, close } = openBrowserDraft();
    await session.hydrate();
    title(session, "Tertunda");
    documentEvents.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(0);
    expect(storage.write).not.toHaveBeenCalled();
    if (event === "close") await close();
    else if (event === "pagehide") windowEvents.dispatchEvent(new Event(event));
    else {
      documentEvents.visibilityState = "hidden";
      documentEvents.dispatchEvent(new Event(event));
    }
    await vi.advanceTimersByTimeAsync(0);
    expect(session.getSnapshot().status).toBe("saved");
    await close();
    await vi.runAllTimersAsync();
    expect(storage.write).toHaveBeenCalledTimes(1);
  },
);
