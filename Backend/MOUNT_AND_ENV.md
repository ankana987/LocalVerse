# Member 4 integration

## Backend layout and setup

The backend modules live in `src/`:

- `models/GroupBuy.js`
- `middleware/`
- `validators/`
- `services/`
- `controllers/`
- `routes/`

From `Backend/`, install dependencies and create a local environment file:

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Set `MONGODB_URI` and `PORT` in `.env`. Set `GEMINI_API_KEY` and the model name
confirmed by the team before using the AI endpoint. Never put the real Gemini
key in the frontend or commit `.env`.

`src/server.js` connects to MongoDB and starts the Express app. `src/app.js`
parses JSON and mounts:

- `POST /api/ai/marketing-copy`
- `GET /api/group-buys`
- `GET /api/group-buys/:id`
- `POST /api/group-buys`
- `POST /api/group-buys/:id/join`

## Authentication and shared models

The `requireAuth` middleware deliberately rejects requests unless an upstream
team authentication middleware has set `req.user.id`. Connect the team's real
authentication middleware before these routers are exposed. Do not replace it
with a test user in the demo or production app.

The AI request and group-buy creation/join endpoints require authentication.
Group-buy creation also expects Member 2's `Product` and `Business` models to
be registered with Mongoose to verify those records. The group-buy service
validates ObjectId format even if those models are not registered.

## Frontend placement and integration

The components live under
`frontend/src/features/member4/ai-marketing/` and
`frontend/src/features/member4/group-buy/`. The parent app should register
`AIMarketingPage` at `/ai-marketing` and `GroupBuyPage` at `/group-buying`.
Pass `productId` and `businessId` to the AI page when available, and pass
`products` (`[{ _id, name, businessId }]`) to the group-buy page.

The frontend files use relative `/api/...` URLs and read the auth token from
`localStorage.getItem('token')`. Adapt them to the team's shared API client or
token storage if needed. For Vite development, proxy `/api` to the backend
(default port `5000`) in the frontend's `vite.config.js`.

## Behavior notes

- The target counts participants; the organizer is not automatically joined.
- A user may join an offer only once. Completion and expiry are decided by the
  backend; expiry is updated when offers are read or joined.
- Generated AI copy is a draft and is not saved or published automatically.
- No payment flow is included.

The repository does not include the team's existing authentication middleware,
Product/Business models, or frontend app/router. Those integrations must be
connected by the host application before the full guide test checklist can
pass.
