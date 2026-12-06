import posthog from "posthog-js";

/**
 * Starts PostHog product analytics when the build provides a project key.
 *
 * Builds without VITE_POSTHOG_KEY (local dev, unit tests, browser journeys)
 * never load or send anything. Only pageviews and autocaptured interactions
 * are collected; elements marked with `ph-no-capture` (forms and records with
 * free text) are skipped, input values are never captured by autocapture, and
 * session recording stays off.
 */
export function initAnalytics(env: ImportMetaEnv = import.meta.env): boolean {
  const key = typeof env.VITE_POSTHOG_KEY === "string" ? env.VITE_POSTHOG_KEY.trim() : "";
  if (!key) return false;

  const host =
    typeof env.VITE_POSTHOG_HOST === "string" && env.VITE_POSTHOG_HOST.trim()
      ? env.VITE_POSTHOG_HOST.trim()
      : "https://eu.i.posthog.com";

  posthog.init(key, {
    api_host: host,
    autocapture: true,
    // Routes live in location.hash, which "history_change" ignores (pathname only).
    capture_pageview: { path: true, search: true, hash: true },
    person_profiles: "identified_only",
    disable_session_recording: true,
  });
  return true;
}
