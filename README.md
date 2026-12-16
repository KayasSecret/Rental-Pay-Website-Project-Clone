# Rental Pay — Full-Stack Real Estate Rental Platform

Rental Pay is a full-stack rental property discovery and management platform built with **HTML5, CSS3, Vanilla JavaScript** on the frontend and **Node.js, Express.js, Prisma ORM, MySQL, JWT, bcrypt, and Cloudinary** on the backend.

## Technology Stack
- **Frontend:** HTML5, CSS3 (Flexbox, Grid, CSS Variables), Vanilla JavaScript, Fetch API
- **Backend:** Node.js, Express.js
- **Database & ORM:** MySQL + Prisma ORM
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcryptjs`, `zod` validation, `express-rate-limit`, `cors`
- **Image Storage:** Multer + Cloudinary (with local `backend/uploads/` fallback when Cloudinary keys are unset)

## Features
- Role-based authentication (`ADMIN`, `OWNER`, `TENANT`) with hashed passwords and JWT tokens
- Property marketplace with search, location, price, BHK filters, sorting, and pagination
- Property image uploads (1 main image + up to 6 room images)
- Property details with direct enquiries and visit/booking requests
- Favorites saving for logged-in tenants
- Role-based dashboards for Admins (live MySQL stats, user/property management), Owners (listings, enquiries, booking approvals), and Tenants (favorites, enquiries, bookings)
- Community Support donation workflow

## Quick Start

### 1. Configure Environment
```powershell
cd backend
copy .env.example .env
```
Edit `backend/.env` and set your `DATABASE_URL` (MySQL credentials), `JWT_SECRET`, and optional Cloudinary credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).

### 2. Install Dependencies & Run Prisma Migrations
```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

### 3. Start the Full-Stack Server
```powershell
npm run dev
```
Open **http://localhost:5000** in your browser. The Express server serves both the `/api/*` endpoints and the `frontend/` static pages.

### Default Seed Accounts (Password: `Password@123`)
- **Admin:** `admin@rentalpay.com`
- **Owner:** `kayas@rentalpay.com`
- **Tenant:** `tenant@rentalpay.com`

## Documentation
- [Project Structure](docs/PROJECT_STRUCTURE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)

## Team (KRKS)
- **Kayas Mishra** — Frontend
- **Sneha Goyal** — Frontend
- **Ritik Gupta** — Backend
- **Kajal Gupta** — UI & Content
