import {
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import type { OverallStatus } from "../lib/status.ts";

interface StatusBannerProps {
  status: OverallStatus;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  onRefresh: () => void;
}

export function StatusBanner({
  status,
  loading,
  error,
  lastUpdated,
  onRefresh,
}: StatusBannerProps): ReactNode {
  return (
    <section className="surface p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {status.state === "loading" ? (
            <RefreshCw className="size-6 animate-spin text-brand" />
          ) : status.state === "up" ? (
            <CheckCircle2 className="size-7 text-emerald-500" />
          ) : status.state === "down" ? (
            <XCircle className="size-7 text-rose-500" />
          ) : (
            <AlertTriangle className="size-7 text-amber-500" />
          )}
          <div>
            <h1 className="font-display text-xl font-semibold sm:text-2xl">
              {status.headline}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              {lastUpdated
                ? `Checked ${lastUpdated.toLocaleTimeString()} · Automated probe every 30 min`
                : "Automated probe every 30 min"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
          {error}
        </p>
      )}
    </section>
  );
}
