# Relay

[Open Relay](https://relay-ops-blue-hyena.vercel.app) · [Five-page draw.io map on Drive](https://drive.google.com/file/d/1zt1z4su2sEG-jPDQisKIAV3AVqE93446/view?usp=sharing) · [Versioned diagram](docs/Documentation%20of%20Relay.drawio)

Personal portfolio demonstration of four operations workflows using fictional data. The [visual handbook](public/Relay-runbooks.pdf) covers the owner, inputs, trigger, checks, output and failure path on one landscape page per module.

## A 90-second demo
1. Compare current weekly revenue with last year. Export a CSV. Revenue is a historical series in thousands of dollars. Pipeline is the sum of scheduled opportunities.
2. Open Nova Labs to check the source-linked brief. Mark it ready. Select “Test a missing email goal” to see why missing evidence blocks copying.
3. Open Cedar Studio and edit the draft. Approve locally, then flag Elm Advisory for manual review. See the alert count update.
4. Select a pilot. Add a workflow with equal manual and review time to show why a negative return blocks a pilot. Review history, then reset the demo.

## Run
Use Node 22 LTS, npm ci, npm test, npm run dev. For production run npm run build and serve out/ as a static site. The static app needs no sign-in or paid inference. Supabase serves the public sample row and optional demo schedule. Never put sensitive information in the public snapshot. Browser changes stay in localStorage. Do not use real client data in editable fields.

## Architecture
Supabase Postgres → read-only snapshot → Next.js static client → rule checks → local review, CSV and clipboard. The client accepts only the version of the fixture shipped with this release. A missing, modified or slow snapshot falls back to app/sample.json. To change the simulation, update both the fixture and the database row and rebuild. For an independent instance run supabase/schema.sql once in an empty project and replace the URL and publishable key in app/db.mjs. No server secrets required. CRM, email and calendar records are examples. There is no live CRM sync or live generative model.

## Calendar demo
Open [Willow Studio’s billing review](https://relay-ops-blue-hyena.vercel.app/?call=RLY202701153). The dedicated Google Calendar has ten fictional discovery calls across Dec 21, 2026 through Jan 15, 2027. Each description links back to its brief. The private Apps Script listens for event changes and posts only allowlisted IDs with start times or cancellation markers to Supabase. The dashboard reads relay_times on load, on return to the tab and every minute while visible. Google trigger latency can add delay. Check the last sync label before a demo.

To demonstrate, move a demo event within the December–January window. Open Sales intelligence and check the new Manila time. Moving a call requires renewed review. Canceling excludes it from pipeline totals. Names and briefs come from local fixtures. Edits to event descriptions or names do not flow back. Keep the synthetic identifier and link intact. Coaching records remain independent.

The private script and write credential are outside this repository. Fresh installs without the optional feed use the saved schedule. Run `node scripts/events.mjs` to regenerate the calendar file for a fresh calendar only. Do not reimport into the existing calendar.

## Runbook maintenance
Run `node scripts/diagrams.mjs` to regenerate the overview and four module tabs.

Edit app/guides.mjs, rebuild, then print /handbook.html on a local static server with backgrounds and CSS page size enabled. Save to public/Relay-runbooks.pdf and rebuild to include it. Confirm four landscape pages.

## Credits
- [Founder Customer Onboarding OS](https://github.com/shubham1502-hue/founder-customer-onboarding-os/tree/5d86dda) onboarding age bands and exception queue, adapted for coaching.
- [Meeting Prep Agent](https://github.com/aehirota/meeting-prep-agent/tree/6c12527) critic provenance and length constraints adapted into local JavaScript checks. No Python agent pipeline or paid inference.
- [Tabler](https://github.com/tabler/tabler) Core and Icons React. See reference/ for MIT notices.
