# Member 4 features

The Member 4 backend features are integrated into the existing `server/`
Express application, and their React pages live in `client/src/features/`.

## Run locally

1. From `server/`, run `npm install` once and copy `.env.example` to `.env` if
   no local env file exists.
2. Set `MONGO_URI`, `PORT`, `GEMINI_API_KEY`, and `GEMINI_MODEL` in
   `server/.env`. Keep this file private and out of version control.
3. Start the API with `npm start` in `server/`.
4. Start the client with `npm run dev` in `client/`. Vite proxies `/api` to
   `http://localhost:5000`.

## Routes

- `POST /api/ai/marketing-copy`
- `GET /api/group-buys`
- `GET /api/group-buys/:id`
- `POST /api/group-buys`
- `POST /api/group-buys/:id/join`
- `GET /api/products` supplies the product list used by Group Buying.

The AI and group-buy creation/join endpoints require authentication. The
repository does not yet have team authentication middleware, so these protected
operations will return `401` until the team's real middleware populates
`req.user.id`. Do not replace it with a client-provided or hard-coded user.

## Behavior

- The organizer is not automatically counted as a participant.
- A user may join an offer only once. The server updates expired offers when
  offers are read or joined.
- Group-buy creation verifies the product and business against the existing
  Mongoose models.
- AI output is a draft only; it is not saved or published automatically.
- No payment flow is included.
