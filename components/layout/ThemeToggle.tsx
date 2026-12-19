"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  saveTheme,
  type ThemeMode,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

const MODES: readonly ThemeMode[] = ["system", "light", "dark"];

const ICONS: Record<ThemeMode, LucideIcon> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

const listeners = new Set<() => void>();
let cleanupGlobal: (() => void) | null = null;

function notify() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  if (listeners.size === 1 && typeof window !== "undefined") {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = () => {
      if (getStoredTheme() === "system") {
        applyTheme("system");
        notify();
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY || e.key === null) {
        applyTheme(getStoredTheme());
        notify();
      }
    };

    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);

    cleanupGlobal = () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
      cleanupGlobal = null;
    };
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) cleanupGlobal?.();
  };
}

function getServerSnapshot(): ThemeMode | null {
  return null;
}

function setMode(next: ThemeMode) {
  saveTheme(next);
  notify();
}

interface ThemeToggleProps {
  labels: Dictionary["common"]["theme"];
  variant?: "segmented" | "cycle" | "labeled";
  className?: string;
}

export function ThemeToggle({ labels, variant = "segmented", className }: ThemeToggleProps) {
  const mode = useSyncExternalStore<ThemeMode | null>(subscribe, getStoredTheme, getServerSnapshot);

  if (variant === "cycle") {
    const current: ThemeMode = mode ?? "system";
    const Icon = ICONS[current];
    const next = MODES[(MODES.indexOf(current) + 1) % MODES.length];

    return (
      <button
        type="button"
        onClick={() => setMode(next)}
        title={labels.titles[current]}
        aria-label={`${labels.switchLabel}: ${labels[current]}`}
        className={cn(
          "inline-flex h-9 w-9 shrink-0 items-center justify-center border border-line/12 bg-surface-muted text-fg-body transition-colors duration-200 hover:border-acid/50 hover:text-acid",
          className,
        )}
      >
        <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
      </button>
    );
  }

  if (variant === "labeled") {
    return (
      <div
        role="group"
        aria-label={labels.groupLabel}
        className={cn("grid grid-cols-3 border hairline bg-surface-muted p-0.5", className)}
      >
        {MODES.map((m) => {
          const Icon = ICONS[m];
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={active}
              title={labels.titles[m]}
              className={cn(
                "flex items-center justify-center gap-1.5 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-200",
                active ? "bg-acid/[0.12] text-acid" : "text-fg-muted hover:text-fg",
              )}
            >
              <Icon size={13} strokeWidth={1.9} aria-hidden="true" />
              <span>{labels[m]}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={labels.groupLabel}
      className={cn("inline-flex items-center border hairline bg-surface-muted p-0.5", className)}
    >
      {MODES.map((m) => {
        const Icon = ICONS[m];
        const active = mode === m;
        return (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={active}
            aria-label={labels.titles[m]}
            title={labels.titles[m]}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center transition-colors duration-200",
              active ? "bg-acid/[0.12] text-acid" : "text-fg-muted hover:text-fg",
            )}
          >
            <Icon size={13} strokeWidth={1.9} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
