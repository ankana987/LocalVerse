# LocalVerse 🌍
### Explore local businesses. Discover products. Shop together.

LocalVerse is a web-based local-commerce concept that turns discovering nearby businesses into an interactive experience. Instead of relying only on conventional search results and product grids, users can explore a miniature 3D island, select locations, discover local sellers, and visit their digital storefronts.

The platform is designed to bring local discovery, seller storefronts, AI-assisted marketing, and collaborative group buying into one place.

> **Project status:** In development. This README describes the project vision, planned modules, architecture, and team workflow. Feature availability depends on the current implementation.

---

## ✨ The idea

Small and local businesses can find it difficult to build a digital presence, showcase their products, and reach new customers. At the same time, customers may struggle to discover relevant businesses in their area across multiple platforms.

LocalVerse aims to bridge this gap through an engaging 3D discovery experience backed by practical marketplace tools.

**The central idea:** Explore a virtual island, discover a shop, open its storefront, browse products, and take part in offers — all through one platform.

## 🚀 Key features

| Feature | What it is designed to do |
|---|---|
| **Interactive 3D Island** | A rotatable, zoomable virtual island with clickable buildings or hotspots that lead to platform sections or business storefronts. |
| **Business Registration** | Lets sellers create an account and publish a business profile. |
| **Digital Storefronts** | Gives each business a page where customers can browse its product catalogue, prices, images, descriptions, and availability. |
| **Nearby Discovery** | Helps customers find businesses and products by selected area, category, or search term. |
| **AI Marketing Assistant** | Generates draft product descriptions and promotional captions from seller-provided details. |
| **Group Buying** | Lets customers create or join group offers and track progress towards a bulk offer. |

## 🧭 How LocalVerse is intended to work

1. **Explore:** The customer lands on the 3D island and rotates or zooms to explore it.
2. **Select:** The customer clicks a building, hotspot, or location.
3. **Discover:** LocalVerse finds the relevant business.
4. **Visit:** The customer opens the business storefront and browses its products.
5. **Engage:** Customers can discover other local sellers or participate in group-buy offers. Sellers can use the AI assistant to prepare marketing drafts.

A conventional navigation menu and searchable business list are also planned.

<img width="1906" height="870" alt="image" src="https://github.com/user-attachments/assets/e4ffaa7d-ce4a-4971-b0c4-2cd8385931ed" />
<img width="1901" height="772" alt="image" src="https://github.com/user-attachments/assets/946ecba1-e533-4c9a-bc0f-48399aede603" />
<img width="1917" height="776" alt="image" src="https://github.com/user-attachments/assets/4be69aec-1940-49e7-88f5-b7ed7be2604d" />

<img width="1910" height="872" alt="image" src="https://github.com/user-attachments/assets/34a9c91c-f596-4f38-bdc9-8caaaa48ca66" />


## 🏗️ System architecture

LocalVerse is planned around four layers:

```text
┌──────────────────────────────────────────────┐
│              3D Presentation Layer           │
│     Interactive island • Camera • Hotspots   │
└──────────────────────┬───────────────────────┘
                       │ selected location ID
┌──────────────────────▼───────────────────────┐
│                Frontend Layer                │
│ Business • Storefront • Discovery • AI       │
│                 Group Buying                 │
└──────────────────────┬───────────────────────┘
                       │ API requests
┌──────────────────────▼───────────────────────┐
│                 Backend Layer                │
│       Authentication • Validation • APIs     │
│          Business Rules • AI Integration    │
└──────────────────────┬───────────────────────┘
                       │
┌──────────────────────▼───────────────────────┐
│              Data & Services Layer           │
│       MongoDB • AI Provider • Location       │
└──────────────────────────────────────────────┘
```

The 3D scene is intended to remain a reusable frontend component. When a hotspot is selected, it emits a stable identifier through a callback such as `onSelectLocation(locationId)`. The main application decides which route, feature, or storefront to open.

## 🧰 Proposed technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + Vite | User interface and feature pages |
| 3D rendering | Three.js / React Three Fiber | Island scene and interactive hotspots |
| Styling | CSS / Tailwind CSS | Responsive layouts |
| Backend | Node.js + Express | APIs and application logic |
| Database | MongoDB | Users, businesses, products, and group-buy records |
| AI | LLM API | Marketing descriptions and captions |
| Location | Browser geolocation / map provider | Location-aware discovery |
| Version control | Git + GitHub | Collaboration and code review |

## 📁 Project structure

```text
LocalVerse/
├── README.md
├── docs/
│   ├── API_CONTRACTS.md
│   ├── DATA_MODELS.md
│   └── FILE_OWNERSHIP.md
├── client/
│   ├── public/assets/
│   │   ├── 3d/
│   │   └── images/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── features/
│       │   ├── island3d/
│       │   ├── business/
│       │   ├── discovery/
│       │   ├── marketing/
│       │   └── groupBuying/
│       ├── hooks/
│       ├── lib/
│       └── styles/
└── server/
    └── src/
        ├── config/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── controllers/
        ├── services/
        ├── validators/
        ├── utils/
        ├── app.js
        └── server.js
```

## ⚙️ Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- MongoDB local instance or MongoDB Atlas
- Git

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd LocalVerse
```

### 2. Install frontend dependencies

```bash
cd client
npm install
npm run dev
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
AI_API_KEY=your_ai_provider_api_key
```

Start the backend using the script configured in `server/package.json` (commonly):

```bash
npm run dev
```

**Note:** The environment variable names and scripts above are illustrative. Follow the actual project configuration if it differs.

### 🔐 Environment and security

- Never commit `.env` files or database credentials.
- Keep AI API keys on the backend.
- Provide a sanitized `.env.example`.
- Request browser location only with user permission.
- Keep manual area selection available.

## 🔌 Planned API contracts

These are suggested starting endpoints, not a guarantee that every endpoint is implemented.

| Module | Example endpoint | Purpose |
|---|---|---|
| Businesses | `POST /api/businesses` | Create a business profile |
| Businesses | `GET /api/businesses/:id` | Retrieve a business |
| Businesses | `PUT /api/businesses/:id` | Update a business |
| Products | `POST /api/businesses/:businessId/products` | Add a product |
| Products | `GET /api/businesses/:businessId/products` | List products |
| Products | `GET /api/products/:id` | Retrieve a product |
| Discovery | `GET /api/discovery?area=...&category=...&q=...` | Search local businesses |
| AI marketing | `POST /api/ai/marketing-copy` | Generate marketing content |
| Group buying | `POST /api/group-buys` | Create a group offer |
| Group buying | `GET /api/group-buys` | List offers |
| Group buying | `POST /api/group-buys/:id/join` | Join an offer |

Use stable database identifiers such as `businessId` and `productId` across modules.

## 👥 Team responsibilities

| Workstream | Primary ownership | Main responsibility |
|---|---|---|
| **Member 1** | 3D Island | Reusable 3D scene, camera controls, hotspots, and selection callback. |
| **Member 2** | Business & Storefront | Seller onboarding, business profiles, product catalogue, storefront, and backend modules. |
| **Member 3** | Nearby Discovery | Search, category filters, area selection, discovery results, and APIs. |
| **Member 4** | AI Marketing & Group Buying | AI-assisted marketing and group-buy creation, joining, and progress workflows. |

Every member owns integration fixes within their module. Shared files, API contracts, database IDs, and route conventions should be coordinated before changes are merged.

## 🌿 Development roadmap

- **Week 1 — Foundation:** Agree on scope, repository structure, routes, schemas, and mock data.
- **Week 2 — Core development:** Build island interactions, business/product workflows, discovery, AI assistant, and group-buy screens.
- **Week 3 — Backend and integration:** Connect MongoDB and APIs, storefronts, hotspots, discovery, AI, and group buying.
- **Week 4 — Testing and demo:** Run end-to-end tests, fix integration issues, improve responsiveness and 3D performance, and rehearse the demo.

### MVP priorities

- A rotatable 3D island with at least three working hotspots.
- Seller registration and business profile creation.
- A storefront with product listing and detail views.
- Nearby discovery using a selected area or location permission.
- AI-generated marketing text with an editable preview.
- Group-buy creation, joining, progress, and completion/expiry states.
- A shared backend and database.

## 🤝 Collaboration workflow

| Branch | Ownership / purpose |
|---|---|
| `main` | Stable, integrated version |
| `integration` | Reviewed feature integration |
| `feature/3d-island` | Member 1 |
| `feature/business-storefront` | Member 2 |
| `feature/nearby-discovery` | Member 3 |
| `feature/ai-group-buying` | Member 4 |

Suggested workflow:

1. Pull the latest changes before starting work.
2. Work in the branch assigned to your feature.
3. Keep commits focused and push changes regularly.
4. Open pull requests before merging.
5. Coordinate changes to shared files.
6. Integrate and test small working features throughout development.

## 🧪 Testing and integration checklist

-  The 3D island loads on the landing page.
-  Rotation, zoom, and hotspot selection work.
-  Every hotspot maps to a valid feature or business ID.
-  Sellers can create a business profile and publish products.
-  Storefronts display saved business and product data.
-  Discovery can find businesses and open the correct storefront.
-  Location permission is optional and manual area selection works.
-  The AI assistant returns editable marketing drafts.
-  Customers can create or join group-buy offers.
-  Loading, empty, invalid-input, and API-error states are handled.
-  The complete demo runs from a clean setup.

## 🔮 Future scope

- Personalized island layouts and recommendations.
- More detailed 3D storefronts that users can enter.
- Seller analytics for views, clicks, and product interest.
- Secure payment gateway and order tracking.
- Reviews, ratings, chat, and seller-customer communication.
- Advanced AI campaign suggestions and multilingual support.

## 💡 Guiding principles

- **Explore without friction:** 3D should enhance discovery, not block conventional navigation.
- **Build modularly:** Keep the island and marketplace features loosely coupled.
- **Agree on contracts early:** Share stable IDs, API formats, and data models.
- **Keep AI responsible:** Treat generated content as a draft and let sellers review it.
- **Integrate continuously:** Test the complete customer journey in small increments.

---

**LocalVerse — bringing local businesses closer through immersive discovery and smarter commerce.**
