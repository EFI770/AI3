# AI5 (MVP)

AI5 is a mobile app that sends one question to 4 AI engines and returns one best aggregated answer. The UI shows only the aggregated answer.

## Stack
- Mobile: React Native (Expo) + TypeScript
- Backend: Node.js + Express + TypeScript
- Auth/DB: Firebase Auth + Firestore

## Backend API
- `POST /ask` body `{ question, lang, style }` (requires Firebase ID Token)
- `GET /history?limit=20` (requires Firebase ID Token)

## Quota
The server enforces a daily quota per Firebase UID.
Default: 10/day (configure `DAILY_QUOTA_LIMIT`).

## Setup: Firebase
1) Create a Firebase project.
2) Enable Authentication:
   - Anonymous
   - Email/Password (optional)
3) Create Firestore (Native mode).
4) Create a Service Account key (JSON). Copy these values into `server/.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY` (keep the `\n` line breaks)
5) For the mobile app, use Firebase Web config values and put them in `mobile/app.json` -> `expo.extra.firebase`.

## Setup: LLM keys
Put these in `server/.env`:
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `GOOGLE_API_KEY`
- `PROVIDER4_API_KEY` (placeholder)

Provider4 is a TODO and will fail unless you implement it. The server will still work as long as at least one provider returns a response.

## Run locally
Backend:
```bash
cd server
cp .env.example .env
# fill .env
npm install
npm run dev
```

Mobile:
```bash
cd mobile
# edit app.json -> expo.extra.apiBaseUrl and expo.extra.firebase
npm install
npx expo start
```

## Deploy (basic)
- Deploy `server/` to Cloud Run / Render / Fly.
- Update `mobile/app.json` -> `expo.extra.apiBaseUrl` to the deployed server URL.
