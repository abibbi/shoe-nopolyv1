import fs from "node:fs/promises";
import path from "node:path";

export type SellerId = string;
export type SessionToken = string;

const DATA_DIR = path.join(process.cwd(), "data");

async function readJsonFile<T>(fileName: string, fallback: T): Promise<T> {
  const filePath = path.join(DATA_DIR, fileName);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (err: unknown) {
    if (
      err &&
      typeof err === "object" &&
      "code" in err &&
      (err as { code?: unknown }).code === "ENOENT"
    ) {
      return fallback;
    }
    throw err;
  }
}

async function writeJsonFile<T>(fileName: string, data: T) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const filePath = path.join(DATA_DIR, fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export type Seller = {
  id: SellerId;
  email: string;
  passwordHash: string;
  displayName: string;
  createdAt: string;
};

export type SellerSession = {
  token: SessionToken;
  sellerId: SellerId;
  createdAt: string;
  expiresAt: string;
};

export type SellerListing = {
  id: string;
  sellerId: SellerId;
  sneakerSlug: string;
  title: string;
  priceUsd: number;
  condition: "NEW" | "USED";
  sizes: number[];
  description?: string;
  createdAt: string;
  updatedAt: string;
};

const FILE_SELLERS = "sellers.json";
const FILE_SESSIONS = "sessions.json";
const FILE_LISTINGS = "listings.json";

export async function loadSellers(): Promise<Seller[]> {
  return readJsonFile<Seller[]>(FILE_SELLERS, []);
}

export async function saveSellers(sellers: Seller[]): Promise<void> {
  await writeJsonFile(FILE_SELLERS, sellers);
}

export async function loadSessions(): Promise<SellerSession[]> {
  return readJsonFile<SellerSession[]>(FILE_SESSIONS, []);
}

export async function saveSessions(sessions: SellerSession[]): Promise<void> {
  await writeJsonFile(FILE_SESSIONS, sessions);
}

export async function loadListings(): Promise<SellerListing[]> {
  return readJsonFile<SellerListing[]>(FILE_LISTINGS, []);
}

export async function saveListings(listings: SellerListing[]): Promise<void> {
  await writeJsonFile(FILE_LISTINGS, listings);
}

