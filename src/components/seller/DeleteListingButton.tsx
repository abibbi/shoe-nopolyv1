"use client";

import { useRouter } from "next/navigation";

export function DeleteListingButton({ listingId }: { listingId: string }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={async () => {
        const ok = window.confirm("Delete this listing? This cannot be undone.");
        if (!ok) return;

        const res = await fetch(`/api/seller/listings/${listingId}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          alert("Failed to delete listing");
          return;
        }
        router.refresh();
      }}
      className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
    >
      Delete
    </button>
  );
}

