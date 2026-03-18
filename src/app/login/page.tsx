import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold tracking-tight">Login</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Demo screen — wire this up to your auth provider next.
        </p>

        <form className="mt-6 grid gap-3">
          <label className="grid gap-2">
            <span className="text-xs font-semibold text-zinc-500">Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs font-semibold text-zinc-500">Password</span>
            <input
              type="password"
              placeholder="••••••••"
              className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-zinc-400"
            />
          </label>
          <button
            type="button"
            className="mt-2 inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Sign in
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-600">
          Want to sell?{" "}
          <Link href="/sell" className="font-semibold text-zinc-950 hover:underline">
            Create a listing
          </Link>
        </div>
      </div>
    </div>
  );
}

