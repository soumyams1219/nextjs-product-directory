# Product Directory

A Next.js App Router + TypeScript + Tailwind CSS product directory that fetches catalog data from [DummyJSON](https://dummyjson.com/products) on the server and provides client-side search, category filtering, and sorting.

## Live Demo & Screenshot

- **Github Link:** `https://github.com/soumyams1219/nextjs-product-directory`
- **Deployed Vercel Link:** `https://nextjs-product-directory.vercel.app/`
- **Screenshot / Demo:** `screenshots/desktop_view.png, mobile_view.png`

## Tech Stack

- **Next.js `16.5.3`** (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **React `19.3.1`**
- **TypeScript `^5`** (`strict: true`)
- **Tailwind CSS `4.3.3`**

## Project Structure

```text
app/
├── layout.tsx                  # Root layout, metadata, and sticky top navigation
├── page.tsx                    # Home landing page linking to /products
├── globals.css                 # Tailwind CSS v4 styles
└── products/
    ├── types.ts                # Product, ProductsResponse, and ProductListItem types
    ├── page.tsx                # /products route shell + async ProductsCatalog Server Component
    ├── ProductDirectory.tsx    # Client Component for local search, category filter, sort, and cards
    ├── ProductsSkeleton.tsx    # Shared loading skeleton UI
    ├── loading.tsx             # Route-level loading UI for /products
    └── error.tsx               # Route-level Client error boundary (with retry)
```

## Architecture: Data Fetching vs. Interactivity & RSC Boundary

- **Which component fetches data (`app/products/page.tsx` — `ProductsCatalog`):**
  - `ProductsCatalog` is an `async` React Server Component wrapped inside `<Suspense fallback={<ProductsSkeleton />}>` in `ProductsPage`.
  - It fetches `https://dummyjson.com/products` on the server, checks `response.ok` (rendering an accessible `role="alert"` error card if the response is not 2xx), and parses `ProductsResponse`.
  - Before crossing the Server → Client boundary, `toProductListItem()` maps each full `Product` to `ProductListItem` (`Pick<Product, ...>`), passing only the 11 fields needed by the UI (`id`, `title`, `description`, `category`, `price`, `discountPercentage`, `rating`, `stock`, `brand`, `availabilityStatus`, `thumbnail`) and excluding server-only/unused fields (`reviews`, `meta`, `dimensions`, `tags`, `sku`, `weight`, `warrantyInformation`, `shippingInformation`, `returnPolicy`, `minimumOrderQuantity`, `images`).
- **Which component handles interactivity (`app/products/ProductDirectory.tsx` — `ProductDirectory`):**
  - Marked with `"use client"`, `ProductDirectory` owns local UI state via `useState` (`searchQuery`, `selectedCategory`, `sortBy`) and computes `categories` and `filteredProducts` as derived arrays with `useMemo` (without `useEffect` for local filtering).
  - Renders responsive product cards (`next/image` configured for `cdn.dummyjson.com`), live matching counts, and a `"No matching products"` empty state with a `"Show all products"` reset button.
  - `app/products/error.tsx` (`"use client"`) handles unexpected segment errors and exposes Next.js 16's `retry()` callback.

## Run Steps

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the home page and [http://localhost:3000/products](http://localhost:3000/products) for the product directory.

### Production Build & Run

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Test Steps & Observed Evidence

### Static & Build Checks

- `npx tsc --noEmit` → exited `0`
- `npm run lint` → exited `0`
- `npm run build` → exited `0` (`/` built as `○ (Static)`, `/products` built as `◐ (Partial Prerender)`)

### Success Test Evidence (Live `next start` on port `3000`)

- `GET http://127.0.0.1:3000/` → `TEST_HOME_STATUS=200`
- `GET http://127.0.0.1:3000/products` → `TEST_PRODUCTS_STATUS=200 HAS_HEADING=True HAS_PRODUCT=True HAS_COUNT=True`
  - Confirmed the streamed HTML contained `"Product Directory"`, real DummyJSON product data (`"Essence Mascara Lash Princess"`), and `"loaded products"` count text.

### Failure Test Evidence (Live `next start` on ports `3000`)

- **Upstream non-OK HTTP status (`!response.ok`, simulated HTTP `503`):**
  - `GET http://127.0.0.1:3000/products` → `TEST_NON_OK_STATUS=200 HAS_ALERT=True HAS_503=True`
  - Confirmed `ProductsCatalog` caught `!response.ok` and streamed the `"Unable to load products"` alert containing status `503`.
- **Unknown route (`not-found`):**
  - `GET http://127.0.0.1:3000/products/unknown` → `TEST_NOT_FOUND_STATUS=404`
- **Network exception (`error.tsx`):**
  - Simulated `fetch` rejection on `http://127.0.0.1:3000/products` returned `TEST_NETWORK_ERR_STATUS=200 HAS_ERROR_BOUNDARY=False` in non-JS `Invoke-WebRequest` output because the PPR shell streams HTTP `200` and React activates the `"use client"` `error.tsx` fallback (`"Something went wrong loading products"`) during browser hydration.

### Manual Browser Checks

1. On `/products`, search `"mascara"` or filter by category `Beauty` and confirm the matching count and product grid update immediately.
2. Search an unmatched term (e.g., `"xyznonexistent"`) and confirm `"No matching products"` and **"Show all products"** reset work.

## AI-Generated Changes

All application code and documentation updates beyond the initial `create-next-app` scaffold were generated with AI assistance (see [AI-LOG.md](./AI-LOG.md) for the full step-by-step log):

- **`next.config.ts`** (modified): Added `images.remotePatterns` for `https://cdn.dummyjson.com/**` so `next/image` can render DummyJSON thumbnails.
- **`app/layout.tsx`** (modified): Updated page `Metadata` and added a sticky top navigation bar linking `/` and `/products`.
- **`app/page.tsx`** (modified): Replaced the starter page with a Product Directory landing page and `"View Products →"` CTA.
- **`app/products/types.ts`** (created): Defined `Product`, `ProductsResponse`, nested interfaces, and `ProductListItem`.
- **`app/products/page.tsx`** (created): Implemented `/products` shell, `<Suspense>` boundary, `ProductsCatalog` Server Component (`fetch`, `response.ok` check, `toProductListItem` mapping).
- **`app/products/ProductDirectory.tsx`** (created): Implemented Client Component with `useState`, `useMemo` derived filtering/sorting, product cards, matching count, and empty state.
- **`app/products/ProductsSkeleton.tsx`** & **`app/products/loading.tsx`** (created): Implemented shared skeleton UI and Next.js route loading boundary.
- **`app/products/error.tsx`** (created): Implemented Next.js 16 route error boundary with `retry()`.

