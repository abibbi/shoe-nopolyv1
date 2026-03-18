import Link from "next/link";
import { redirect } from "next/navigation";
import { getSellerFromSessionCookie, ensureListingSellerOwns } from "@/lib/sellerAuth";
import { SellerListingEditor } from "@/components/seller/SellerListingEditor";

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const seller = await getSellerFromSessionCookie();
  if (!seller) redirect("/seller/login");

  const resolved = await params;
  const listing = await ensureListingSellerOwns({
    sellerId: seller.id,
    listingId: resolved.id,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-sm text-zinc-600">
        <Link href="/seller/listings" className="hover:text-zinc-950">
          Inventory
        </Link>{" "}
        <span className="text-zinc-400">/</span>{" "}
        <span className="text-zinc-900">Edit listing</span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SellerListingEditor
            mode="edit"
            listingId={listing.id}
            initial={{
              sneakerSlug: listing.sneakerSlug,
              priceUsd: listing.priceUsd,
              condition: listing.condition,
              sizes: listing.sizes,
              description: listing.description,
            }}
          />
        </section>

        <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold">Editing</div>
          <div className="mt-2 text-sm text-zinc-600">
            Update price, sizes, condition, or description. Changes will reflect on the marketplace home page.
          </div>
        </aside>
      </div>
    </div>
  );
}

