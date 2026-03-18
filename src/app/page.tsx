import { FiltersPanel } from "@/components/FiltersPanel";
import { ProductCard } from "@/components/ProductCard";
import { CATALOG, filterCatalog, parseSearchParams } from "@/lib/catalog";
import { Suspense } from "react";
import { loadListings } from "@/lib/sellerStorage";
import { Badge } from "@/components/Badge";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // In Next.js 16 (Turbopack dev), `searchParams` may be a Promise.
  const resolved = await searchParams;
  const filters = parseSearchParams(resolved);
  const sneakers = filterCatalog(CATALOG, filters);

  // Merge in seller-created listings so newly posted items show up on the home page.
  const sellerListings = await loadListings();
  const listingCards = sellerListings
    .slice()
    .sort((a, b) => (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt))
    .map((l) => {
      const sneaker = CATALOG.find((s) => s.slug === l.sneakerSlug);
      if (!sneaker) return null;
      return {
        listingId: l.id,
        sneaker,
        priceUsd: l.priceUsd,
      };
    })
    .filter(Boolean) as Array<{ listingId: string; sneaker: (typeof CATALOG)[number]; priceUsd: number }>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Buy &amp; Sell Sneakers
        </h1>
        <p className="text-sm text-zinc-600">
          Browse listings, filter by brand/size, and discover what’s trending.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-20 lg:h-[calc(100dvh-6rem)] lg:overflow-auto">
          <Suspense
            fallback={
              <div className="h-[520px] rounded-2xl border border-zinc-200 bg-white shadow-sm" />
            }
          >
            <FiltersPanel />
          </Suspense>
        </aside>

        <section>
          <div className="flex items-center justify-between">
            <div className="text-sm text-zinc-600">
              <span className="font-semibold text-zinc-950">{sneakers.length}</span>{" "}
              results
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {listingCards.map((x) => (
              <ProductCard
                key={x.listingId}
                sneaker={x.sneaker}
                href={`/listings/${x.listingId}`}
                priceUsd={x.priceUsd}
                badge={<Badge>Seller listing</Badge>}
              />
            ))}
            {sneakers.map((s) => (
              <ProductCard key={s.id} sneaker={s} />
            ))}
          </div>

          {sneakers.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
              <div className="text-sm font-semibold">No matches</div>
              <div className="mt-1 text-sm text-zinc-600">
                Try clearing a filter or searching for a different model.
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
