import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ProductDirectory from "./ProductDirectory";
import ProductsSkeleton from "./ProductsSkeleton";
import type { Product, ProductListItem, ProductsResponse } from "./types";

const PRODUCTS_API_URL = "https://dummyjson.com/products";

export const metadata: Metadata = {
  title: "Products | Product Directory",
  description: "Browse products fetched from DummyJSON.",
};

function toProductListItem(product: Product): ProductListItem {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    category: product.category,
    price: product.price,
    discountPercentage: product.discountPercentage,
    rating: product.rating,
    stock: product.stock,
    brand: product.brand,
    availabilityStatus: product.availabilityStatus,
    thumbnail: product.thumbnail,
  };
}

async function ProductsCatalog() {
  const response = await fetch(PRODUCTS_API_URL);

  if (!response.ok) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200"
      >
        <h2 className="text-base font-semibold">Unable to load products</h2>
        <p className="mt-1 text-sm opacity-90">
          The product catalog service returned status {response.status}
          {response.statusText ? ` (${response.statusText})` : ""}. Please try
          refreshing the page.
        </p>
      </div>
    );
  }

  const data: ProductsResponse = await response.json();
  const productItems = data.products.map(toProductListItem);

  return <ProductDirectory products={productItems} total={data.total} />;
}

export default function ProductsPage() {
  return (
    <div className="flex-1 bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <header className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center py-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              ← Back to Home
            </Link>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:mt-2 sm:text-3xl lg:text-4xl">
              Product Directory
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              Server-fetched catalog with interactive search, category
              filtering, and sorting.
            </p>
          </div>
        </header>

        <Suspense fallback={<ProductsSkeleton />}>
          <ProductsCatalog />
        </Suspense>
      </main>
    </div>
  );
}
