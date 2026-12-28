# Tumbi Kidswear

A playful, animated kidswear storefront built with Next.js 16 (App Router, Cache Components). Customers browse products and send their order as a WhatsApp enquiry. Payment, delivery and tracking happen on WhatsApp, outside the website.

Data lives in **MongoDB** and product images in **Cloudinary**, so the app runs on any Node host, including serverless platforms like Vercel.

## Features

- **Storefront:** Home, Products (filter, search, sort), Product details, About, Contact, My Orders.
- **WhatsApp ordering:** add items to the bag, or enquire on a single product. Each enquiry is saved with a reference number (for example `TMB-4K7Q2C`) and opens WhatsApp with the message already filled in.
- **My Orders:** customers see their past enquiries, with the live status set by the owner.
- **Admin panel (`/admin`):**
  - dashboard
  - full product CRUD with image upload to Cloudinary
  - enquiry management (status, private notes, WhatsApp reply)
  - contact messages
  - store details (WhatsApp number, phone, email, address, socials, announcement bar)
- **SEO:**
  - server-rendered and prerendered pages
  - per-page metadata and canonical URLs
  - JSON-LD (store, products, breadcrumbs, FAQ)
  - sitemap, robots and manifest
  - generated Open Graph images

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in MongoDB + Cloudinary values
npm run dev
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin. In development the password defaults to `tumbi-admin` if `ADMIN_PASSWORD` isn't set.

On first connection the app creates its collections and indexes, and seeds sample products and store details once. Delete or edit them from the admin panel.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical URLs, sitemap and OG tags |
| `MONGODB_URI` | MongoDB connection string (**required**) |
| `MONGODB_DB` | Database name (default `tumbi`) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (**required** for uploads) |
| `CLOUDINARY_API_KEY` | Cloudinary API key (**required** for uploads) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (**required** for uploads) |
| `CLOUDINARY_FOLDER` | Upload folder (default `tumbi/products`) |
| `ADMIN_PASSWORD` | Admin password (**required in production**) |
| `SESSION_SECRET` | 32+ char random string for signing the admin cookie (**required in production**) |

## Deployment

1. **MongoDB Atlas → Network Access:** allow your host's IP. Vercel and most serverless hosts use changing IPs, so add `0.0.0.0/0`; the database is still protected by its username and password.
2. Add every variable above to your host's environment settings. Set `NEXT_PUBLIC_SITE_URL` to the real domain, and use a strong `ADMIN_PASSWORD` and `SESSION_SECRET`.
3. Build and start: on Vercel just import the repo. Anywhere else, run `npm run build && npm start`.

The build prerenders the storefront from the database, so the build environment needs the MongoDB variables too. Pages are cached and refresh instantly whenever you save something in the admin panel.
