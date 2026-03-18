"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CATALOG } from "@/lib/catalog";
import { formatUsd } from "@/lib/format";
import { cn } from "@/components/cn";

export type ListingDraft = {
  sneakerSlug: string;
  priceUsd: number;
  condition: "NEW" | "USED";
  sizes: number[];
  description?: string;
};

export function SellerListingEditor({
  mode,
  listingId,
  initial,
}: {
  mode: "create" | "edit";
  listingId?: string;
  initial?: ListingDraft;
}) {
  const router = useRouter();

  const [sneakerSlug, setSneakerSlug] = useState(initial?.sneakerSlug ?? (CATALOG[0]?.slug ?? ""));
  const [priceUsd, setPriceUsd] = useState<number>(initial?.priceUsd ?? (CATALOG[0]?.priceUsd ?? 0));
  const [condition, setCondition] = useState<"NEW" | "USED">(initial?.condition ?? "NEW");
  const [sizes, setSizes] = useState<number[]>(initial?.sizes ?? (CATALOG[0]?.sizes ?? []));
  const [description, setDescription] = useState(initial?.description ?? "");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sneaker = useMemo(
    () => CATALOG.find((s) => s.slug === sneakerSlug) ?? null,
    [sneakerSlug],
  );
  const sizeOptions = sneaker?.sizes ?? [];

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      const url =
        mode === "create"
          ? "/api/seller/listings"
          : `/api/seller/listings/${listingId}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sneakerSlug,
          priceUsd,
          condition,
          sizes,
          description,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error ?? "Failed to save listing");
        return;
      }
      router.replace("/seller/listings");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <div className="grid gap-2">
        <label className="text-xs font-semibold text-zinc-500">Sneaker</label>
        <select
          value={sneakerSlug}
          onChange={(e) => {
            const slug = e.target.value;
            const next = CATALOG.find((s) => s.slug === slug) ?? null;
            setSneakerSlug(slug);
            if (mode === "create") {
              setPriceUsd(next?.priceUsd ?? 0);
              setSizes(next?.sizes ?? []);
            } else {
              // In edit mode, keep price and sizes unless they become invalid.
              setSizes((prev) => prev.filter((sz) => (next?.sizes ?? []).includes(sz)));
            }
          }}
          className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
        >
          {CATALOG.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.brand} - {s.name} ({s.year})
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-xs font-semibold text-zinc-500">Asking price</label>
          <input
            type="number"
            value={priceUsd}
            onChange={(e) => setPriceUsd(Number(e.target.value))}
            className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
          />
          {sneaker ? (
            <div className="text-xs text-zinc-500">
              Market starting point: {formatUsd(sneaker.priceUsd)}
            </div>
          ) : null}
        </div>

        <div className="grid gap-2">
          <label className="text-xs font-semibold text-zinc-500">Condition</label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value as "NEW" | "USED")}
            className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
          >
            <option value="NEW">NEW</option>
            <option value="USED">USED</option>
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-zinc-500">Available sizes</label>
          <div className="text-xs text-zinc-500">{sizes.length} selected</div>
        </div>
        <div className="mt-1 grid grid-cols-6 gap-1.5">
          {sizeOptions.map((sz) => {
            const active = sizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  setSizes((prev) => {
                    if (prev.includes(sz)) return prev.filter((x) => x !== sz);
                    return [...prev, sz].sort((a, b) => a - b);
                  });
                }}
                className={cn(
                  "h-9 rounded-xl border text-xs font-semibold",
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300",
                )}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2">
        <label className="text-xs font-semibold text-zinc-500">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details about condition, accessories, shipping speed, etc."
          className="min-h-28 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-zinc-400"
        />
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60"
      >
        {loading ? "Saving…" : mode === "create" ? "Publish listing" : "Save changes"}
      </button>
    </form>
  );
}

