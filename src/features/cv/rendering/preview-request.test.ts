import { afterEach, expect, test, vi } from "vitest";
import { schedulePreview } from "./preview-request";

afterEach(() => vi.useRealTimers());

test("perubahan cepat hanya merender draf terakhir setelah jeda", async () => {
  vi.useFakeTimers();
  const renderOld = vi.fn(async () => new Blob(["lama"]));
  const renderNew = vi.fn(async () => new Blob(["baru"]));
  const displayed = vi.fn();
  const failed = vi.fn();
  const cancel = schedulePreview(renderOld, displayed, failed);
  await vi.advanceTimersByTimeAsync(200);
  cancel();
  schedulePreview(renderNew, displayed, failed);
  await vi.advanceTimersByTimeAsync(349);
  expect(renderOld).not.toHaveBeenCalled();
  expect(renderNew).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(renderNew).toHaveBeenCalledOnce();
  expect(displayed).toHaveBeenCalledOnce();
  expect(await displayed.mock.calls[0][0].text()).toBe("baru");
  expect(failed).not.toHaveBeenCalled();
});

test.each(["selesai", "gagal"])(
  "hasil lama yang %s setelah pembatalan diabaikan",
  async (outcome) => {
    vi.useFakeTimers();
    const previous = Promise.withResolvers<Blob>();
    const displayed = vi.fn();
    const failed = vi.fn();
    const cancel = schedulePreview(() => previous.promise, displayed, failed);
    await vi.advanceTimersByTimeAsync(350);
    cancel();
    const next = new Blob(["baru"]);
    schedulePreview(async () => next, displayed, failed);
    await vi.advanceTimersByTimeAsync(350);
    if (outcome === "selesai") previous.resolve(new Blob(["lama"]));
    else previous.reject(new Error("Gagal merender permintaan lama"));
    await vi.advanceTimersByTimeAsync(0);
    expect(displayed.mock.calls).toEqual([[next]]);
    expect(failed).not.toHaveBeenCalled();
  },
);

test("kegagalan aktif memberi tahu editor dan permintaan ulang bisa berhasil", async () => {
  vi.useFakeTimers();
  const displayed = vi.fn();
  const failed = vi.fn();
  schedulePreview(
    async () => {
      throw new Error("Gagal memuat font");
    },
    displayed,
    failed,
  );
  await vi.advanceTimersByTimeAsync(350);
  expect(failed).toHaveBeenCalledOnce();
  expect(displayed).not.toHaveBeenCalled();
  const next = new Blob(["percobaan ulang"]);
  schedulePreview(async () => next, displayed, failed);
  await vi.advanceTimersByTimeAsync(350);
  expect(displayed).toHaveBeenCalledWith(next);
});
