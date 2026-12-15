import type { ReactNode } from "react";

export function StatusFooter(): ReactNode {
  return (
    <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-6">
        <span>© {new Date().getFullYear()} BusyHour</span>
        <a
          href="https://github.com/busy-hour-studio/status"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-foreground hover:underline"
        >
          Powered by Upptime data on GitHub
        </a>
      </div>
    </footer>
  );
}
