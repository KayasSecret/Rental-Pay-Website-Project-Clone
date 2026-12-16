# Rental Pay — Project Structure

```text
Rental-Pay-Website-Project-Clone/
├── frontend/
│   ├── index.html                  # Homepage (Hero, Live Marketplace, Why Us, How It Works, Services)
│   ├── pages/
│   │   ├── about.html              # About Us & Team
│   │   ├── services.html           # Services & Community Support Donation
│   │   ├── properties.html         # Property Marketplace with search, filters, sort
│   │   ├── property-details.html   # Property gallery, specs, reviews, enquiry & visit booking
│   │   ├── add-property.html       # Owner/Admin property submission + image upload
│   │   ├── login.html              # Split-screen Sign In / Sign Up
│   │   ├── signup.html             # Dedicated Create Account page
│   │   └── dashboard.html          # Role-based Dashboard (ADMIN / OWNER / TENANT)
│   ├── css/
│   │   ├── style.css               # Design system variables, navbar, hero, cards, forms, footer
│   │   ├── properties.css          # Property details page styles
│   │   ├── auth.css                # Split-screen authentication styles
│   │   └── dashboard.css           # Dashboard tables & stat cards
│   ├── js/
│   │   ├── api.js                  # Centralized Fetch API client + JWT session helpers
│   │   ├── app.js                  # Global navbar, mobile menu, modals, donations
│   │   ├── auth.js                 # Login/Signup handlers & password visibility toggle
│   │   ├── properties.js           # Marketplace fetch, search/filter/sort, favorites
│   │   ├── property-details.js     # Details fetch, enquiry & booking submission, reviews
│   │   ├── add-property.js         # Multipart FormData property creation + image previews
│   │   └── dashboard.js            # Role-specific dashboard rendering & actions
│   └── assets/images/              # Static brand & property images
├── backend/
│   ├── config/
│   │   ├── database.js             # PrismaClient singleton
│   │   └── cloudinary.js           # Cloudinary v2 configuration
│   ├── controllers/                # Route handlers (auth, users, properties, enquiries, bookings, favorites, donations, admin)
│   ├── routes/                     # Express routers
│   ├── middleware/                 # JWT auth, RBAC roles, rate limiter, error handler
│   ├── services/
│   │   └── uploadService.js        # Multer validation + Cloudinary upload (with local /uploads fallback)
│   ├── prisma/
│   │   ├── schema.prisma           # MySQL relational schema
│   │   └── seed.js                 # Initial users & 6 properties seed script
│   ├── uploads/                    # Local fallback directory for image uploads
│   ├── server.js                   # Express app entry point (API + static frontend)
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── PROJECT_STRUCTURE.md
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_SCHEMA.md
├── .gitignore
└── README.md
```
