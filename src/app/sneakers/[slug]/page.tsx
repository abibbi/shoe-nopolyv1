import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { CATALOG } from "@/lib/catalog";
import { formatUsd } from "@/lib/format";

export default async function SneakerPage({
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
        <span className="text-zinc-900">{sneaker.name}</span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <div className="relative aspect-[4/3] bg-gradient-to-br from-zinc-50 via-white to-zinc-100">
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {sneaker.isUpcoming ? <Badge tone="upcoming">Upcoming</Badge> : null}
              {sneaker.isOnSale ? (
                <Badge tone="sale">{sneaker.salePercent ?? 0}% Off</Badge>
              ) : null}
              <Badge>{sneaker.condition}</Badge>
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

          <div className="mt-6 flex items-end justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-zinc-500">Starting at</div>
              <div className="mt-1 text-3xl font-semibold">{formatUsd(sneaker.priceUsd)}</div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/buy/${sneaker.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Buy now
              </Link>
              <Link
                href="/sell"
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                Sell this
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <div className="text-sm font-semibold">Available sizes</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {sneaker.sizes.map((sz) => (
                <span
                  key={sz}
                  className="inline-flex h-9 items-center rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-800"
                >
                  {sz}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Info label="Gender / Age" value={sneaker.gender} />
            <Info label="Year" value={String(sneaker.year)} />
            <Info label="Condition" value={sneaker.condition} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
      <div className="text-xs font-semibold text-zinc-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-zinc-900">{value}</div>
    </div>
  );
}

