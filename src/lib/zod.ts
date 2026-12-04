import { z } from "zod";

// Validasi CV harus berjalan dengan CSP yang melarang evaluasi JavaScript.
z.config({ jitless: true });

export { z };
