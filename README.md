# TUSHA.FX — Creative Video Editor & Motion Designer Portfolio

A production-grade full-stack spatial liquid glass portfolio web application built with **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Node.js / Express**, **Prisma ORM**, and **SQLite / PostgreSQL**.

---

## 🎨 Visual Design Direction: Spatial Liquid Glass UI
- **Palette & Surfaces**: Bright Studio White (`#FFFFFF`) and Soft Alabaster Light-Grey (`#F8F9FD`) canvas, deep Obsidian Black (`#0B0D12`) typography, frosted glass panels with specular top border highlights (`backdrop-filter: blur(24px) saturate(190%)`), and subtle Royal Violet (`#7C3AED`) + Electric Blue (`#2563EB` / `#0EA5E9`) ambient gradient orbs.
- **Ergonomics**: Native iOS Dynamic Island-safe frosted header, bottom floating tab bar with safe-area padding (`env(safe-area-inset-bottom)`), and 44px+ touch targets.

---

## ⚡ Full-Stack Architecture & Features

### 1. Database & Persistence Layer (Prisma ORM)
- Models created and mapped:
  - `admins`: ID, email, bcrypt password hash, role (`admin`), name, timestamp.
  - `categories`: ID, name, slug, sort_order, is_active (pre-seeded with all 8 categories).
  - `projects`: ID, title, slug, category_id, description, client_name, duration, video_url, thumbnail_url, tools_used, is_featured, sort_order, file_ids, aspect_ratio, fps, resolution, tags.
  - `enquiries`: ID, name, email, phone, project_type, budget, message, status (`new`, `in_review`, `replied`, `archived`), admin_notes, timestamps.
  - `site_settings`: Hero copy, showreel URL, bio text, services JSON, pricing JSON, testimonials JSON, contact email, contact phone, social channels.

### 2. RESTful API Endpoints
All endpoints include Zod validation, rate limiting, and HTTP error handling:
- **Public Endpoints**:
  - `GET /api/portfolio`: Filter by category (`?category=`), returns featured showreel and active projects.
  - `GET /api/portfolio/:slugOrId`: Returns single project details.
  - `GET /api/categories`: Returns all active categories with project counts.
  - `GET /api/site-content`: Returns dynamic hero, services, pricing, testimonials, and contact settings.
  - `POST /api/enquiries`: Rate-limited client inquiry submission, saves to database and triggers notifications.
- **Protected Admin Endpoints (JWT / HttpOnly Cookie Middleware)**:
  - `POST /api/auth/login`: Authenticates admin and sets secure `tusha_token` cookie.
  - `POST /api/auth/logout`: Clears session cookie.
  - `GET /api/auth/me`: Verifies active admin session.
  - `POST /api/admin/projects`: Creates a new portfolio project.
  - `PUT /api/admin/projects/:id`: Updates an existing project.
  - `DELETE /api/admin/projects/:id`: Deletes a project.
  - `GET /api/admin/enquiries`: Lists enquiries with status filtering (`?status=new|in_review|replied`).
  - `PATCH /api/admin/enquiries/:id`: Updates enquiry status and admin notes.
  - `DELETE /api/admin/enquiries/:id`: Deletes an enquiry.
  - `PUT /api/admin/site-content`: Updates global site copy and configurations.
  - `POST /api/admin/upload`: Secure multipart media upload for videos and thumbnails with automatic local/CDN fallback.

### 3. Media Storage Engine
- Handles high-resolution thumbnails and video reels (up to 150MB).
- Stores locally in `/uploads/thumbnails` & `/uploads/videos`, served via `/uploads/*`.
- Configured for zero-code Cloudinary streaming when credentials are provided in `.env`.

### 4. Admin Control Center
- Accessible via the **Admin Portal** button in the footer or keyboard shortcut `Ctrl+Shift+A`.
- Seeded default admin account:
  - **Email**: `badgujartushar190@gmail.com`
  - **Password**: `Tusha@FX2026!Secure`

---

## 🛠️ Getting Started & Scripts

### 1. Environment Setup
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 2. Database Initialization & Seeding
```bash
# Push schema to SQLite database (creates dev.db)
npm run prisma:push

# Generate Prisma Client
npm run prisma:generate

# Seed 8 categories, 25 projects, default admin & site settings
npm run seed
```

### 3. Run Development Servers (Concurrent Backend + Frontend)
```bash
# Runs Express on port 5000 and Vite on port 3000 simultaneously
npm run dev
```
* **Frontend**: `http://localhost:3000`
* **Backend API**: `http://localhost:5000/api`
* **Health Check**: `http://localhost:5000/api/health`

### 4. Production Build
```bash
npm run build
```
