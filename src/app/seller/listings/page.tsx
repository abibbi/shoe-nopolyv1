import Link from "next/link";
import { redirect } from "next/navigation";
import { CATALOG } from "@/lib/catalog";
import { loadListings } from "@/lib/sellerStorage";
import { getSellerFromSessionCookie } from "@/lib/sellerAuth";
import { DeleteListingButton } from "@/components/seller/DeleteListingButton";
import { formatUsd } from "@/lib/format";

export default async function SellerListingsPage() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) redirect("/seller/login");

  const listings = await loadListings();
  const myListings = listings.filter((l) => l.sellerId === seller.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
          <div className="mt-1 text-sm text-zinc-600">
            {myListings.length} listing{myListings.length === 1 ? "" : "s"}.
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/seller/listings/new"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Add new
          </Link>
        </div>
      </div>

      {myListings.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-zinc-300 bg-white p-8 text-center">
          <div className="text-sm font-semibold">No listings yet</div>
          <div className="mt-1 text-sm text-zinc-600">
            Start by adding your first sneaker listing.
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {myListings.map((l) => {
            const sneaker = CATALOG.find((s) => s.slug === l.sneakerSlug);
            return (
              <div
                key={l.id}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-zinc-500">
                      {sneaker?.brand ?? "Sneaker"}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-zinc-950">
                      {l.title}
                    </div>
                    <div className="mt-2 text-sm font-semibold text-zinc-900">
                      {formatUsd(l.priceUsd)}
                    </div>
                    <div className="mt-1 text-xs text-zinc-600">
                      {l.condition} · {l.sizes.length} sizes
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/seller/listings/${l.id}/edit`}
                      className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
                    >
                      Edit
                    </Link>
                    <DeleteListingButton listingId={l.id} />
                  </div>
                </div>

                <div className="mt-4 text-xs text-zinc-600">
                  Sizes:{" "}
                  <span className="font-semibold text-zinc-800">
                    {l.sizes.join(", ")}
                  </span>
                </div>

                <div className="mt-4 text-xs text-zinc-500">
                  Updated:{" "}
                  <span className="font-semibold text-zinc-700">{new Date(l.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

