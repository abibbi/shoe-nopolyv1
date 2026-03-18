import { NextResponse } from "next/server";
import { createSessionForSeller, SELLER_SESSION_COOKIE_NAME, verifyPassword } from "@/lib/sellerAuth";
import { loadSellers } from "@/lib/sellerStorage";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim();
    const password = body.password ?? "";

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
    }
    if (!password) {
      return NextResponse.json({ error: "Enter your password" }, { status: 400 });
    }

    const sellers = await loadSellers();
    const seller = sellers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (!seller) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const ok = await verifyPassword(password, seller.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // Create session and set cookie.
    const token = await createSessionForSeller({ sellerId: seller.id });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SELLER_SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    });

    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to log in";
    return NextResponse.json(
      { error: message },
      { status: 400 },
    );
  }
}

