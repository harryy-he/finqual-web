# Finqual Website (Local Dev)

## Prereqs
- Node.js 18+ (recommended)

## Install
```bash
npm install
```

## Run locally
```bash
npm run dev
```

Vite will print the local URL (default: http://localhost:5173).

## Notes
- The Pro checkout flow calls `https://finqual.up.railway.app/start-checkout` and expects `{ "url": "https://checkout.stripe.com/..." }`.
- If you see `Failed to fetch`, it's typically a CORS issue on the backend (OPTIONS preflight).
- The Free tier uses a fire-and-forget POST to `http://finqual.up.railway.app/internal/get-free-api?to_email=...`.
  If you run the site over HTTPS, your browser may block HTTP mixed-content; prefer an HTTPS backend endpoint.
