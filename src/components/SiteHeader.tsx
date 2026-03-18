import Link from "next/link";
import { Suspense } from "react";
import { SearchBar } from "@/components/SearchBar";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-zinc-950 text-white">
              <span className="text-sm font-semibold tracking-tight">SN</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Shoe-nopoly</div>
              <div className="text-xs text-zinc-500">Sneaker marketplace</div>
            </div>
          </Link>

          <div className="hidden flex-1 md:block">
            <Suspense fallback={<div className="h-11 w-full rounded-2xl border border-zinc-200 bg-white" />}>
              <SearchBar />
            </Suspense>
          </div>

          <nav className="ml-auto flex items-center gap-1 text-sm font-medium">
            <Link
              href="/seller/dashboard"
              className="rounded-full px-3 py-2 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
            >
              Sell
            </Link>
            <Link
              href="/seller/login"
              className="rounded-full px-3 py-2 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
            >
              Login
            </Link>
            <Link
              href="/seller/listings/new"
              className="hidden rounded-full bg-zinc-950 px-4 py-2 text-white hover:bg-zinc-800 sm:inline-flex"
            >
              List sneakers
            </Link>
          </nav>
        </div>

        <div className="pb-3 md:hidden">
          <Suspense fallback={<div className="h-11 w-full rounded-2xl border border-zinc-200 bg-white" />}>
            <SearchBar />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

