import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { formatUsd } from "@/lib/format";
import { CATALOG } from "@/lib/catalog";
import { loadListings, loadSellers } from "@/lib/sellerStorage";

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const listings = await loadListings();
  const listing = listings.find((l) => l.id === resolved.id);
  if (!listing) notFound();

  const sneaker = CATALOG.find((s) => s.slug === listing.sneakerSlug);
  if (!sneaker) notFound();

  const sellers = await loadSellers();
  const seller = sellers.find((s) => s.id === listing.sellerId) ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-sm text-zinc-600">
        <Link href="/" className="hover:text-zinc-950">
          Marketplace
        </Link>{" "}
        <span className="text-zinc-400">/</span>{" "}
        <span className="text-zinc-900">{listing.title}</span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <div className="relative aspect-[4/3] bg-gradient-to-br from-zinc-50 via-white to-zinc-100">
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <Badge>Seller listing</Badge>
              <Badge>{listing.condition}</Badge>
            </div>
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid size-20 place-items-center rounded-3xl bg-zinc-950 text-white shadow-sm">
                <span className="text-xl font-semibold tracking-tight">
                  {sneaker.brand === "AIR JORDAN" ? "AJ" : sneaker.brand.slice(0, 2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold text-zinc-500">{sneaker.brand}</div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{sneaker.name}</h1>
          <div className="mt-1 text-sm text-zinc-600">{sneaker.colorway}</div>

          <div className="mt-4 text-sm text-zinc-600">
            Sold by{" "}
            <span className="font-semibold text-zinc-900">
              {seller?.displayName ?? "Seller"}
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-zinc-500">Buy now</div>
              <div className="mt-1 text-3xl font-semibold">{formatUsd(listing.priceUsd)}</div>
            </div>
            <Link
              href={`/buy/${sneaker.slug}`}
              className="inline-flex h-11 items-center justify-center rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Buy now
            </Link>
          </div>

          <div className="mt-8">
            <div className="text-sm font-semibold">Available sizes</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...listing.sizes].sort((a, b) => a - b).map((sz) => (
                <span
                  key={sz}
                  className="inline-flex h-9 items-center rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-800"
                >
                  {sz}
                </span>
              ))}
            </div>
          </div>

          {listing.description ? (
            <div className="mt-8">
              <div className="text-sm font-semibold">Description</div>
              <div className="mt-2 whitespace-pre-wrap text-sm text-zinc-600">
                {listing.description}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

