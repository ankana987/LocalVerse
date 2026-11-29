# LocalVerse — File Ownership & Team Boundaries

This document defines who owns each part of the repository so all four members can work in parallel without merge conflicts.

## Golden Rule

- Work on your own feature branch (`feature/*`) and only edit files inside your owned directories.
- Changes to shared files (`client/src/App.jsx`, `client/src/app/router.jsx`, `client/src/components/layout/`, `client/package.json`, `docs/*`) require coordination and pull request review.

---

## Member 1 — 3D Island Developer (Strictly Scoped)

**Owns ONLY:**
- `client/src/features/island3d/`
  - `components/` — 3D scene (`IslandScene.jsx`), camera, player/boat controls, collision detection, environment, animations, and interactive destination hotspots
  - `data/islandLocations.js` — stable destination IDs, labels, descriptions, and placeholder target routes
  - `index.js` — public module export (`IslandScene`, `ISLAND_LOCATIONS`, etc.)
- `client/public/assets/3d/` — `.glb`/`.gltf` models, textures, HDRIs, and 3D assets

**Does NOT own:**
- Backend (`server/`), authentication, MongoDB schemas, or Members 2–4 feature modules.

**Module Boundary Contract:**
- `IslandScene` must remain a standalone React component powered by React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`).
- It communicates outward exclusively via `onSelectLocation(locationId)` using the four stable IDs:
  - `business-registration`
  - `digital-storefront`
  - `nearby-discovery`
  - `group-buying`

---

## Member 2 — Business Registration, Digital Storefront & Integration Coordinator

**Frontend:** `client/src/features/business/`
- Registration/login screens (coordinated with backend auth)
- Business profile creation & editing
- Product management (create/edit/delete)
- Public `StorefrontPage`

**Backend (owned & initialized by Member 2 when backend setup begins):**
- `server/src/server.js`, `server/src/app.js`, `server/src/config/db.js`, auth middleware
- `Business` and `Product` models, routes, and controllers

---

## Member 3 — Nearby Discovery

**Frontend:** `client/src/features/discovery/`
- Discovery search, category filters, optional browser geolocation + manual area fallback
- Business result cards linking to Member 2's storefront via `businessId`

**Backend:**
- `discovery` routes, controllers, and query service in `server/`

---

## Member 4 — AI Marketing Assistant & Group Buying

**Frontend:**
- `client/src/features/marketing/` — AI marketing copy form & editable preview
- `client/src/features/groupBuying/` — group-buy listing, creation, joining, and progress tracker

**Backend:**
- `GroupBuy` model, `marketing` & `groupBuy` routes/controllers, and `aiMarketing.service.js` in `server/` (all LLM API keys stay strictly on the server)
