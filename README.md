# EventFlow

[![EventFlow CI](https://github.com/parthbhoi1476/Event-Management-System/actions/workflows/eventflow-ci.yml/badge.svg)](https://github.com/parthbhoi1476/Event-Management-System/actions/workflows/eventflow-ci.yml) &nbsp; [Run locally](#getting-started) · [Database diagram](docs/database-design.md) · [API tests](eventflow-mern/backend/test/api.test.js) · [Project report](EventFlow_Project_Report.md)

**[Parth Bhoi](https://github.com/parthbhoi1476) · React, Express and MySQL implementation**

EventFlow lets attendees find an event, book a ticket and cancel a reservation. Organisers can publish events, set capacity and track bookings.

[![EventFlow home page with sample events](docs/screenshots/home.jpg)](docs/screenshots/home.jpg)

<details>
<summary>See the event discovery screen</summary>

![EventFlow event listing with sample records](docs/screenshots/events.jpg)

Both screenshots use illustrative event records.

</details>

## Follow a booking through the code

1. **Identify the attendee.** The [authentication middleware](eventflow-mern/backend/middleware/auth.js) verifies the token. The [booking routes](eventflow-mern/backend/routes/booking.routes.js) check the requested account against that identity.
2. **Reserve a seat.** The API checks availability and looks for an existing reservation before it inserts a booking and decreases the seat count.
3. **Cancel a booking.** The API checks ownership before deleting the reservation and returning the seat to the event.

The [HTTP tests](eventflow-mern/backend/test/api.test.js) cover cross-account access, invalid tokens and admin permissions with a database stub. The current implementation updates bookings and seat counts in separate queries. A database transaction and concurrent booking tests are the next steps for handling two people requesting the last seat.

## Choose an implementation

| Application | Stack | Source |
| --- | --- | --- |
| **EventFlow** · covered by the project report and CI | React, Vite, Express, MySQL | [Frontend](eventflow-mern/frontend) · [Backend](eventflow-mern/backend) |
| **Separate Next.js application** · original credit to MD. Amdad Islam | Next.js App Router, MongoDB, Auth.js | [Source and attribution](event-management-site/README.md) |

## Key Features

### Attendee experience

- Register and sign in using email and password.
- Discover upcoming and recent events, browse categories, and view event details.
- Reserve tickets and view booking history.
- Cancel existing bookings.
- Download booked tickets as PDF files using jsPDF.
- Manage a user profile.

### Event administration (React/Express/MySQL)

- Create, edit, and delete events through restricted admin routes.
- Configure venue/location, event date and time, ticket price, and capacity.
- Track available seats and check for duplicate reservations.
- Restore available seats when a booking is cancelled.
- View administrative statistics and manage users, events, and bookings.

### Next.js implementation

- Integrated frontend and backend using Next.js App Router and route handlers.
- Auth.js credential and Google OAuth providers.
- Event creation, editing, discovery, booking, and profile pages.
- MongoDB persistence and JWT-based sessions.
- Responsive layouts using Tailwind CSS, Framer Motion, and Lenis.

## System Architecture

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

## Technology Stack

| Layer | React / Express version | Next.js version |
| --- | --- | --- |
| Frontend | React 18, Vite, React Router | Next.js 16, React 19 |
| Styling | Tailwind CSS 3, Framer Motion, Lenis | Tailwind CSS 4, Framer Motion, Lenis |
| Server | Node.js, Express 4 | Next.js API route handlers |
| Database | MySQL, mysql2 | MongoDB native driver |
| Authentication | JWT, bcryptjs | Auth.js / NextAuth v5, bcryptjs |
| Supporting tools | Axios, react-hook-form, jsPDF, SweetAlert2 | react-hook-form, SweetAlert2 |

## Repository Structure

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

## Getting Started

### Prerequisites

- Git and npm
- Node.js 22 LTS (recommended for both implementations)
- MySQL 8+ for the React/Express version, or MongoDB Atlas for the Next.js version

Clone the repository with Git.

```bash
git clone https://github.com/parthbhoi1476/Event-Management-System.git
cd Event-Management-System
```

### Option A — Run EventFlow with React, Express and MySQL

**1. Initialize the database**

Import [`15_tables_schema.sql`](./eventflow-mern/backend/15_tables_schema.sql) into a fresh MySQL database using MySQL Workbench, or use the MySQL client from the repository root.

```bash
mysql -u root -p < eventflow-mern/backend/15_tables_schema.sql
```

The script creates the `eventmangment` database. Use the 15-table schema for the current booking API, which expects the `booking_date` column. The older `schema.sql` uses a different booking timestamp column.

**2. Set up and start the backend**

```bash
cd eventflow-mern/backend
npm ci
```

Copy [the backend environment template](./eventflow-mern/backend/.env.example) to `.env` inside `backend/` and fill in your local values.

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

Copy [the frontend environment template](./eventflow-mern/frontend/.env.example) to `.env` inside `frontend/`.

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

Copy [the Next.js environment template](./event-management-site/.env.example) to `.env.local`.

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

## REST API Reference (Express version)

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

## Database Design

The MySQL implementation includes an extended **15-table relational schema**.

| Area | Tables |
| --- | --- |
| Core | users, events, categories, venues |
| Event extensions | speakers, sponsors, coupons |
| Junction tables | event_categories, event_speakers, event_sponsors |
| Transactions and engagement | bookings, payments, tickets, waitlist, reviews |

The active application primarily uses users, events, and bookings. The other tables support planned features such as waitlists and reviews.

The repository also includes SQL data scripts for database experimentation and demonstration.

See [the database ER diagram](./docs/database-design.md) for the table relationships and current implementation scope.

## Development Commands

| Component | Development | Production / build |
| --- | --- | --- |
| Express backend | `npm run dev` | `npm start` |
| React frontend | `npm run dev` | `npm run build` |
| Next.js app | `npm run dev` | `npm run build`, then `npm start` |

### Automated checks

From `eventflow-mern/backend`, run `npm ci` then `npm test`. The HTTP test suite checks public routes, authentication, admin authorization, and account-level access for bookings and profiles using an isolated database stub. It does not require a live MySQL server. GitHub Actions also builds the React frontend on pushes to `main` and pull requests. The workflow covers only the React and Express application.

## Future Enhancements

- Online payment gateway integration and automated receipts.
- QR-code ticket validation and venue check-in.
- Email confirmations and event reminders.
- Advanced organizer analytics and attendee insights.
- Waitlist, review, and coupon management features.
- Stronger resource-level authorization, transactional seat reservations, and automated integration tests before production use.

## Project Documentation

- [EventFlow project report](./EventFlow_Project_Report.md) — system analysis, architecture, database modeling, implementation, and deployment strategy.
- [MySQL relational schema](./eventflow-mern/backend/15_tables_schema.sql) — extended 15-table database design.
- [Next.js implementation documentation](./event-management-site/README.md) — additional details and original attribution.

## Developer

**Parth Bhoi** — Developer of EventFlow (React / Express / MySQL)

Computer Science Engineering Student, NMIMS MPSTME

[GitHub Profile](https://github.com/parthbhoi1476)

The Next.js implementation's [original README](./event-management-site/README.md) credits MD. Amdad Islam. The original attribution is retained.
