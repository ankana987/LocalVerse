# 🌍 LocalVerse – Explore. Discover. Shop.

LocalVerse is an interactive 3D virtual marketplace that reimagines how people discover and shop from local businesses. Visitors start at the **Login / Sign Up** portal and, once signed in, enter the interactive **3D LocalVerse Island** where four unique marketplace shops open their dedicated portals.

## ✨ User Flow & 4 Island Shop Portals

1. **Login / Registration Gate (`/`)**:
   - First page shown to unauthenticated visitors (`LoginPage`).
   - Supports account sign-in, account creation (`customer` or `seller`), and seeded demo accounts (`demo@localverse.app` / `seller@localverse.app`, password `localverse123`).
   - Signing in redirects directly into the **3D Island World (`/island`)**.
2. **Interactive 3D Island World (`/island`)** — *Member 1*:
   - Orbit/zoom camera, WASD/Arrow walking, boat sailing (`F`), and 4 unique shops.
   - Walking into a shop (`enterRadius`), pressing `E`/`Enter` nearby, clicking the 3D shop, or selecting it in the bottom bar opens that shop's unique portal:
     - `business-registration` → **Business Registration (`/register-business`)** — *Member 2*
     - `digital-storefront` → **Digital Storefront (`/storefront`, `/business/:id`)** — *Member 2*
     - `nearby-discovery` → **Nearby Discovery (`/discovery`)** — *Member 3*
     - `group-buying` → **Group Buying (`/group-buying`)** — *Member 4*
3. **AI Marketing Assistant (`/ai-marketing`)** — *Member 4*:
   - Accessible from the navigation bar and directly from Storefront product cards (`/ai-marketing?productId=...&businessId=...`).

## 🚀 Run Locally

### 1. Backend (`server/`)

```bash
cd server
cp .env.example .env
# Set MONGO_URI, JWT_SECRET, GEMINI_API_KEY, and GEMINI_MODEL in server/.env
npm install
npm start
```

When connected to MongoDB, `seedIfEmpty()` automatically populates sample demo users, businesses, products, and group-buy offers if the database is empty.

### 2. Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

Vite proxies `/api` requests to `http://localhost:5000`. Create a production build with `npm run build`.

See [API & Component Contracts](docs/API_CONTRACTS.md), [Shared Data Models](docs/DATA_MODELS.md), and [File Ownership & Team Boundaries](docs/FILE_OWNERSHIP.md) for module details.
test line 