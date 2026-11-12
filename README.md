# CALOFY — Track Smart. Eat Better

An adult wellness tracker built with React, Express, and MongoDB. The backend owns profile validation, nutrition targets, activity estimates, saved records, and restriction checks. Gemini is an optional interpretation layer; it never supplies authoritative totals.

## Requirements

- Node.js 20+
- MongoDB (local or hosted)
- Optional Gemini API key and compatible text/vision model names

## Run locally

1. Install dependencies: `npm install`.
2. Copy `server/.env.example` to `server/.env` and configure MongoDB and a long session secret. Gemini values are optional; without them, manual food logging remains available.
3. Run `npm run dev` from the repository root. The API uses port 5000 and Vite uses port 5173.

The first account can register from the interface. Profile onboarding is required before targets are available. No seeded or synthetic nutrition data is presented as user data.

## API

REST endpoints are under `/api`; `GET /api/health` is public. Authentication uses an HTTP-only signed cookie. See `spec.md` for the full product requirements and safety boundaries.

## Notes

Nutrition and activity values are estimates for general wellness. The app does not provide medical advice or guarantee allergy safety. Image-based analysis requires a configured vision-capable Gemini model and always requires user review before saving.
