import { expect, test } from "vitest";
import { safeHttpUrl } from "../../lib/safe-http-url";

test("hanya menerima tautan absolut HTTP atau HTTPS tanpa kredensial", () => {
  expect(safeHttpUrl("https://example.com/portofolio")).toBe(
    "https://example.com/portofolio",
  );
  expect(safeHttpUrl("http://example.com")).toBe("http://example.com/");
  for (const url of [
    "javascript:void(0)",
    "data:text/plain,a",
    "//example.com",
    "/lokal",
    "https://",
    "https://user:pass@example.com",
  ]) {
    expect(safeHttpUrl(url)).toBeNull();
  }
});
