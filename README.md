# Poshak

A multivendor online clothing marketplace for Nepal where independent sellers can list products and fulfill orders, and customers can browse, shop, pay locally, and track deliveries.

## Tech Stack
- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Node.js, Express.js (REST API)
- **Database:** MongoDB (Mongoose)
- **Services:** Cloudinary (images), Khalti & eSewa (test payments), Nodemailer (emails)

## Project Structure
- `poshak-app` — Next.js frontend (customer, seller, and admin UI)
- `poshak-api` — Express.js backend (REST API, auth, orders, payments)

## Roles
- **Customer:** Browse, search, filter, cart/wishlist, checkout (COD, Khalti, eSewa), and order tracking.
- **Seller:** Apply for approval, manage products/variants/stock, fulfill order items, and view earnings.
- **Admin:** Approve/block sellers, manage categories/users/coupons, configure commission & shipping, and track payouts/reports.

## Getting Started
1. Set up environment variables (`.env`) in `poshak-api` and `poshak-app`.
2. Install dependencies and run the development servers in each folder.
3. From the repository root, run `npm run seed` to create the starter accounts and categories. Set `SEED_PASSWORD` in `poshak-api/.env` to choose their password; it defaults to `Test@123`.

Seeded accounts:
- `admin@test.com`
- `seller@test.com` (approved)
- `customer@test.com`
