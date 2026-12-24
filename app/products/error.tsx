"use client";

import { useEffect } from "react";

export default function ProductsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 bg-zinc-50 px-4 py-10 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-6 text-center shadow-xs dark:border-red-900/50 dark:bg-zinc-900 sm:p-8">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50 sm:text-xl">
          Something went wrong loading products
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          An unexpected error occurred while fetching the product directory.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
