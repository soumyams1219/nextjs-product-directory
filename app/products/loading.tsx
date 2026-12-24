import ProductsSkeleton from "./ProductsSkeleton";

export default function ProductsLoading() {
  return (
    <div className="flex-1 bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="space-y-3 border-b border-zinc-200 pb-4 dark:border-zinc-800 sm:pb-6">
          <div className="h-4 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-8 w-56 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800 sm:h-9 sm:w-64" />
          <div className="h-4 w-96 max-w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
        <ProductsSkeleton />
      </main>
    </div>
  );
}
