import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconClassName?: string;
  className?: string;
}

const SIZES: Record<Size, string> = {
  md: "px-5 py-3 text-[13px]",
  lg: "px-6 py-3.5 text-sm",
};

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-acid-fill text-acid-ink shadow-[inset_0_0_0_1px_var(--acid-btn-ring)] hover:bg-acidsoft",
  secondary:
    "border border-line/12 bg-tint/[0.02] text-fg hover:border-acid/60 hover:bg-acid/[0.05] hover:text-acid",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconClassName,
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex select-none items-center justify-center gap-2 font-medium transition-all duration-300",
        SIZES[size],
        VARIANTS[variant],
        className,
      )}
    >
      <span>{children}</span>
      {Icon && (
        <Icon
          size={15}
          strokeWidth={2}
          aria-hidden="true"
          className={cn(
            "transition-transform duration-300",
            iconClassName ?? "group-hover:translate-x-0.5",
          )}
        />
      )}
    </Link>
  );
}
