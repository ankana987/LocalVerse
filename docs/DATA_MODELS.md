# MongoDB Data Models

## Business

Business documents contain:

- `_id` (MongoDB ObjectId)
- `name` (required string)
- `category` (required string)
- `description` (string)
- `contact` (string; phone or email)
- `area` (required string)
- `address` (string)
- `ownerId` (string)
- `createdAt` and `updatedAt` (managed by Mongoose timestamps)

## Product

Product documents contain:

- `_id` (MongoDB ObjectId)
- `businessId` (required ObjectId reference to `Business`)
- `name` (required string)
- `description` (string)
- `price` (required non-negative number)
- `image` (string)
- `category` (string)
- `availability` (boolean, defaults to `true`)
- `createdAt` and `updatedAt` (managed by Mongoose timestamps)

## 3D Island Destination IDs

The 3D island uses stable IDs to identify its marketplace destinations. Keep these values unchanged when connecting navigation or feature modules:

| ID | Destination |
| --- | --- |
| `business-registration` | Business registration |
| `digital-storefront` | Digital storefront |
| `nearby-discovery` | Nearby discovery |
| `group-buying` | Group buying |
