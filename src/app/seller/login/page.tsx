import { SellerLoginForm } from "@/components/seller/SellerLoginForm";

export default function SellerLoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold tracking-tight">Seller Login</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Sign in to manage inventory and publish listings.
        </p>

        <div className="mt-6">
          <SellerLoginForm />
        </div>
      </div>
    </div>
  );
}

