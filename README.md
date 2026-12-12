# Singair Mobile Zone

Mobile phones and accessories e-commerce store built with Next.js App Router,
Tailwind CSS, MongoDB, and Mongoose. This repository already contains an
application; these instructions cover its initial local setup.

## Requirements

- Node.js 18.18 or newer (Node.js 20 LTS recommended)
- npm
- A MongoDB database (local or MongoDB Atlas)

## Local setup

1. Open a terminal in this project directory.
2. Install dependencies:

   ```powershell
   npm install
   ```

3. Copy `.env.example` to `.env.local` and set the values for your environment.
   At minimum, configure `MONGODB_URI` and a unique, random `JWT_SECRET`.
4. Start the development server:

   ```powershell
   npm run dev
   ```

5. Visit <http://localhost:3000>.

Run a production build locally with:

```powershell
npm run build
npm run start
```

## Current project choices

- Store name: Singair Mobile Zone
- Backend: MongoDB/Mongoose (the repository's existing data models and API
  routes use MongoDB)
- UI theme: existing chocolate-brown and cream Tailwind palette
- Currency and storefront content: currently implemented in the existing app;
  localization and BDT consistency are handled in the storefront phase

Keep `.env.local` private and never commit real credentials. The example file
contains placeholders only. Before production, replace any development-only
authentication configuration with environment-based credentials and rotate
secrets. In particular, the existing admin login contains hard-coded
credentials; do not expose this app to production until those are removed.