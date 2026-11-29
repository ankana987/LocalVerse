# REST API Contracts

All endpoints use the `/api` base path. Request and response payload details beyond the resource and operation are not specified yet.

## Businesses

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/businesses` | Create a business. |
| `GET` | `/api/businesses/:id` | Retrieve a business by ID. |
| `PUT` | `/api/businesses/:id` | Update a business by ID. |

## Products

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/businesses/:businessId/products` | Create a product for a business. |
| `GET` | `/api/businesses/:businessId/products` | List products for a business. |
| `GET` | `/api/products/:id` | Retrieve a product by ID. |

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
