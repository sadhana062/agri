This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## New Enhancements (June 2026)

We have enhanced the platform with a series of agricultural commerce features:

### 1. Farmer Product Management
* Added support for image uploads (backed by Cloudinary with automatic elegant Unsplash/base64 preview fallbacks).
* Added fields for Name, Category, Price/Quantity, Available Stock, and optional Description.
* Enabled Farmers to view, add, edit, and delete their own crop listings from a redesigned dashboard.

### 2. Marketplace Display Updates
* Marketplace product cards now dynamically render crop image thumbnails, available inventory size/unit, price per unit, categories, and the farmer's personal and farm name side-by-side.

### 3. Buyer Purchase Flow
* Added validations to prevent buyers from purchasing more quantity than is available.
* Reduced stock availability in the database atomically inside transactions.
* Logged transaction details in the new database tables.

### 4. Buyer Purchase History Page
* Added a new **Purchase History** page for Buyers.
* Displays product image, product name, quantity purchased, total amount paid, purchase date/time, and farmer details.
* Purchases are ordered in reverse chronological order (latest first).

### 5. Backend REST API Endpoints
* **Add Product**: `POST /api/products`
* **Update Product**: `PUT /api/products/[id]`
* **Delete Product**: `DELETE /api/products/[id]`
* **Get All Products**: `GET /api/products`
* **Get Farmer Products**: `GET /api/products/farmer`
* **Purchase Product**: `POST /api/purchases`
* **Get Buyer Purchase History**: `GET /api/purchases`
* **Upload Image**: `POST /api/upload`

