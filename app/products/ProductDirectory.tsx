"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ProductListItem } from "./types";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc";

interface ProductDirectoryProps {
  products: ProductListItem[];
  total: number;
}

function formatCategoryLabel(category: string): string {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatCurrency(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export default function ProductDirectory({
  products,
  total,
}: ProductDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((item) => item.category)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        product.title,
        product.brand ?? "",
        product.category,
        product.description,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    if (sortBy === "featured") {
      return filtered;
    }

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating-desc":
          return b.rating - a.rating;
      }
    });
  }, [products, searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedCategory !== "all" || sortBy !== "featured";

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("featured");
  }

  return (
    <section className="space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:gap-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_210px_210px]">
          <label className="block sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by title, brand, or description..."
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-400 dark:focus:border-zinc-300 sm:text-sm"
            />
          </label>

          <label className="block">
            <span className="sr-only">Filter by category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-base text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 sm:text-sm"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {formatCategoryLabel(category)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="sr-only">Sort products</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-base text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 sm:text-sm"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Top Rated</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
          <p>
            Showing{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {products.length}
            </span>{" "}
            loaded products ({total} total in catalog)
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-4 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900 sm:px-6 sm:py-14">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            No matching products
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Try clearing your search term or selecting another category.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto sm:py-2"
          >
            Show all products
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
          {filteredProducts.map((product) => {
            const hasDiscount = product.discountPercentage >= 1;
            const isLowStock = product.stock > 0 && product.stock <= 10;

            return (
              <li
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-105 sm:p-4"
                  />
                  {hasDiscount && (
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-medium text-white sm:top-3 sm:left-3">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-4 sm:gap-3 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-zinc-100 px-2.5 py-1 font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {formatCategoryLabel(product.category)}
                    </span>
                    <span
                      className={`font-medium ${
                        isLowStock
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      {product.availabilityStatus} ({product.stock})
                    </span>
                  </div>

                  <div>
                    {product.brand && (
                      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        {product.brand}
                      </p>
                    )}
                    <h2 className="mt-0.5 line-clamp-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                      {product.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
                    <span className="text-base font-semibold text-zinc-950 dark:text-zinc-50 sm:text-lg">
                      {formatCurrency(product.price)}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300"
                      aria-label={`Rated ${product.rating.toFixed(1)} out of 5`}
                    >
                      <span className="text-amber-500" aria-hidden="true">
                        ★
                      </span>
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
