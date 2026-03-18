import { NextResponse } from "next/server";
import { createSeller } from "@/lib/sellerAuth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };

    const email = body.email?.trim();
    const password = body.password ?? "";
    const displayName = body.displayName?.trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }
    if (!displayName) {
      return NextResponse.json({ error: "Display name is required" }, { status: 400 });
    }

    await createSeller({ email, password, displayName });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to sign up";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

