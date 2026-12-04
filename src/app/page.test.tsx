import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import HomePage from "./page";

test("beranda menampilkan hero dan menghubungkan editor, contoh Classic serta panduan", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toMatch(/<h1[^>]*>Langkah besar dimulai dari satu CV\.<\/h1>/);
  for (const href of [
    "/builder",
    "/templates",
    "/contoh/classic.pdf",
    "/guide",
    "/privacy",
  ]) {
    expect(html).toContain(`href="${href}"`);
  }
});
