import { ViteSSG } from "vite-plugin-ssg";
import Root from "./Root.jsx";
import "./index.css";

export const createApp = ViteSSG(Root, {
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
});
