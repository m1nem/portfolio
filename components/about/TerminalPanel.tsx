import { siteConfig } from "@/lib/config";
import type { TerminalLine } from "@/types";
import { cn } from "@/lib/utils";

export function TerminalPanel({ lines }: { lines: TerminalLine[] }) {
  return (
    <div className="overflow-hidden border hairline bg-surface-panel shadow-card">
      <div className="flex items-center justify-between border-b hairline bg-tint/[0.02] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg-subtle/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-acid/70" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle">
          {siteConfig.name}@dev:~
        </span>
      </div>

      <div className="space-y-2 p-5 font-mono text-[12px] leading-relaxed sm:p-6">
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "break-words",
              line.kind === "cmd" && "mt-2 text-fg first:mt-0",
              line.kind === "out" && "pl-4 text-fg-body",
              line.kind === "acid" && "pl-4 text-acid",
              line.kind === "ok" && "pl-4 text-acid",
            )}
          >
            {line.kind === "cmd" && (
              <span className="mr-2 select-none text-acid" aria-hidden="true">
                $
              </span>
            )}
            <span>{line.text}</span>
          </div>
        ))}
        <div className="mt-2 flex items-center text-fg" aria-hidden="true">
          <span className="mr-2 text-acid">$</span>
          <span className="caret inline-block h-3.5 w-2 bg-acid" />
        </div>
      </div>
    </div>
  );
}
