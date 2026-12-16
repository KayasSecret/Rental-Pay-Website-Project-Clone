<<<<<<< HEAD
# Rental Pay — Full-Stack Real Estate Rental Platform
=======
# 🏠🌈 Rental Pay – Website Clone (Frontend Project)

<p align="center">
  <img src="https://img.shields.io/badge/Project-Rental%20Pay%20Clone-orange?style=for-the-badge">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-blue?style=for-the-badge&logo=javascript">
  <img src="https://img.shields.io/badge/Framework-Bootstrap5-purple?style=for-the-badge&logo=bootstrap">
  <img src="https://img.shields.io/badge/Status-Responsive-green?style=for-the-badge">
  <img src="https://img.shields.io/badge/Team-College%20Project-red?style=for-the-badge">
</p>
>>>>>>> df3eebcc0a2fa0d1a0037408dfdb45699f3d5cb8

Rental Pay is a full-stack rental property discovery and management platform built with **HTML5, CSS3, Vanilla JavaScript** on the frontend and **Node.js, Express.js, Prisma ORM, MySQL, JWT, bcrypt, and Cloudinary** on the backend.

<<<<<<< HEAD
## Technology Stack
- **Frontend:** HTML5, CSS3 (Flexbox, Grid, CSS Variables), Vanilla JavaScript, Fetch API
- **Backend:** Node.js, Express.js
- **Database & ORM:** MySQL + Prisma ORM
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcryptjs`, `zod` validation, `express-rate-limit`, `cors`
- **Image Storage:** Multer + Cloudinary (with local `backend/uploads/` fallback when Cloudinary keys are unset)
=======
## 📌 About This Project

**Rental Pay – Website Clone** is a fully responsive frontend project created using **HTML, CSS, Bootstrap 5, and JavaScript**.  
It replicates the look and feel of the *RentalPay* platform, providing a clean user interface and smooth interaction on all devices. :contentReference[oaicite:4]{index=4}

🎯 **Goal:** Develop a modern landing webpage showcasing layout, design, and interactivity  
🎨 **Focus:** Responsive layout + intuitive navigation + JS components  
👩‍💻 **Type:** Frontend clone project  

> “Design first, functionality next! Build interfaces that delight users.” 🌟

## 🧠 Features

✔ Fully responsive layout  
✔ Modern navigation bar  
✔ Beautiful and clean UI  
✔ Bootstrap 5 styling  
✔ JavaScript interactivity  
✔ Fluid grid structure  
✔ Works on all screen sizes  
>>>>>>> df3eebcc0a2fa0d1a0037408dfdb45699f3d5cb8

## Features
- Role-based authentication (`ADMIN`, `OWNER`, `TENANT`) with hashed passwords and JWT tokens
- Property marketplace with search, location, price, BHK filters, sorting, and pagination
- Property image uploads (1 main image + up to 6 room images)
- Property details with direct enquiries and visit/booking requests
- Favorites saving for logged-in tenants
- Role-based dashboards for Admins (live MySQL stats, user/property management), Owners (listings, enquiries, booking approvals), and Tenants (favorites, enquiries, bookings)
- Community Support donation workflow

<<<<<<< HEAD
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
=======
## 🛠 Technologies Used

- 🧱 **HTML5** – Semantic structuring of content  
- 🎨 **CSS3** – Styling & responsive design  
- ⚡ **Bootstrap 5** – Grid, components & layouts  
- 💡 **JavaScript** – Interactive elements  

---

## 📂 Project Structure

```
Rental-Pay-Website-Project-Clone/
│
├── index.html       # HTML structure
├── style.css        # Styling & layout
├── app.js           # JS Interactivity
├── README.md        # Project documentation
└── Images/          # UI screenshots & assets
```

---

## 🤝 Team Contributors

This project was built by:

- 🧑‍💻 **Kayas Mishra**  
- 👩‍💻 **Sneha Goyal**  
- 🧑‍💻 **Ritik Gupta**  
- 👩‍💻 **Kajal Gupta**

---

## 💡 What I Learned

- Layout building with semantic HTML  
- Flexible styling using CSS & Bootstrap  
- Responsive design fundamentals  
- Basic DOM manipulation with JavaScript  
- Team collaboration & project structuring  

---

## 👨‍💻 About The Developer

**Kayas Mishra**  
🎓 MCA Student & Frontend Developer  
💻 Passionate about building responsive UI & modern web designs  

📩 Contact: kayasmishra29s@gmail.com

---

## ⭐ Support

If you liked this project, consider giving it a ⭐ on GitHub! ⭐

---

# 💪 Keep Designing. Keep Coding. 🚀✨
>>>>>>> df3eebcc0a2fa0d1a0037408dfdb45699f3d5cb8
