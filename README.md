# 🌍 LocalVerse – Explore. Discover. Shop.

LocalVerse is an interactive 3D virtual marketplace that reimagines how people discover and shop from local businesses. Featuring a rotatable 3D island environment, users can explore virtual locations, discover nearby sellers, and access digital storefronts.

The platform combines immersive 3D visualization with AI-powered tools and community-driven shopping to help local businesses build their digital presence and connect with more customers.

### ✨ Key Features
- 🏪 **Business Registration:** Create and manage digital business profiles.
- 🛍️ **Digital Storefront:** Showcase products, prices, descriptions, and images.
- 📍 **Nearby Discovery:** Explore local businesses and discover products.
- 🤖 **AI Marketing Assistant:** Generate product descriptions and promotional captions.
- 👥 **Group Buying:** Combine customer orders to unlock bulk discounts.
- 🌐 **Interactive 3D World:** Explore a virtual island that can be rotated and navigated like a game environment.

### 🎯 Our Vision
To transform traditional local shopping into an engaging digital experience while empowering small businesses with accessible technology, better visibility, and smarter marketing tools.

## Run the Client

```bash
cd client
npm install
npm run dev
```

Create a production build with `npm run build` from the `client/` directory. The client uses `VITE_API_BASE_URL` for API requests; copy the root `.env.example` to `client/.env.local` when configuring a local backend. Do not put real secrets in committed files.

## Interactive 3D Island

The client includes a React Three Fiber island at `/island`. Its destinations report the stable IDs `business-registration`, `digital-storefront`, `nearby-discovery`, and `group-buying`; the app routes these to the corresponding existing marketplace pages or group-buying placeholder.

See [API & Component Contracts](docs/API_CONTRACTS.md), [Shared Data Models](docs/DATA_MODELS.md), and [File Ownership & Team Boundaries](docs/FILE_OWNERSHIP.md) for integration details.
