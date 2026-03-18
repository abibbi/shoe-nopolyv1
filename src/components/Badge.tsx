import { cn } from "@/components/cn";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "sale" | "upcoming";
}) {
  const toneClass =
    tone === "sale"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : tone === "upcoming"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-zinc-200 bg-white text-zinc-700";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-tight",
        toneClass,
      )}
    >
      {children}
    </span>
  );
}

