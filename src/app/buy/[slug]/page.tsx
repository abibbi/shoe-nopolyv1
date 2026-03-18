import { notFound } from "next/navigation";
import Link from "next/link";
import { CATALOG } from "@/lib/catalog";
import { formatUsd } from "@/lib/format";

export default async function BuyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolved = await params;
  const sneaker = CATALOG.find((s) => s.slug === resolved.slug);
  if (!sneaker) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-sm text-zinc-600">
        <Link href="/" className="hover:text-zinc-950">
          Marketplace
        </Link>{" "}
        <span className="text-zinc-400">/</span>{" "}
        <Link
          href={`/sneakers/${sneaker.slug}`}
          className="font-semibold text-zinc-900 hover:underline"
        >
          {sneaker.name}
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Demo flow — integrate payment + order placement later.
          </p>

          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="text-xs font-semibold text-zinc-500">Item</div>
            <div className="mt-1 text-sm font-semibold text-zinc-900">
              {sneaker.brand} - {sneaker.name}
            </div>
            <div className="mt-1 text-sm text-zinc-600">{sneaker.colorway}</div>
            <div className="mt-3 text-sm font-semibold text-zinc-900">
              Total: {formatUsd(sneaker.priceUsd)}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-xs font-semibold text-zinc-500">
                Shipping name
              </span>
              <input
                className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
                placeholder="Full name"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-semibold text-zinc-500">
                Email
              </span>
              <input
                type="email"
                className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <button
            type="button"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Confirm purchase (demo)
          </button>
        </section>

        <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold">Protection</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-600">
            <div>Buyer protection placeholder.</div>
            <div>Shipping + payout flow placeholder.</div>
          </div>

          <div className="mt-6 text-sm">
            <Link
              href={`/sneakers/${sneaker.slug}`}
              className="font-semibold text-zinc-900 hover:underline"
            >
              Back to details
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

