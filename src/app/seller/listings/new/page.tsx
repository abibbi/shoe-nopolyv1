import { redirect } from "next/navigation";
import { getSellerFromSessionCookie } from "@/lib/sellerAuth";
import { SellerListingForm } from "@/components/seller/SellerListingForm";

export default async function NewListingPage() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) redirect("/seller/login");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">New listing</h1>
          <div className="mt-1 text-sm text-zinc-600">
            Create an inventory item for your seller account.
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SellerListingForm />
        </section>

        <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold">Tips</div>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600">
            <li>Pick the sneaker model from the catalog.</li>
            <li>Select the sizes you currently have.</li>
            <li>Add a short description for buyers.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

