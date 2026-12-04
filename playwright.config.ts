import { defineConfig } from "@playwright/test";

const customPort = process.env.KARIRKU_E2E_PORT;
const inCI = Boolean(process.env.CI);
const port =
  customPort === undefined ? (inCI ? 3100 : 3000) : Number(customPort);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("KARIRKU_E2E_PORT harus berupa nomor port 1–65535.");
}
const appUrl = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  use: {
    browserName: "chromium",
    baseURL: appUrl,
  },
  webServer: {
    command: `npm run dev -- --port ${port}`,
    url: appUrl,
    reuseExistingServer: !inCI,
  },
});
