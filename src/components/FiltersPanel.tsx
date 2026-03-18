"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BRANDS, SIZES, type Gender, type SortKey } from "@/lib/catalog";
import { cn } from "@/components/cn";

const SORTS: Array<{ key: SortKey; label: string }> = [
  { key: "TOP_SELLERS", label: "Top Sellers" },
  { key: "UPCOMING", label: "Upcoming" },
  { key: "PAST", label: "Past" },
  { key: "PRICE_LOW", label: "Price (Low to High)" },
  { key: "PRICE_HIGH", label: "Price (High to Low)" },
];

const GENDERS: Gender[] = ["MEN", "WOMEN", "YOUTH"];

function toggleParam(
  params: URLSearchParams,
  key: string,
  value: string,
  enabled: boolean,
) {
  const all = params.getAll(key);
  const next = enabled ? Array.from(new Set([...all, value])) : all.filter((v) => v !== value);
  params.delete(key);
  for (const v of next) params.append(key, v);
}

export function FiltersPanel() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedBrands = useMemo(() => new Set(searchParams.getAll("brand")), [searchParams]);
  const selectedSizes = useMemo(() => new Set(searchParams.getAll("size")), [searchParams]);
  const selectedGenders = useMemo(() => new Set(searchParams.getAll("gender")), [searchParams]);
  const selectedSort = (searchParams.get("sort") as SortKey | null) ?? "TOP_SELLERS";

  const push = (params: URLSearchParams) => {
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const onReset = () => {
    startTransition(() => {
      router.push(pathname);
    });
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Filters</div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-zinc-600 hover:text-zinc-950"
        >
          Reset
        </button>
      </div>

      <div className="mt-4">
        <div className="text-xs font-semibold text-zinc-500">Sort</div>
        <select
          value={selectedSort}
          onChange={(e) => {
            const next = new URLSearchParams(searchParams.toString());
            next.set("sort", e.target.value);
            push(next);
          }}
          className="mt-2 h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-zinc-400"
        >
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <div className="text-xs font-semibold text-zinc-500">Brands</div>
        <div className="mt-2 grid gap-2">
          {BRANDS.map((b) => {
            const checked = selectedBrands.has(b);
            return (
              <label key={b} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => {
                    const next = new URLSearchParams(searchParams.toString());
                    toggleParam(next, "brand", b, e.target.checked);
                    push(next);
                  }}
                  className="size-4 rounded border-zinc-300"
                />
                <span className="text-zinc-800">{b}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-xs font-semibold text-zinc-500">Gender / Age</div>
        <div className="mt-2 grid gap-2">
          {GENDERS.map((g) => {
            const checked = selectedGenders.has(g);
            return (
              <label key={g} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => {
                    const next = new URLSearchParams(searchParams.toString());
                    toggleParam(next, "gender", g, e.target.checked);
                    push(next);
                  }}
                  className="size-4 rounded border-zinc-300"
                />
                <span className="text-zinc-800">{g}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-zinc-500">Size</div>
          <div className={cn("text-[11px] text-zinc-500", isPending ? "opacity-100" : "opacity-0")}>
            Updating…
          </div>
        </div>

        <div className="mt-2 grid grid-cols-6 gap-1.5">
          {SIZES.slice(0, 30).map((sz) => {
            const key = String(sz);
            const active = selectedSizes.has(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  const next = new URLSearchParams(searchParams.toString());
                  toggleParam(next, "size", key, !active);
                  push(next);
                }}
                className={cn(
                  "h-9 rounded-xl border text-xs font-semibold",
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300",
                )}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

