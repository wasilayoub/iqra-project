# 🌟 ZARIYA Foundation — Youth NGO Web Application

A full-stack, responsive, and dynamic web platform and administrative management portal built for **ZARIYA (The Unseen Hands)** — a youth-led social impact organization and NGO.

---

## 📑 Table of Contents
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Quick Start Guide (How to Run)](#-quick-start-guide-how-to-run)
  - [Prerequisites](#prerequisites)
  - [1. Backend Setup & Run](#1-backend-setup--run)
  - [2. Frontend Setup & Run](#2-frontend-setup--run)
- [🔐 Admin Panel & Default Credentials](#-admin-panel--default-credentials)
- [📂 Project Structure](#-project-structure)
- [⚙️ Useful Scripts & Commands](#️-useful-scripts--commands)
- [📸 Media & File Uploads](#-media--file-uploads)

---

## ✨ Key Features

- **🏛️ 3 Founders Spotlight**: Interactive leadership section detailing credentials, origin story, foundation vision, message to youth, direct phone line, and Instagram profile.
- **👥 3-Tier Team Directory**: Dedicated filtering for **Core Members**, **Executive Members**, and **Volunteers** with social links.
- **💰 Donation & Impact Platform**: Indian Rupee (**₹ / INR**) donation tiers, custom amount inputs, and direct UPI / Bank Transfer details.
- **📸 Dynamic Gallery & Lightbox**: Interactive albums with full-screen lightbox viewing and category filters.
- **📰 News, Blog & Announcements**: Rich article reader with categories and summaries.
- **📋 Volunteer & Membership Application**: Online submission forms with direct admin review workflows.
- **🛠️ Comprehensive Admin Console**: Real-time management for:
  - Organization settings (Logo, Contact, Socials, UPI/Bank)
  - 3 Founders profiles, phone numbers, and Instagram handles
  - Team members & categories
  - Projects, campaigns & metrics
  - Events & RSVPs
  - Volunteer & membership applications
  - News & blog articles
  - Photo gallery albums

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, React Router v7, Lucide Icons, Axios |
| **Backend** | Node.js, Express 5, TypeScript, tsx (dev watcher) |
| **Database** | SQLite (`better-sqlite3`) with automated schema migrations & seeders |
| **Security & Auth** | JWT (JSON Web Tokens), Bcrypt password hashing, CORS |
| **File Storage** | Multer (local disk storage under `server/uploads/`) |

---

## 🚀 Quick Start Guide (How to Run)

### Prerequisites
Make sure you have installed on your computer:
- **Node.js** (v18.x or higher recommended) — [Download Node.js](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

---

### Step-by-Step Instructions

To run the full application, you need to open **two terminal tabs/windows**:

#### 1. Backend Setup & Run

Open your first terminal and navigate to the project directory:

```bash
# 1. Navigate to the server folder
cd server

# 2. Install backend dependencies (only needed once)
npm install

# 3. Start the backend development server
npm run dev
```

> 🟢 **Backend will start at:** `http://localhost:5001`  
> Database (`database.sqlite`) will automatically create and seed all initial data upon startup.

---

#### 2. Frontend Setup & Run

Open a **second terminal tab/window**:

```bash
# 1. Navigate to the client folder
cd client

# 2. Install frontend dependencies (only needed once)
npm install

# 3. Start the Vite development server
npm run dev
```

> 🌐 **Frontend will start at:** `http://localhost:5173` (or `http://localhost:5174` / `http://localhost:5175` depending on port availability).  
> Open the displayed URL in your web browser.

---

## 🔐 Admin Panel & Default Credentials

You can access the administrative back-office to manage all website content, team profiles, and applications:

- **Admin Login URL:** `http://localhost:5173/admin` (or `http://localhost:5173/login`)
- **Default Email:** `admin@zariya.org`
- **Default Password:** `admin123`

*(You can change these credentials or add new admins inside the Admin Panel under Settings / Admins).*

---

## 📂 Project Structure

```text
Iqra_project/
├── README.md               # Startup & documentation guide
├── database.sqlite         # SQLite database storage
├── server/                 # Express backend API
│   ├── src/
│   │   ├── db.ts           # SQLite connection, schema & seed data
│   │   ├── routes/
│   │   │   └── api.ts      # REST API endpoints
│   │   ├── middleware/
│   │   │   ├── auth.ts     # JWT authentication middleware
│   │   │   └── upload.ts   # Multer file upload handler
│   │   ├── types.ts        # TypeScript interfaces
│   │   └── server.ts       # Express server initialization
│   ├── uploads/            # Uploaded photos & avatars
│   └── package.json
└── client/                 # React 19 + Vite Frontend
    ├── public/
    │   ├── logo.jpg        # Organization brand logo
    │   └── favicon.svg
    ├── src/
    │   ├── components/     # Navbar, Footer, TeamCard, SocialIcons, etc.
    │   ├── pages/          # Home, About, Founder, Team, Donate, Contact, etc.
    │   │   └── admin/      # Admin dashboard and management views
    │   ├── services/
    │   │   └── api.ts      # Axios API client functions
    │   ├── types.ts        # Frontend type definitions
    │   ├── App.tsx         # Routing configuration
    │   └── main.tsx        # React entrypoint
    ├── vite.config.ts      # Vite configuration & backend proxy
    └── package.json
```

---

## ⚙️ Useful Scripts & Commands

### Backend (`/server`)
- `npm run dev` — Run server in development mode with auto-reload (`tsx watch`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm run start` — Run production compiled server

### Frontend (`/client`)
- `npm run dev` — Start Vite local dev server with Hot Module Replacement (HMR)
- `npm run build` — Build production distribution bundle in `client/dist/`
- `npm run preview` — Locally preview the production build

---

## 📸 Media & File Uploads

- Any profile photo or banner uploaded via the Admin Panel is saved in `server/uploads/`.
- Files are served statically via `http://localhost:5001/uploads/<filename>` and proxied by Vite in the frontend.
- All team cards and founder cards have built-in graceful fallback image error handling if an external image link fails.

---

## 🤝 Support & Contribution
For inquiries or customization requests, reach out to the ZARIYA development and administrative team.
