# REST API Contracts

All endpoints use the `/api` base path. Successful responses use `{ "success": true, "data": ... }`; errors use `{ "success": false, "message": "...", "errors": ... }` when field validation details are available. Invalid IDs and payloads return `400`; missing resources return `404`.

## Health

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check that the API process is responding. |

## Businesses

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/businesses` | Create a business. |
| `GET` | `/api/businesses` | List businesses. |
| `GET` | `/api/businesses/:id` | Retrieve a business by ID. |
| `PUT` | `/api/businesses/:id` | Update a business by ID. |

Business creation requires `name`, `category`, and `area`. `description`, `contact`, `address`, and `ownerId` are optional. Updates accept any non-empty subset of these fields.

## Products

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/businesses/:businessId/products` | Create a product for a business. |
| `GET` | `/api/businesses/:businessId/products` | List products for a business. |
| `GET` | `/api/products/:id` | Retrieve a product by ID. |
| `PUT` | `/api/products/:id` | Update a product by ID. |
| `DELETE` | `/api/products/:id` | Delete a product by ID. |

Product creation requires `name` and numeric `price`; `description`, `image`, `category`, and `availability` are optional. `businessId` is provided in the route. Product updates accept a non-empty subset of the product fields except `businessId`.

## Discovery

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/discovery` | Retrieve discovery results. |

## AI Marketing

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/ai/marketing-copy` | Generate marketing copy. |

## Group Buying

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/group-buys` | Create a group buy. |
| `GET` | `/api/group-buys` | List group buys. |
| `POST` | `/api/group-buys/:id/join` | Join a group buy by ID. |

## 3D Island Integration

The `IslandScene` component is exported from `client/src/features/island3d/`. The parent app supplies its destinations and handles navigation through `onSelectLocation`:

```jsx
<IslandScene
  locations={ISLAND_LOCATIONS}
  activeLocationId={selectedLocationId}
  onSelectLocation={(locationId) => {
    // The parent app handles navigation or opens a panel.
  }}
/>
```

The `locations` prop defaults to `ISLAND_LOCATIONS`; `activeLocationId` is optional. The callback receives one of these stable IDs:

- `business-registration`
- `digital-storefront`
- `nearby-discovery`
- `group-buying`
