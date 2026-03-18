import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog";
import { createListingForSeller, getSellerFromSessionCookie } from "@/lib/sellerAuth";
import { loadListings } from "@/lib/sellerStorage";

export async function GET() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const listings = await loadListings();
  return NextResponse.json({
    listings: listings.filter((l) => l.sellerId === seller.id),
  });
}

export async function POST(req: Request) {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      sneakerSlug?: string;
      priceUsd?: number;
      condition?: "NEW" | "USED";
      sizes?: number[];
      description?: string;
    };

    const sneakerSlug = body.sneakerSlug ?? "";
    if (!CATALOG.some((s) => s.slug === sneakerSlug)) {
      return NextResponse.json({ error: "Invalid sneaker" }, { status: 400 });
    }

    const priceUsd = Number(body.priceUsd);
    if (!Number.isFinite(priceUsd) || priceUsd <= 0) {
      return NextResponse.json({ error: "Enter a valid price" }, { status: 400 });
    }

    const condition = body.condition ?? "NEW";
    if (condition !== "NEW" && condition !== "USED") {
      return NextResponse.json({ error: "Invalid condition" }, { status: 400 });
    }

    const sizes = Array.isArray(body.sizes) ? body.sizes.map((n) => Number(n)) : [];
    if (sizes.length === 0) {
      return NextResponse.json({ error: "Select at least one size" }, { status: 400 });
    }

    const listing = await createListingForSeller({
      sellerId: seller.id,
      sneakerSlug,
      priceUsd,
      condition,
      sizes,
      description: body.description,
    });

    return NextResponse.json({ ok: true, listing }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create listing";
    return NextResponse.json(
      { error: message },
      { status: 400 },
    );
  }
}

