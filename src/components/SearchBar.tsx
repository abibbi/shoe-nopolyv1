"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initial = useMemo(() => searchParams.get("q") ?? "", [searchParams]);
  const [q, setQ] = useState(initial);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams.toString());
    if (q.trim()) next.set("q", q.trim());
    else next.delete("q");
    router.push(`${pathname}?${next.toString()}`);
  };

  return (
    <form onSubmit={onSubmit} className="relative">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search sneakers, brands, colorways…"
        className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 pr-24 text-sm outline-none ring-0 placeholder:text-zinc-400 focus:border-zinc-400"
      />
      <button
        type="submit"
        className="absolute right-1 top-1 h-9 rounded-xl bg-zinc-950 px-3 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Search
      </button>
    </form>
  );
}

