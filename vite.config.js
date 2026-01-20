import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { prerender } from "vite-plugin-prerender";

export default defineConfig({
  plugins: [
    react(),
    prerender({
      routes: [
        "/",
        "/docs",
        "/pricing",
        "/terms",
        "/privacy",

        // docs endpoint pages (SEO)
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
