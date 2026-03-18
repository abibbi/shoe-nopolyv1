import { NextResponse } from "next/server";
import { getSellerFromSessionCookie } from "@/lib/sellerAuth";

export async function GET() {
  const seller = await getSellerFromSessionCookie();
  if (!seller) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ seller });
}

