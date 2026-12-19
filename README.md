# Relay

[Dashboard](https://relay-ops-blue-hyena.vercel.app) · [Live demo controls](https://relay-ops-blue-hyena.vercel.app/?demo=controls) · [System map and four one-page diagrams](https://drive.google.com/file/d/1zt1z4su2sEG-jPDQisKIAV3AVqE93446/view?usp=sharing) · [Printable runbooks](public/Relay-runbooks.pdf)

Relay helps a coaching operations lead review revenue, prepare for sales calls, catch missed coaching appointments and decide where automation pays off. All business records are fictional.

## System overview

[![Relay system map with source events, automated checks, team decisions and synthetic baseline metrics](public/relay-overview.png)](https://relay-ops-blue-hyena.vercel.app/relay-overview.png)

**What changes the decision?** At 200 calls per week, cutting preparation from 3 to 1.5 minutes frees 5 hours. After 30 minutes of upkeep, the pilot could recover **4.5 hours per week**. If review takes all 3 minutes, the same pilot costs half an hour each week. Relay removes it from the shortlist.

The 200-call scenario models workload separately from the ten calendar examples. Pipeline is scheduled opportunity value, separate from weekly revenue. The 11.5-hour estimate combines four proposals before implementation. A pilot would need to measure actual time saved.

## A two-minute walkthrough

Open the dashboard and click **Live demo ↗**. Place the windows side by side in the same browser profile. Start with **Reset demo** for a clean run. This clears local edits and history.

| View | Trigger | What to watch |
| --- | --- | --- |
| Executive overview | Post the sample payment, replay it, then refund it | The final sample week goes from $79,000 to $81,500. Replay leaves it unchanged. Refund returns it to $79,000. |
| Client success | Open Cedar Studio. Book its first session, cancel it, then simulate an outage | The overdue alert clears, returns, then switches to manual review. An unavailable feed hides the draft. |
| Opportunities | Select Discovery call briefs as a pilot. Increase review time from 1.5 to 3 minutes | Estimated savings fall from 4.5 to −0.5 hours per week. Relay removes the pilot. Restoring the estimate requires a new approval. |
| Sales intelligence | Open [Willow Studio](https://relay-ops-blue-hyena.vercel.app/?call=RLY202701153) and test a missing email goal | The brief stays visible while approval is blocked. The calendar owner can also move the corresponding demo event to trigger a schedule refresh. |

**Execution history** shows the last 60 events across modules, with trigger, outcome, Manila timestamp and local processing duration. The duration measures rule execution only. Calendar entries reflect changes observed during refresh. The history is a local demonstration log, unsuitable for compliance auditing.

## How it works

Next.js reads a synthetic Supabase snapshot with a bundled fallback. A private Google Apps Script sends ten allowlisted demo call IDs and their times or cancellation markers to Supabase. Relay checks on load, when a tab becomes visible and once per minute while visible. Trigger delays are possible. Titles and briefs come from fixtures.

The other three event sources are simulated. Rules run immediately in the browser and storage events update other same-origin tabs in that profile. No cross-device sharing, payment processing, outbound messaging or model calls. Keep real customer information out of the demo.

## Market validation and technical references

Public workflow examples informed the design. [Zapier’s sales call preparation template](https://zapier.com/templates/details/call-prep-guide) provides a comparison for pre-call research. [Koralplay’s automation case study](https://n8n.io/case-studies/koralplay/) illustrates operational automation at scale. Customer demand and projected savings still require a pilot.

- [Google Calendar trigger events](https://developers.google.com/apps-script/guides/triggers/events), [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security) and [browser storage events](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event) cover the live data paths.
- [HubSpot meetings](https://developers.hubspot.com/docs/api-reference/crm-meetings-v3/guide) and [Stripe webhooks](https://docs.stripe.com/webhooks) inform potential production integrations. Neither account is connected.

## Development

Use Node 22 LTS. Run `npm ci`, `npm test`, then `npm run dev`. Build with `npm run build` and serve `out/`. For an independent snapshot use `supabase/schema.sql` and update `app/db.mjs`. The optional calendar writer and private credentials stay outside the repository. Without the feed, Relay uses its saved schedule.

Edit `app/guides.mjs` and `scripts/overview.mjs`, then run `node scripts/diagrams.mjs` to refresh the [editable map](docs/Documentation%20of%20Relay.drawio). Print the built handbook with background graphics and CSS page size to update the four-page PDF. Generate the calendar fixture with `node scripts/events.mjs` for a fresh demo calendar only.

[License notices](reference/)
