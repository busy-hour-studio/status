import type { ReactNode } from "react";
import { formatDuration, type IncidentIssue } from "../lib/status.ts";

interface IncidentListProps {
  incidents: readonly IncidentIssue[];
}

export function IncidentList({ incidents }: IncidentListProps): ReactNode {
  return (
    <section className="space-y-3">
      <p className="kicker">Incidents</p>
      {incidents.length === 0 ? (
        <div className="surface p-5 text-sm text-muted-foreground">
          No incidents reported.
        </div>
      ) : (
        <div className="space-y-3">
          {incidents.map((inc) => {
            const duration =
              inc.closed_at !== null
                ? formatDuration(inc.created_at, inc.closed_at)
                : null;
            return (
              <a
                key={inc.id}
                href={inc.html_url}
                target="_blank"
                rel="noreferrer"
                className="surface block p-4 transition-opacity hover:opacity-85"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">{inc.title}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      inc.state === "open"
                        ? "bg-rose-500/15 text-rose-500"
                        : "bg-emerald-500/15 text-emerald-500"
                    }`}
                  >
                    {inc.state === "open" ? "Investigating" : "Resolved"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  #{inc.number} · Opened{" "}
                  {new Date(inc.created_at).toLocaleString()}
                  {duration ? ` · Resolved in ${duration}` : ""}
                </p>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}
