# PostHog pageviews and autocapture on production

## Intent and acceptance

Course task (Deploy Pilot, variant "folder + plugin"): connect the published Vercel build to the owner's PostHog project so one production pageview and one autocaptured click are visible in PostHog Activity.

- Add `posthog-js` and start it only when the build has `VITE_POSTHOG_KEY` (`VITE_POSTHOG_HOST`, default `https://eu.i.posthog.com`). Without a key (local dev, unit tests, Playwright) nothing loads or is sent.
- Capture hash-route pageviews (`capture_pageview: "history_change"`) and autocapture. Keep session recording disabled and `person_profiles: "identified_only"`; no identify calls or custom events.
- Skip places where users type or see private free text: job/company/profile/application forms and the shared application record carry `ph-no-capture`. Autocapture never sends input values.
- Privacy page states the new boundary in Polish. FEATURES.md SYS-03/PUB-09/limits and docs/deploy-vercel.md describe the two Vercel variables.
- PostHog project settings (read via the PostHog connector, read-only): EU "Default project", autocapture enabled, session recording off, IP anonymization on.

## Validation

`./scripts/verify` under Node 24.22.3: formatting, 67-file kit and six reference tests, lint, types, 33 unit tests (including three new analytics tests), packet and build passed. All 34 browser journeys failed to start because Playwright Chromium is not provisioned on this machine (`chrome-headless-shell.exe` missing); per project rules it was not installed. Build keeps the existing chunk-size and zod comment warnings; the main bundle is now about 1,039 kB (346 kB gzip).

Local dev without a key (in-app browser): home → "Zobacz oferty" → privacy page loaded the bundled posthog-js module only; no request reached any `posthog.com` host and the console had no errors. The new privacy paragraph renders in the existing paragraph anatomy.

Vercel project `doroboty-ai`: `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` (`https://eu.i.posthog.com`) added for Production and Preview with the owner's approval; the project had no variables before.

Pending: production deployment and the owner's PostHog Activity check (Pageview + Autocapture from the production URL).
