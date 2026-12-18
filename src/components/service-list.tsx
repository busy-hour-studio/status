import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import type { SiteSummary } from "../lib/status.ts";

interface ServiceListProps {
  sites: readonly SiteSummary[];
  loading: boolean;
}

export function ServiceList({ sites, loading }: ServiceListProps): ReactNode {
  return (
    <section className="space-y-3">
      <p className="kicker">Monitored Services</p>
      {loading && sites.length === 0 ? (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="surface h-20 animate-pulse bg-card/60" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {sites.map((site) => {
            const isUp = site.status === "up";

            return (
              <div key={site.slug} className="surface overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={
                          isUp
                            ? "live-dot"
                            : "inline-block size-2 rounded-full bg-rose-500"
                        }
                      />
                      <span className="font-semibold">{site.name}</span>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${site.name}`}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ExternalLink className="size-3" />
                      </a>
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {site.url}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 text-xs">
                    <div className="text-right">
                      <p className="text-muted-foreground">24h</p>
                      <p className="font-mono font-medium">{site.uptimeDay}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground">7d</p>
                      <p className="font-mono font-medium">{site.uptimeWeek}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground">30d</p>
                      <p className="font-mono font-medium">
                        {site.uptimeMonth}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground">Latency</p>
                      <p className="font-mono font-medium">{site.timeDay}ms</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isUp
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-rose-500/15 text-rose-500"
                      }`}
                    >
                      {isUp ? "Operational" : "Down"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
