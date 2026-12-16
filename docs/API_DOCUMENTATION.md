# Rental Pay — API Documentation

Base URL: `/api` (e.g. `http://localhost:5000/api`)

Protected endpoints require `Authorization: Bearer <jwt_token>`.

## 1. Health
- **GET `/api/health`** — Public. Returns `{ status: "ok", service: "Rental Pay API", timestamp }`.

## 2. Authentication (`/api/auth`)
- **POST `/api/auth/register`** — Public (rate-limited). Body: `{ full_name, email, phone?, password, role?: "TENANT" | "OWNER" }`. Returns `201` `{ token, user }`. Errors: `400`, `409` (duplicate email).
- **POST `/api/auth/login`** — Public (rate-limited). Body: `{ email, password }`. Returns `200` `{ token, user }`. Errors: `401` (invalid credentials).
- **GET `/api/auth/me`** — Protected. Returns `200` `{ user }`.
- **POST `/api/auth/logout`** — Public. Returns `200` `{ message }`.

## 3. Users (`/api/users`)
- **GET `/api/users/profile`** — Protected. Returns current user profile.
- **PUT `/api/users/profile`** — Protected. Body: `{ full_name?, phone? }`.

## 4. Properties (`/api/properties`)
- **GET `/api/properties`** — Public (optional auth for `is_favorite`). Query params: `search`, `location`, `minPrice`, `maxPrice`, `bhk`, `property_type`, `status`, `sort` (`latest` | `price-asc` | `price-desc`), `page`, `limit`, `ownerOnly`.
- **GET `/api/properties/:id`** — Public. Returns `{ property }` with images and owner summary. Errors: `400`, `404`.
- **POST `/api/properties`** — Protected (`OWNER`, `ADMIN`). `multipart/form-data` with fields (`title`, `address`, `city`, `property_type`, `bhk`, `floor`, `monthly_rent`, `available_from`, `description`) and files (`house_img` max 1, `room_img` max 6).
- **PUT `/api/properties/:id`** — Protected (`OWNER` of property or `ADMIN`). Updates property fields.
- **DELETE `/api/properties/:id`** — Protected (`OWNER` of property or `ADMIN`). Deletes property and associated images.

## 5. Enquiries (`/api/enquiries`)
- **POST `/api/enquiries`** — Public / Optional Auth. Body: `{ property_id, visitor_name?, visitor_email?, visitor_phone?, message }`.
- **GET `/api/enquiries/mine`** — Protected. Lists tenant's sent enquiries.
- **GET `/api/enquiries/owner`** — Protected (`OWNER`, `ADMIN`). Lists enquiries for owner's properties.
- **PATCH `/api/enquiries/:id/status`** — Protected (`OWNER`, `ADMIN`). Body: `{ status: "PENDING" | "RESPONDED" | "CLOSED" }`.

## 6. Bookings (`/api/bookings`)
- **POST `/api/bookings`** — Protected. Body: `{ property_id, booking_date, adults?, children?, profession?, is_family? }`.
- **GET `/api/bookings/mine`** — Protected. Lists tenant's visit/booking requests.
- **GET `/api/bookings/owner`** — Protected (`OWNER`, `ADMIN`). Lists booking requests for owner's properties.
- **PATCH `/api/bookings/:id/status`** — Protected (`OWNER`/`ADMIN` for `APPROVED`/`REJECTED`, `TENANT` for `CANCELLED`).

## 7. Favorites (`/api/favorites`)
- **GET `/api/favorites`** — Protected. Lists saved properties.
- **POST `/api/favorites/:propertyId`** — Protected. Toggles favorite status (`{ is_favorite: boolean }`).

## 8. Donations (`/api/donations`)
- **GET `/api/donations`** — Public. Lists recent community donations.
- **POST `/api/donations`** — Public / Optional Auth. Body: `{ donor_name?, amount }`.

## 9. Admin (`/api/admin`)
All routes require `ADMIN` role:
- **GET `/api/admin/stats`** — Returns real-time counts (`totalUsers`, `totalProperties`, `availableProperties`, `pendingProperties`, `totalEnquiries`, `totalBookings`) and recent activity.
- **GET `/api/admin/users`** — Lists all users.
- **PATCH `/api/admin/users/:id/role`** — Updates user role (`ADMIN` | `OWNER` | `TENANT`).
- **GET `/api/admin/properties`** — Lists all properties.
- **PATCH `/api/admin/properties/:id/status`** — Updates property status (`AVAILABLE` | `PENDING` | `RENTED` | `REJECTED`).
