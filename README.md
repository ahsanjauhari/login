# Portal Auth

Next.js 14 + MongoDB Atlas + Vercel. Login page follows Facebook mobile layout with light/dark theme; `/api/auth/login` stores submitted credentials into the `Capture` collection and redirects to `REDIRECT_URL`.

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local`, fill `MONGODB_URI`, `JWT_SECRET`, `ADMIN_USER`, `ADMIN_PASS`, `REDIRECT_URL`.
3. `npm run dev`
4. Open `/` (login), `/signup`, `/admin` (admin login), `/admin/dashboard` (captures + users).

## Deploy

1. Push to GitHub.
2. Import to Vercel.
3. Set the five environment variables.
4. Deploy.

## Admin

`/admin` uses `ADMIN_USER` and `ADMIN_PASS`. Dashboard has two tabs: `Captures` (identifier, password, IP, UA) and `Users` (registered accounts).
