import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vitePrerender from "vite-plugin-prerender";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    vitePrerender({
      // Required: path to Vite build output
      staticDir: path.join(__dirname, "dist"),

      // Routes to prerender
      routes: [
        "/",
        "/docs",
        "/pricing",
        "/terms",
        "/privacy",
        "/docs/income-statement",
        "/docs/balance-sheet",
        "/docs/cash-flow-statement",
        "/docs/profitability-ratios",
        "/docs/liquidity-ratios"
      ]
    })
  ],
  server: { port: 5173 }
});
