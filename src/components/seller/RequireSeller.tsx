"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function RequireSeller({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/seller/me", { credentials: "include" });
        if (!res.ok) {
          router.replace("/seller/login");
          return;
        }
      } finally {
        if (mounted) setReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (!ready) {
    return <div className="p-6 text-sm text-zinc-600">Loading…</div>;
  }

  return <>{children}</>;
}

