import Link from "next/link";
import { redirect } from "next/navigation";
import { loadListings } from "@/lib/sellerStorage";
import { getSellerFromSessionCookie } from "@/lib/sellerAuth";
import { CATALOG } from "@/lib/catalog";
import { formatUsd } from "@/lib/format";
import { LogoutButton } from "@/components/seller/LogoutButton";

export default async function SellerDashboardPage() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) redirect("/seller/login");

  const listings = await loadListings();
  const myListings = listings.filter((l) => l.sellerId === seller.id);

  // Simple "inventory" metric: total sizes across all active listings.
  const inventoryCount = myListings.reduce((acc, l) => acc + l.sizes.length, 0);

  // Optional: show top price listing for a bit of “dashboard” feel.
  const topListing = [...myListings].sort((a, b) => b.priceUsd - a.priceUsd)[0] ?? null;
  const topSneaker = topListing
    ? CATALOG.find((s) => s.slug === topListing.sneakerSlug) ?? null
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Seller Dashboard
          </h1>
          <div className="mt-1 text-sm text-zinc-600">
            Signed in as <span className="font-semibold text-zinc-900">{seller.displayName}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/seller/listings/new"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Create listing
          </Link>
          <Link
            href="/seller/listings"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
          >
            Inventory
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard title="Listings" value={String(myListings.length)} />
        <MetricCard title="Inventory sizes" value={String(inventoryCount)} />
        <MetricCard
          title="Top price listing"
          value={topListing ? formatUsd(topListing.priceUsd) : "—"}
          subtitle={topSneaker ? topSneaker.name : undefined}
        />
      </div>

      <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Recent listings</div>
          <Link href="/seller/listings" className="text-sm font-semibold text-zinc-700 hover:text-zinc-950">
            View all
          </Link>
        </div>

        {myListings.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
            <div className="text-sm font-semibold">No listings yet</div>
            <div className="mt-1 text-sm text-zinc-600">
              Create your first listing to start selling.
            </div>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {myListings
              .slice()
              .sort((a, b) => (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt))
              .slice(0, 4)
              .map((l) => (
                <div key={l.id} className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="text-xs font-semibold text-zinc-500">Listing</div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900">{l.title}</div>
                  <div className="mt-2 text-sm font-semibold text-zinc-900">
                    {formatUsd(l.priceUsd)}
                  </div>
                  <div className="mt-1 text-xs text-zinc-600">
                    {l.condition} · {l.sizes.length} sizes
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="text-xs font-semibold text-zinc-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">
        {value}
      </div>
      {subtitle ? <div className="mt-1 text-sm text-zinc-600">{subtitle}</div> : null}
    </div>
  );
}

