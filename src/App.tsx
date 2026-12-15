import { type ReactNode, useCallback, useEffect, useState } from "react";
import { IncidentList } from "./components/incident-list.tsx";
import { ServiceList } from "./components/service-list.tsx";
import { StatusBanner } from "./components/status-banner.tsx";
import { StatusFooter } from "./components/status-footer.tsx";
import { StatusHeader } from "./components/status-header.tsx";
import {
  fetchStatusData,
  type IncidentIssue,
  type SiteSummary,
  summarizeStatus,
} from "./lib/status.ts";
import { applyTheme, getInitialTheme, type Theme } from "./lib/theme.ts";

const AUTO_REFRESH_MS = 5 * 60 * 1000;

export function App(): ReactNode {
  const [sites, setSites] = useState<SiteSummary[]>([]);
  const [incidents, setIncidents] = useState<IncidentIssue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const loadStatus = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStatusData(signal);
      setSites(data.sites);
      setIncidents(data.incidents);
      setLastUpdated(new Date());
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Failed to load status");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadStatus(controller.signal);
    return () => controller.abort();
  }, [loadStatus]);

  const overall = summarizeStatus(sites, loading);

  useEffect(() => {
    document.title =
      overall.state === "loading"
        ? "BusyHour Status"
        : `${overall.headline} · BusyHour Status`;
  }, [overall.state, overall.headline]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      void loadStatus();
    }, AUTO_REFRESH_MS);

    function onVisibilityChange(): void {
      if (document.visibilityState === "visible") {
        void loadStatus();
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [loadStatus]);

  return (
    <div className="flex min-h-screen flex-col">
      <StatusHeader
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-10 px-6 py-12">
        <StatusBanner
          status={overall}
          loading={loading}
          error={error}
          lastUpdated={lastUpdated}
          onRefresh={() => {
            void loadStatus();
          }}
        />
        <ServiceList sites={sites} loading={loading} />
        <IncidentList incidents={incidents} />
      </main>

      <StatusFooter />
    </div>
  );
}
