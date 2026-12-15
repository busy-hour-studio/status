import { describe, expect, test } from "bun:test";
import {
  displayUrl,
  formatDuration,
  type SiteSummary,
  summarizeStatus,
} from "./status.ts";

function makeSite(name: string, status: string): SiteSummary {
  return {
    name,
    url: `https://${name.toLowerCase()}.busyhour.id`,
    slug: name.toLowerCase(),
    status,
    uptime: "100.00%",
    uptimeDay: "100.00%",
    uptimeWeek: "100.00%",
    uptimeMonth: "100.00%",
    time: 120,
    timeDay: 120,
  };
}

describe("displayUrl", () => {
  test("strips internal healthcheck path and preserves origin", () => {
    expect(displayUrl("https://api.busyhour.id/healthz/live")).toBe(
      "https://api.busyhour.id/"
    );
    expect(displayUrl("https://busyhour.id")).toBe("https://busyhour.id/");
  });

  test("returns raw string when URL is invalid", () => {
    expect(displayUrl("not-a-url")).toBe("not-a-url");
  });
});

describe("summarizeStatus", () => {
  test("returns loading state while initial fetch is in flight", () => {
    expect(summarizeStatus([], true)).toEqual({
      state: "loading",
      headline: "Checking system status...",
      downCount: 0,
    });
  });

  test("returns up when all services are up", () => {
    expect(
      summarizeStatus([makeSite("api", "up"), makeSite("www", "up")])
    ).toEqual({
      state: "up",
      headline: "All systems operational",
      downCount: 0,
    });
  });

  test("returns degraded when a subset of services is down", () => {
    expect(
      summarizeStatus([makeSite("api", "down"), makeSite("www", "up")])
    ).toEqual({
      state: "degraded",
      headline: "1 service degraded",
      downCount: 1,
    });
  });

  test("returns down when all services are down", () => {
    expect(
      summarizeStatus([makeSite("api", "down"), makeSite("www", "down")])
    ).toEqual({
      state: "down",
      headline: "Major system outage",
      downCount: 2,
    });
  });
});

describe("formatDuration", () => {
  test("formats minutes and hours cleanly", () => {
    expect(
      formatDuration("2026-12-15T10:00:00Z", "2026-12-15T10:12:00Z")
    ).toBe("12m");
    expect(
      formatDuration("2026-12-15T10:00:00Z", "2026-12-15T11:20:00Z")
    ).toBe("1h 20m");
    expect(
      formatDuration("2026-12-15T10:00:00Z", "2026-12-15T12:00:00Z")
    ).toBe("2h");
  });

  test("returns null for invalid or reversed timestamps", () => {
    expect(
      formatDuration("2026-12-15T11:00:00Z", "2026-12-15T10:00:00Z")
    ).toBeNull();
  });
});
