# Relay
Personal portfolio demonstration of four operations workflows using fictional data. The [visual handbook](public/Relay-runbooks.pdf) covers the owner, inputs, trigger, checks, output and failure path on one landscape page per module.

## A 90-second demo
1. Compare current weekly revenue with last year. Export a CSV. Revenue is a historical series in thousands of dollars. Pipeline is the sum of scheduled opportunities.
2. Open Nova Labs to check the source-linked brief. Mark it ready. Compare Forma Group where missing evidence blocks copying.
3. Open Cedar Studio and edit the draft. Approve locally, then flag Elm Advisory for manual review. See the alert count update.
4. Select a pilot. Add a workflow with equal manual and review time to show why a negative return blocks a pilot. Review history, then reset the demo.

## Run
Use Node 22 LTS, npm ci, npm test, npm run dev. For production run npm run build and serve out/ as a static site. No runtime server, model spend, analytics, jobs or authenticated accounts. The public Supabase publishable key can only read the single demo row under the supplied policy. Never put sensitive information in the public snapshot. Browser changes stay in localStorage. Do not use real client data in editable fields.

## Architecture
Supabase Postgres → read-only snapshot → Next.js static client → rule checks → local review, CSV and clipboard. The client accepts only the version of the fixture shipped with this release. A missing, modified or slow snapshot falls back to app/sample.json. To change the simulation, update both the fixture and the database row and rebuild. For an independent instance run supabase/schema.sql once in an empty project and replace the URL and publishable key in app/db.mjs. No server secrets required. CRM, email and calendar records are examples. There is no live CRM sync or live generative model.

## Runbook maintenance
Edit app/guides.mjs, rebuild, then print /handbook.html on a local static server with backgrounds and CSS page size enabled. Save to public/Relay-runbooks.pdf and rebuild to include it. Confirm four landscape pages.

## Credits
- [Founder Customer Onboarding OS](https://github.com/shubham1502-hue/founder-customer-onboarding-os/tree/5d86dda) onboarding age bands and exception queue, adapted for coaching.
- [Meeting Prep Agent](https://github.com/aehirota/meeting-prep-agent/tree/6c12527) critic provenance and length constraints adapted into local JavaScript checks. No Python agent pipeline or paid inference.
- [Tabler](https://github.com/tabler/tabler) Core and Icons React. See reference/ for MIT notices.
