import { cn } from "@/lib/utils";

export function StatusDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex h-1.5 w-1.5 shrink-0", className)} aria-hidden="true">
      <span className="status-dot absolute inline-flex h-full w-full rounded-full bg-acid" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
    </span>
  );
}

export function AvailabilityBadge({
  label,
  compact = false,
}: {
  label: string;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-acid/25 bg-acid/[0.06] font-mono uppercase tracking-[0.16em] text-acid",
        compact ? "px-2 py-1 text-[9px]" : "px-2.5 py-1.5 text-[10px]",
      )}
    >
      <StatusDot />
      {label}
    </span>
  );
}
