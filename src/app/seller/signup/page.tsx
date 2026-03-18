import { SellerSignupForm } from "@/components/seller/SellerSignupForm";

export default function SellerSignupPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold tracking-tight">Seller Sign up</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Create a seller account to list sneakers and track inventory.
        </p>

        <div className="mt-6">
          <SellerSignupForm />
        </div>
      </div>
    </div>
  );
}

