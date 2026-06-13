# Shubh Holidays — Full-Stack Travel Agency Website

A production-ready MERN stack website for **Shubh Holidays**, an independent travel agency based in Vadodara, Gujarat.

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Routing | React Router v7 |
| Styling | Vanilla CSS + CSS Variables |
| Icons | Lucide React |
| Backend | Express.js + Node.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |

## 📁 Project Structure

```
Subh Holidays/
├── client/                  # React + Vite frontend
│   ├── public/              # Static assets (logo)
│   ├── src/
│   │   ├── components/      # Shared UI components
│   │   ├── context/         # React Context (Auth)
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Route-level pages
│   │   │   └── admin/       # Admin dashboard pages
│   │   ├── styles/          # CSS design system
│   │   ├── utils/           # API helpers
│   │   ├── App.jsx          # Main app with routing
│   │   └── main.jsx         # Entry point
│   └── package.json
│
├── server/                  # Express + MongoDB backend
│   ├── config/              # Database connection
│   ├── controllers/         # Route handlers
│   ├── middleware/           # Auth & upload middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── seeds/               # Database seeder
│   ├── server.js            # Entry point
│   └── package.json
│
├── .env.example             # Environment variable template
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org)
- **MongoDB** — Local install or [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier)

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment

```bash
# Copy env template
cp server/.env.example server/.env

# Edit server/.env with your MongoDB URI and JWT secret
```

**server/.env:**
```
MONGODB_URI=mongodb://localhost:27017/subh-holidays
JWT_SECRET=your-secret-key-change-this
PORT=5000
NODE_ENV=development
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

This creates:
- **10 sample holiday packages** (Goa, Kashmir, Kerala, Rajasthan, etc.)
- **Default admin user**: `admin@subhholidays.com` / `admin123`

### 4. Run Development Servers

```bash
# Terminal 1: Backend API
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Admin Dashboard**: http://localhost:5173/admin/login

## 🔐 Admin Access

| Field | Value |
|-------|-------|
| URL | `/admin/login` |
| Email | `admin@subhholidays.com` |
| Password | `admin123` |

**⚠️ Change the default password in production!**

## 📋 Features

### Client Side
- ✅ Home page with hero, featured packages, services, testimonials, CTA
- ✅ Packages listing with search, category filter, sort
- ✅ Package detail page with image gallery, pricing, quote button
- ✅ Services page (7 services)
- ✅ About page with company story & values
- ✅ Contact page with form & info
- ✅ Quote request modal
- ✅ WhatsApp floating button
- ✅ Fully responsive design
- ✅ SEO meta tags

### Admin Dashboard
- ✅ JWT-based authentication
- ✅ Dashboard with stats overview
- ✅ Package CRUD (Create, Read, Update, Delete)
- ✅ Toggle package active/inactive
- ✅ Mark packages as featured
- ✅ Customer inquiry management
- ✅ Inquiry status workflow (New → Contacted → Closed)
- ✅ WhatsApp reply to customers from admin

## 🔌 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/packages` | List active packages (with filters) |
| GET | `/api/packages/:id` | Get single package |
| POST | `/api/inquiries` | Submit inquiry/quote |

### Protected (JWT required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/packages/admin/all` | All packages |
| POST | `/api/packages` | Create package |
| PUT | `/api/packages/:id` | Update package |
| DELETE | `/api/packages/:id` | Delete package |
| PATCH | `/api/packages/:id/toggle` | Toggle active |
| GET | `/api/inquiries` | List inquiries |
| PATCH | `/api/inquiries/:id/status` | Update status |
| DELETE | `/api/inquiries/:id` | Delete inquiry |

## 🏭 Production Build

```bash
# Build frontend
cd client
npm run build

# The dist/ folder will be served by Express in production
# Set NODE_ENV=production in server/.env
cd ../server
npm start
```

## 🤖 Continuation Guide (For Another AI Agent)

If you need another AI agent to continue this project:

### Architecture
- **Frontend**: React SPA with React Router. All pages are in `client/src/pages/`. Components in `client/src/components/`.
- **Backend**: Express REST API. Business logic in `server/controllers/`, routes in `server/routes/`.
- **Auth**: JWT tokens stored in localStorage (`sh_token` key). AuthContext handles state.
- **Design System**: All CSS variables in `client/src/styles/variables.css`. Component styles in `components.css`.

### Possible Enhancements
1. **Image uploads** — Integrate Cloudinary for real image uploads instead of URL input
2. **Email notifications** — Nodemailer for inquiry confirmations
3. **Payment integration** — Razorpay for online booking payments
4. **User accounts** — Customer login to track bookings
5. **Blog/Travel guides** — Content marketing section
6. **Multi-language** — Hindi/Gujarati language support
7. **Analytics** — Google Analytics integration
8. **Progressive Web App** — Offline support
9. **Server-side rendering** — Migrate to Next.js for better SEO

### Key Files to Know
- `client/src/App.jsx` — All route definitions
- `client/src/utils/api.js` — API client with auth headers
- `client/src/styles/variables.css` — All design tokens
- `server/server.js` — Express app configuration
- `server/models/` — Database schemas
- `server/seeds/seed.js` — Sample data

---

**Built with ❤️ for Shubh Holidays**
*Let's let Music Fill The Air & Joy Fill Our Hearts*
