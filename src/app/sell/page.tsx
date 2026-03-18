import Link from "next/link";
import { redirect } from "next/navigation";
import { getSellerFromSessionCookie } from "@/lib/sellerAuth";

export default async function SellPage() {
  const seller = await getSellerFromSessionCookie();
  if (seller) redirect("/seller/dashboard");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Sell Sneakers</h1>
        <p className="text-sm text-zinc-600">
          Create a seller account to list sneakers and manage your inventory.
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-semibold">Get started</div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <Link
            href="/seller/signup"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Create seller account
          </Link>
          <Link
            href="/seller/login"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

