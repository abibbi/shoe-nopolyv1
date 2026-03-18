import { NextResponse } from "next/server";
import {
  destroySession,
  getSessionTokenFromCookie,
  SELLER_SESSION_COOKIE_NAME,
} from "@/lib/sellerAuth";

export async function POST() {
  const token = await getSessionTokenFromCookie();
  await destroySession(token);
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SELLER_SESSION_COOKIE_NAME);
  return res;
}

