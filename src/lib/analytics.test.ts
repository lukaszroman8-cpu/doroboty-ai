import { beforeEach, describe, expect, it, vi } from "vitest";

const init = vi.fn();
vi.mock("posthog-js", () => ({ default: { init } }));

const { initAnalytics } = await import("./analytics");

const env = (values: Record<string, string>) => values as unknown as ImportMetaEnv;

describe("initAnalytics", () => {
  beforeEach(() => init.mockClear());

  it("does nothing when the build has no PostHog key", () => {
    expect(initAnalytics(env({}))).toBe(false);
    expect(initAnalytics(env({ VITE_POSTHOG_KEY: "  " }))).toBe(false);
    expect(init).not.toHaveBeenCalled();
  });

  it("starts pageview and click capture without session recording", () => {
    expect(
      initAnalytics(
        env({ VITE_POSTHOG_KEY: "phc_test", VITE_POSTHOG_HOST: "https://eu.i.posthog.com" }),
      ),
    ).toBe(true);
    expect(init).toHaveBeenCalledWith("phc_test", {
      api_host: "https://eu.i.posthog.com",
      autocapture: true,
      capture_pageview: { path: true, search: true, hash: true },
      person_profiles: "identified_only",
      disable_session_recording: true,
    });
  });

  it("defaults to the EU ingestion host", () => {
    initAnalytics(env({ VITE_POSTHOG_KEY: "phc_test" }));
    expect(init.mock.calls[0]?.[1]).toMatchObject({ api_host: "https://eu.i.posthog.com" });
  });
});
