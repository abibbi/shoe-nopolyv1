import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { CATALOG } from "@/lib/catalog";
import type {
  Seller,
  SellerListing,
  SellerId,
  SessionToken,
} from "@/lib/sellerStorage";
import {
  loadListings,
  loadSellers,
  loadSessions,
  saveListings,
  saveSellers,
  saveSessions,
} from "@/lib/sellerStorage";

const COOKIE_NAME = "seller_session";
export const SELLER_SESSION_COOKIE_NAME = COOKIE_NAME;

function newId(prefix: string) {
  return `${prefix}_${crypto.randomBytes(12).toString("hex")}`;
}

function newToken(): SessionToken {
  return crypto.randomBytes(32).toString("hex");
}

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export async function createSeller({
  email,
  password,
  displayName,
}: {
  email: string;
  password: string;
  displayName: string;
}) {
  const sellers = await loadSellers();
  const exists = sellers.some((s) => s.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    throw new Error("Email already registered");
  }

  const seller: Seller = {
    id: newId("seller"),
    email,
    displayName,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  sellers.push(seller);
  await saveSellers(sellers);

  return seller;
}

export async function createSessionForSeller({
  sellerId,
}: {
  sellerId: SellerId;
}): Promise<SessionToken> {
  const sessions = await loadSessions();
  const token = newToken();

  const session = {
    token,
    sellerId,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days
  };

  sessions.push(session);
  await saveSessions(sessions);
  return token;
}

export async function destroySession(token?: SessionToken | null) {
  if (!token) return;
  const sessions = await loadSessions();
  const next = sessions.filter((s) => s.token !== token);
  await saveSessions(next);
}

export async function getSessionTokenFromCookie() {
  const c = await cookies();
  return c.get(COOKIE_NAME)?.value ?? null;
}

export async function getSellerFromSessionCookie() {
  const token = await getSessionTokenFromCookie();
  if (!token) return null;

  const sessions = await loadSessions();
  const session = sessions.find((s) => s.token === token);
  if (!session) return null;

  const expired = new Date(session.expiresAt).getTime() < Date.now();
  if (expired) {
    await destroySession(token);
    return null;
  }

  const sellers = await loadSellers();
  return sellers.find((s) => s.id === session.sellerId) ?? null;
}

export async function requireSeller() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) redirect("/seller/login");
  return seller;
}

export async function ensureListingSellerOwns({
  sellerId,
  listingId,
}: {
  sellerId: SellerId;
  listingId: string;
}) {
  const listings = await loadListings();
  const listing = listings.find((l) => l.id === listingId);
  if (!listing || listing.sellerId !== sellerId) {
    throw new Error("Not found");
  }
  return listing;
}

export function assertSneakerExists(sneakerSlug: string) {
  const sneaker = CATALOG.find((s) => s.slug === sneakerSlug);
  if (!sneaker) {
    throw new Error("Invalid sneaker");
  }
  return sneaker;
}

export async function createListingForSeller({
  sellerId,
  sneakerSlug,
  priceUsd,
  condition,
  sizes,
  description,
}: {
  sellerId: SellerId;
  sneakerSlug: string;
  priceUsd: number;
  condition: "NEW" | "USED";
  sizes: number[];
  description?: string;
}): Promise<SellerListing> {
  const sneaker = assertSneakerExists(sneakerSlug);

  const cleanedSizes = Array.from(
    new Set(sizes.filter((sz) => sneaker.sizes.includes(sz))),
  ).sort((a, b) => a - b);
  if (cleanedSizes.length === 0) {
    throw new Error("Select at least one size available for this sneaker");
  }

  const listings = await loadListings();
  const listing: SellerListing = {
    id: newId("listing"),
    sellerId,
    sneakerSlug,
    title: `${sneaker.name} - ${sneaker.colorway} (${sneaker.year})`,
    priceUsd,
    condition,
    sizes: cleanedSizes,
    description: description?.trim() || undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  listings.push(listing);
  await saveListings(listings);
  return listing;
}

