import Link from "next/link";

const highlights = [
  {
    title: "Server-Fetched Catalog",
    description:
      "Products are fetched from DummyJSON inside an async Server Component with response status validation and Suspense streaming.",
  },
  {
    title: "Minimal Client Payload",
    description:
      "Only display fields needed by the UI are serialized across the Server to Client boundary using strict TypeScript types.",
  },
  {
    title: "Instant Local Filtering",
    description:
      "Search by keyword, filter by category, and sort results client-side with derived arrays and a clear empty state.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:gap-12 lg:px-8 lg:py-20">
      <section className="max-w-2xl space-y-4 sm:space-y-6">
        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Next.js App Router + TypeScript + Tailwind CSS
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl lg:text-5xl">
          Browse the Product Directory
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base lg:text-lg">
          Explore products loaded on the server and filtered interactively on
          the client with search, category selection, and sorting.
        </p>
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="/products"
            className="inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto"
          >
            View Products →
          </Link>
        </div>
      </section>

      <section
        aria-label="Directory highlights"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
      >
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:p-6 sm:last:col-span-2 lg:last:col-span-1"
          >
            <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
