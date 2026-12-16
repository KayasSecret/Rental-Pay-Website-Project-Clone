# Rental Pay — MySQL Database Schema

Managed with **Prisma ORM** (`backend/prisma/schema.prisma`).

## Entities & Relationships

1. **`users`**
   - `id` (PK, Auto Increment), `full_name`, `email` (Unique), `phone`, `password_hash`, `role` (`ADMIN` | `OWNER` | `TENANT`), `created_at`
2. **`properties`**
   - `id` (PK), `owner_id` (FK -> `users.id` ON DELETE CASCADE), `title`, `description`, `address`, `city`, `state`, `property_type`, `bhk`, `floor`, `monthly_rent` (`DECIMAL(10,2)`), `available_from`, `status` (`AVAILABLE` | `PENDING` | `RENTED` | `REJECTED`), `created_at`
   - Indexes: `(city, status)`, `(monthly_rent)`, `(owner_id)`
3. **`property_images`**
   - `id` (PK), `property_id` (FK -> `properties.id` ON DELETE CASCADE), `image_url`, `public_id`, `image_type` (`MAIN` | `ROOM`), `created_at`
4. **`enquiries`**
   - `id` (PK), `property_id` (FK -> `properties.id`), `tenant_id` (FK -> `users.id`, nullable), `owner_id` (FK -> `users.id`), `visitor_name`, `visitor_email`, `visitor_phone`, `message`, `status` (`PENDING` | `RESPONDED` | `CLOSED`), `created_at`
5. **`favorites`**
   - `id` (PK), `user_id` (FK -> `users.id`), `property_id` (FK -> `properties.id`), `created_at`
   - Unique constraint: `(user_id, property_id)`
6. **`bookings`**
   - `id` (PK), `property_id` (FK -> `properties.id`), `tenant_id` (FK -> `users.id`), `booking_date`, `adults`, `children`, `profession`, `is_family`, `status` (`PENDING` | `APPROVED` | `REJECTED` | `CANCELLED`), `created_at`
7. **`donations`**
   - `id` (PK), `user_id` (FK -> `users.id`, nullable), `donor_name`, `amount` (`DECIMAL(10,2)`), `payment_reference` (Unique), `status` (`PENDING` | `COMPLETED` | `FAILED`), `created_at`
