# Pulse Messenger CTF (Intentionally Vulnerable)

A Next.js App Router + TypeScript + Tailwind web app designed for cybersecurity hackathons.

This app is intentionally insecure for educational CTF purposes.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Custom auth (no NextAuth)
- Data storage: in-memory TypeScript/JSON-style config files

## Challenge Concept

- Only one real user account exists in `data/users.ts`.
- Username is not directly displayed in login UI.
- Players must discover hints, infer username pattern, and brute-force weak password.

## Intentional Vulnerabilities

- No rate limiting on `/api/login`
- No CAPTCHA
- Distinct auth errors:
  - `User not found`
  - `Incorrect password`
- Weak credential storage (plaintext password in `data/users.ts`)
- Weak session cookie (`httpOnly: false`, unsigned)
- Clues leaked in:
  - Chat messages
  - Hidden page routes (`/debug`, `/admin`)
  - HTML comments/hidden fields
  - API metadata

## Project Structure

- `app/` Next.js pages + API routes
- `components/` Login and Messenger UI
- `lib/` Auth/session/db helpers
- `data/` User/contact/conversation configuration

## Editable CTF Data

Change these files to customize the scenario quickly:

- `data/users.ts`
  - single target user
  - weak password
- `data/messages.ts`
  - contact list
  - predefined conversation hints/noise

## Local Setup

1. Install Node.js 18.18+ (or 20+ recommended).
2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Deploy to Vercel

1. Push project to GitHub.
2. Import repository into Vercel.
3. Framework preset: Next.js (auto-detected).
4. Deploy.

No environment variables are required for this demo app.

## Available Routes

- `/` login page
- `/chat` messenger interface (requires session cookie)
- `/debug` hidden clue page
- `/admin` access-denied page with telemetry clue
- `/api/login` weak login endpoint
- `/api/messages` predefined conversations API
- `/api/logout` clears session

## Important

Do not use this auth model in production systems.
