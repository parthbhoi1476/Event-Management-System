<div align="center">

# 🎟️ EventFlow — Event Management System

**Discover events. Manage experiences. Book tickets with ease.**

A full-stack web application that brings event discovery, event administration, ticket booking, and attendee management together in one platform.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)

[Overview](#-overview) · [Features](#-key-features) · [Architecture](#-system-architecture) · [Installation](#-getting-started) · [Documentation](#-project-documentation)

</div>

---

## 📌 Overview

EventFlow addresses the challenges of fragmented event listings, manual ticket registration, and administrative coordination. Attendees can discover events, view details, reserve tickets, and manage their bookings, while administrators can publish events and oversee platform activity.

This repository contains **two separate full-stack implementations**:

| Implementation | Stack | Location |
| --- | --- | --- |
| **EventFlow (MySQL)** | React, Vite, Node.js, Express.js, MySQL | [`eventflow-mern/`](./eventflow-mern) |
| **Next.js event platform** | Next.js App Router, React, MongoDB, Auth.js | [`event-management-site/`](./event-management-site) |

The React/Express/MySQL implementation is the focus of the accompanying academic project report. It uses a MERN-style JavaScript architecture with **MySQL in place of MongoDB**. The Next.js implementation provides a separate MongoDB-based architecture.

## 📸 Application Screenshots

Screenshots captured from the running React frontend using illustrative event records (not live booking data).

**Home page**

![EventFlow home page](./docs/screenshots/home.jpg)

**Event discovery**

![EventFlow event listing](./docs/screenshots/events.jpg)

## ✨ Key Features

### 👤 Attendee experience

- Register and sign in using email and password.
- Discover upcoming and recent events, browse categories, and view event details.
- Reserve tickets and view booking history.
- Cancel existing bookings.
- Manage a user profile.

### 🛠️ Event administration (React/Express/MySQL)

- Create, edit, and delete events through restricted admin routes.
- Configure venue/location, event date and time, ticket price, and capacity.
- Track available seats and check for duplicate reservations.
- Restore available seats when a booking is cancelled.
- Download booked tickets as PDF files using jsPDF.
- View administrative statistics and manage users, events, and bookings.

### 🌐 Next.js implementation

- Integrated frontend and backend using Next.js App Router and route handlers.
- Auth.js credential and Google OAuth providers.
- Event creation, editing, discovery, booking, and profile pages.
- MongoDB persistence and JWT-based sessions.
- Responsive layouts using Tailwind CSS, Framer Motion, and Lenis.

## 🏗️ System Architecture

### React + Express + MySQL

```mermaid
flowchart TD
    A["Attendee / Admin"] --> B["React + Vite UI"]
    B -->|"REST API / JWT"| C["Express.js / Node.js"]
    C --> D["Authentication middleware"]
    C --> E["Event, booking and admin routes"]
    D --> F[("MySQL")]
    E --> F
```

### Next.js + MongoDB

```mermaid
flowchart TD
    A["User"] --> B["Next.js App Router"]
    B --> C["Auth.js"]
    B --> D["API route handlers"]
    C --> E[("MongoDB")]
    D --> E
```

## 💻 Technology Stack

| Layer | React / Express version | Next.js version |
| --- | --- | --- |
| Frontend | React 18, Vite, React Router | Next.js 16, React 19 |
| Styling | Tailwind CSS 3, Framer Motion, Lenis | Tailwind CSS 4, Framer Motion, Lenis |
| Server | Node.js, Express 4 | Next.js API route handlers |
| Database | MySQL, mysql2 | MongoDB native driver |
| Authentication | JWT, bcryptjs | Auth.js / NextAuth v5, bcryptjs |
| Supporting tools | Axios, react-hook-form, jsPDF, SweetAlert2 | react-hook-form, SweetAlert2 |

## 📂 Repository Structure

```text
Event-Management-System/
├── eventflow-mern/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── api/             # Axios API client
│   │   │   ├── components/      # Reusable components & route guards
│   │   │   ├── context/         # Authentication context
│   │   │   └── pages/           # Event, booking, profile & admin screens
│   │   └── package.json
│   └── backend/
│       ├── config/              # MySQL connection pool
│       ├── middleware/          # Authentication middleware
│       ├── routes/              # REST API endpoints
│       ├── 15_tables_schema.sql  # Extended relational schema
│       ├── schema.sql           # Earlier basic schema
│       ├── server.js
│       └── package.json
├── event-management-site/
│   ├── public/
│   ├── src/
│   │   ├── app/                # Pages and API routes
│   │   ├── components/         # Shared UI components
│   │   ├── lib/                # MongoDB connection
│   │   └── auth.js
│   └── package.json
├── EventFlow_Project_Report.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Git and npm
- Node.js 22 LTS (recommended for both implementations)
- MySQL 8+ for the React/Express version, or MongoDB Atlas for the Next.js version

Clone the repository:

```bash
git clone https://github.com/parthbhoi1476/Event-Management-System.git
cd Event-Management-System
```

### Option A — Run EventFlow with React, Express and MySQL

**1. Initialize the database**

Import [`15_tables_schema.sql`](./eventflow-mern/backend/15_tables_schema.sql) into a fresh MySQL database using MySQL Workbench, or run the following from the repository root:

```bash
mysql -u root -p < eventflow-mern/backend/15_tables_schema.sql
```

The script creates the `eventmangment` database. Use the 15-table schema for the current booking API, which expects the `booking_date` column. The older `schema.sql` uses a different booking timestamp column.

**2. Set up and start the backend**

```bash
cd eventflow-mern/backend
npm ci
```

Copy [the backend environment template](./eventflow-mern/backend/.env.example) to `.env` inside `backend/` and fill in your local values:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASS=your_mysql_password
DB_NAME=eventmangment
JWT_SECRET=replace_with_a_long_random_secret
```

```bash
npm run dev
```

The API runs at **http://localhost:5000**. Visit its root endpoint to check server status.

**3. Set up and start the frontend**

Open a second terminal at the repository root:

```bash
cd eventflow-mern/frontend
npm ci
```

Copy [the frontend environment template](./eventflow-mern/frontend/.env.example) to `.env` inside `frontend/`:

```dotenv
VITE_API_BASE_URL=http://localhost:5000
```

```bash
npm run dev
```

Open **http://localhost:5173** (or the URL printed by Vite).

To try the admin dashboard locally, first register a test account, then assign its `role` to `admin` in your own development database. Sign in again to receive the updated role.

### Option B — Run the Next.js / MongoDB implementation

From the repository root:

```bash
cd event-management-site
npm ci
```

Copy [the Next.js environment template](./event-management-site/.env.example) to `.env.local`:

```dotenv
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
AUTH_SECRET=replace_with_a_long_random_secret
AUTH_GOOGLE_ID=your_google_oauth_client_id
AUTH_GOOGLE_SECRET=your_google_oauth_client_secret
```

The MongoDB connector in [`src/lib/mongodb.js`](./event-management-site/src/lib/mongodb.js) currently contains a fixed Atlas hostname. Replace it with your own Atlas cluster hostname for local development, and authorize your IP address in Atlas. The application uses the `eventFlowDB` database. Configure Google OAuth with the callback URL `http://localhost:3000/api/auth/callback/google` if you intend to use Google sign-in.

```bash
npm run dev
```

Open **http://localhost:3000**.

> Keep credentials and authentication secrets in local environment files. Never commit real passwords or tokens to the repository.

## 🔌 REST API Reference (Express version)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate and return a JWT |
| GET | `/api/events` | Browse events |
| GET | `/api/events/recent` | Fetch recent events |
| GET | `/api/events/:id` | View event details |
| POST | `/api/events` | Create an event (admin) |
| PUT / DELETE | `/api/events/:id` | Update or delete an event (admin) |
| GET | `/api/booking` | Retrieve booking records |
| POST | `/api/booking` | Reserve a ticket |
| DELETE | `/api/booking/:id` | Cancel a reservation |
| GET / PUT | `/api/users/:email` | Read or update profile details |
| GET | `/api/admin/stats` | Retrieve admin dashboard statistics |
| GET | `/api/admin/users`, `/api/admin/events`, `/api/admin/bookings` | Admin record management |

Routes requiring authentication accept a bearer token in the `Authorization` header.

## 🗄️ Database Design

The MySQL implementation includes an extended **15-table relational schema**:

| Area | Tables |
| --- | --- |
| Core | users, events, categories, venues |
| Event extensions | speakers, sponsors, coupons |
| Junction tables | event_categories, event_speakers, event_sponsors |
| Transactions and engagement | bookings, payments, tickets, waitlist, reviews |

The active application primarily uses users, events, and bookings. The additional tables are groundwork for expanding the platform, rather than evidence that all corresponding features are implemented.

The repository also includes SQL data scripts for database experimentation and demonstration.

See [the database ER diagram](./docs/database-design.md) for the table relationships and current implementation scope.

## 🧪 Development Commands

| Component | Development | Production / build |
| --- | --- | --- |
| Express backend | `npm run dev` | `npm start` |
| React frontend | `npm run dev` | `npm run build` |
| Next.js app | `npm run dev` | `npm run build`, then `npm start` |

### Automated checks

[![EventFlow CI](https://github.com/parthbhoi1476/Event-Management-System/actions/workflows/eventflow-ci.yml/badge.svg)](https://github.com/parthbhoi1476/Event-Management-System/actions/workflows/eventflow-ci.yml)

From `eventflow-mern/backend`, run `npm ci` then `npm test`. The HTTP test suite checks public routes, authentication, admin authorization, and account-level access for bookings and profiles using an isolated database stub. It does not require a live MySQL server. GitHub Actions also builds the React frontend on pushes to `main` and pull requests. The separate Next.js implementation is not covered by this workflow.

## 🔮 Future Enhancements

- Online payment gateway integration and automated receipts.
- QR-code ticket validation and venue check-in.
- Email confirmations and event reminders.
- Advanced organizer analytics and attendee insights.
- Waitlist, review, and coupon management features.
- Stronger resource-level authorization, transactional seat reservations, and automated integration tests before production use.

## 📚 Project Documentation

- [EventFlow project report](./EventFlow_Project_Report.md) — system analysis, architecture, database modeling, implementation, and deployment strategy.
- [MySQL relational schema](./eventflow-mern/backend/15_tables_schema.sql) — extended 15-table database design.
- [Next.js implementation documentation](./event-management-site/README.md) — additional details and original attribution.

## 👨‍💻 Developer

**Parth Bhoi** — Developer of EventFlow (React / Express / MySQL)

Computer Science Engineering Student, NMIMS MPSTME

[GitHub Profile](https://github.com/parthbhoi1476)

The Next.js implementation's [original README](./event-management-site/README.md) credits MD. Amdad Islam. The original attribution is retained.

---

<div align="center">

**If you find EventFlow useful, consider giving this repository a ⭐.**

</div>
