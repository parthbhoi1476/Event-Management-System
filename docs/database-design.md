# EventFlow database design

The React / Express implementation uses the MySQL schema in [15_tables_schema.sql](../eventflow-mern/backend/15_tables_schema.sql). The main API currently reads and writes users, events and bookings. The wider schema supports future extensions; those extensions are not all implemented in the application.

```mermaid
erDiagram
    VENUES o|--o{ EVENTS : hosts
    EVENTS ||--o{ BOOKINGS : receives
    COUPONS o|--o{ BOOKINGS : discounts
    BOOKINGS ||--o{ PAYMENTS : records
    BOOKINGS ||--o{ TICKETS : issues
    EVENTS ||--o{ EVENT_CATEGORIES : classified_by
    CATEGORIES ||--o{ EVENT_CATEGORIES : links
    EVENTS ||--o{ EVENT_SPEAKERS : features
    SPEAKERS ||--o{ EVENT_SPEAKERS : links
    EVENTS ||--o{ EVENT_SPONSORS : sponsored_by
    SPONSORS ||--o{ EVENT_SPONSORS : links
    EVENTS ||--o{ WAITLIST : queues
    EVENTS ||--o{ REVIEWS : receives
    USERS ||..o{ BOOKINGS : logical_email_reference
    USERS ||..o{ EVENTS : logical_owner_email_reference
    USERS ||..o{ WAITLIST : logical_email_reference
    USERS ||..o{ REVIEWS : logical_email_reference
```

Solid relationships indicate foreign keys declared in the SQL schema. Dotted user relationships are logical email references without an enforced foreign key. The composite unique key on bookings (user_email, event_id) prevents duplicate reservations for the same account and event.

## Local setup

Create a fresh MySQL database using the SQL file linked above. Copy the backend environment template to `.env`, configure a database user with access to the schema, and never publish real credentials.

For a production rollout, use transactional seat updates, review all authorization and input-validation paths, enforce referential integrity where appropriate, and run real-database integration tests. The CI HTTP suite isolates SQL calls with a test stub and does not prove database concurrency or migrations.
