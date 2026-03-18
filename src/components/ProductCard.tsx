import Link from "next/link";
import { Badge } from "@/components/Badge";
import type { Sneaker } from "@/lib/catalog";
import { formatUsd } from "@/lib/format";

export function ProductCard({
  sneaker,
  href,
  badge,
  priceUsd,
}: {
  sneaker: Sneaker;
  href?: string;
  badge?: React.ReactNode;
  priceUsd?: number;
}) {
  return (
    <Link
      href={href ?? `/sneakers/${sneaker.slug}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:border-zinc-300 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-zinc-50 via-white to-zinc-100">
        <div className="absolute left-3 top-3 flex flex-wrap gap-1">
          {badge}
          {sneaker.isUpcoming ? <Badge tone="upcoming">Upcoming</Badge> : null}
          {sneaker.isOnSale ? (
            <Badge tone="sale">{sneaker.salePercent ?? 0}% Off</Badge>
          ) : null}
        </div>

        <div className="absolute inset-0 grid place-items-center">
          <div className="grid size-16 place-items-center rounded-2xl bg-zinc-950 text-white shadow-sm">
            <span className="text-lg font-semibold tracking-tight">
              {sneaker.brand === "AIR JORDAN" ? "AJ" : sneaker.brand.slice(0, 2)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="text-xs font-semibold text-zinc-500">{sneaker.brand}</div>
        <div className="mt-1 line-clamp-1 text-sm font-semibold text-zinc-950">
          {sneaker.name}
        </div>
        <div className="mt-1 line-clamp-1 text-xs text-zinc-500">
          {sneaker.colorway}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-semibold">
            {formatUsd(priceUsd ?? sneaker.priceUsd)}
          </div>
          <div className="text-xs text-zinc-500 group-hover:text-zinc-700">
            View
          </div>
        </div>
      </div>
    </Link>
  );
}

