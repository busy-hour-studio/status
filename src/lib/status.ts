export const SUMMARY_URL =
  "https://raw.githubusercontent.com/busy-hour-studio/status/main/history/summary.json";

export const ISSUES_URL =
  "https://api.github.com/repos/busy-hour-studio/status/issues?state=all&labels=status&per_page=10";

export const GRAPH_BASE_URL =
  "https://raw.githubusercontent.com/busy-hour-studio/status/main/graphs";

export interface SiteSummary {
  name: string;
  url: string;
  slug: string;
  status: string;
  uptime: string;
  uptimeDay: string;
  uptimeWeek: string;
  uptimeMonth: string;
  time: number;
  timeDay: number;
}

export interface IncidentIssue {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  html_url: string;
  created_at: string;
  closed_at: string | null;
}

export type OverallState = "loading" | "up" | "degraded" | "down";

export interface OverallStatus {
  state: OverallState;
  headline: string;
  downCount: number;
}

export type GraphRange = "day" | "week" | "month" | "year";

export const GRAPH_RANGES: readonly { id: GraphRange; label: string }[] = [
  { id: "day", label: "24h" },
  { id: "week", label: "7d" },
  { id: "month", label: "30d" },
  { id: "year", label: "1y" },
];

/** Formats an incident duration between `startIso` and `endIso` (e.g. `12m`, `1h 20m`). */
export function formatDuration(startIso: string, endIso: string): string | null {
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) {
    return null;
  }
  const totalMinutes = Math.max(1, Math.round((end - start) / 60_000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

/** Strips internal probe paths (e.g. `/healthz/live`) so only the public origin is shown. */
export function displayUrl(rawUrl: string): string {
  try {
    return `${new URL(rawUrl).origin}/`;
  } catch {
    return rawUrl;
  }
}

/** Computes the overall banner state and headline from Upptime's service summary list. */
export function summarizeStatus(
  sites: readonly SiteSummary[],
  loading = false
): OverallStatus {
  if (loading && sites.length === 0) {
    return {
      state: "loading",
      headline: "Checking system status...",
      downCount: 0,
    };
  }
  const down = sites.filter((s) => s.status !== "up");
  if (sites.length > 0 && down.length === 0) {
    return {
      state: "up",
      headline: "All systems operational",
      downCount: 0,
    };
  }
  if (sites.length > 0 && down.length === sites.length) {
    return {
      state: "down",
      headline: "Major system outage",
      downCount: down.length,
    };
  }
  if (down.length > 0) {
    return {
      state: "degraded",
      headline: `${down.length} service${down.length > 1 ? "s" : ""} degraded`,
      downCount: down.length,
    };
  }
  return {
    state: "up",
    headline: "All systems operational",
    downCount: 0,
  };
}

/** Fetches the latest service summary and incident issues from Upptime's GitHub repo. */
export async function fetchStatusData(signal?: AbortSignal): Promise<{
  sites: SiteSummary[];
  incidents: IncidentIssue[];
}> {
  const [summaryRes, issuesRes] = await Promise.all([
    fetch(SUMMARY_URL, { cache: "no-store", signal }),
    fetch(ISSUES_URL, { cache: "no-store", signal }),
  ]);

  if (!summaryRes.ok) {
    throw new Error(`Failed to load status (${summaryRes.status})`);
  }

  const sites = (await summaryRes.json()) as SiteSummary[];
  const incidents = issuesRes.ok
    ? ((await issuesRes.json()) as IncidentIssue[])
    : [];

  return { sites, incidents };
}
