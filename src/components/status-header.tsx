import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import type { Theme } from "../lib/theme.ts";

interface StatusHeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: "Website", href: "https://busyhour.id" },
  { label: "Docs", href: "https://docs.busyhour.id" },
  { label: "Console", href: "https://console.busyhour.id" },
] as const;

export function StatusHeader({
  theme,
  onToggleTheme,
}: StatusHeaderProps): ReactNode {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2.5">
          <img
            src="/favicon.svg"
            alt="BusyHour"
            className="size-7 rounded-md"
          />
          <span className="font-display text-base font-semibold tracking-tight">
            BusyHour
          </span>
          <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            Status
          </span>
        </a>

        <nav className="flex items-center gap-4 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
