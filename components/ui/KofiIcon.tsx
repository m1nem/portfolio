interface KofiIconProps {
  size?: number;
  className?: string;
}

export function KofiIcon({ size = 15, className }: KofiIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.2 6h15c2.4 0 4 1.8 4 4.25S20.6 14.5 18.2 14.5H17c0 2.5-2 4.5-4.5 4.5h-6C4 19 2 17 2 14.5V7.2C2 6.5 2.5 6 3.2 6ZM17 8.1h1c1.2 0 2.1.9 2.1 2.15s-.9 2.15-2.1 2.15h-1V8.1ZM9.5 16s-3.5-2.4-3.5-4.6c0-1.3 1-2.2 2.2-2.2.65 0 1.1.35 1.3.95.2-.6.65-.95 1.3-.95 1.2 0 2.2.9 2.2 2.2 0 2.2-3.5 4.6-3.5 4.6Z" />
    </svg>
  );
}
