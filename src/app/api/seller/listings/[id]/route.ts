import { NextResponse } from "next/server";
import {
  assertSneakerExists,
  ensureListingSellerOwns,
  getSellerFromSessionCookie,
} from "@/lib/sellerAuth";
import { loadListings, saveListings } from "@/lib/sellerStorage";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } | Promise<{ id: string }> },
) {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resolved = await Promise.resolve(params);
  try {
    const listing = await ensureListingSellerOwns({
      sellerId: seller.id,
      listingId: resolved.id,
    });
    return NextResponse.json({ listing });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Not found";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } | Promise<{ id: string }> },
) {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resolved = await Promise.resolve(params);
  try {
    await ensureListingSellerOwns({ sellerId: seller.id, listingId: resolved.id });

    const body = (await req.json()) as {
      sneakerSlug?: string;
      priceUsd?: number;
      condition?: "NEW" | "USED";
      sizes?: number[];
      description?: string;
    };

    const listings = await loadListings();
    const idx = listings.findIndex((l) => l.id === resolved.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const current = listings[idx]!;
    const sneakerSlug = body.sneakerSlug ?? current.sneakerSlug;
    const sneaker = assertSneakerExists(sneakerSlug);

    const priceUsd = body.priceUsd === undefined ? current.priceUsd : Number(body.priceUsd);
    if (!Number.isFinite(priceUsd) || priceUsd <= 0) {
      return NextResponse.json({ error: "Enter a valid price" }, { status: 400 });
    }

    const condition = body.condition ?? current.condition;
    if (condition !== "NEW" && condition !== "USED") {
      return NextResponse.json({ error: "Invalid condition" }, { status: 400 });
    }

    const sizesRaw = Array.isArray(body.sizes)
      ? body.sizes.map((n) => Number(n))
      : current.sizes;
    const cleanedSizes = Array.from(
      new Set(sizesRaw.filter((sz) => sneaker.sizes.includes(sz))),
    ).sort((a, b) => a - b);
    if (cleanedSizes.length === 0) {
      return NextResponse.json({ error: "Select at least one size" }, { status: 400 });
    }

    const next = {
      ...current,
      sneakerSlug,
      title: `${sneaker.name} - ${sneaker.colorway} (${sneaker.year})`,
      priceUsd,
      condition,
      sizes: cleanedSizes,
      description: body.description?.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    listings[idx] = next;
    await saveListings(listings);

    return NextResponse.json({ ok: true, listing: next });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update listing";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } | Promise<{ id: string }> },
) {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resolved = await Promise.resolve(params);
  try {
    await ensureListingSellerOwns({ sellerId: seller.id, listingId: resolved.id });
    const listings = await loadListings();
    const next = listings.filter((l) => l.id !== resolved.id);
    await saveListings(next);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete listing";
    return NextResponse.json(
      { error: message },
      { status: 400 },
    );
  }
}

