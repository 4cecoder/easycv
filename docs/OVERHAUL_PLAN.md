# EasyCV Demo, Tracking, and Product Overhaul Plan

**Status:** Discovery plan only. No application code or deployment settings changed.
**Target:** `https://easycv-app-4ce.netlify.app/`

## What the repository currently shows

- The home page includes sample profiles. Selecting one creates a local Markdown file and submits it through the same `/api/upload` flow as a user file, then routes to `/preview/[uploadId]`.
- Upload needs a `cv_session` cookie, and the preview relies on a Convex upload record and a worker to finish processing. Therefore “demo does not work” may come from the sample upload, session creation, Convex/worker processing, or the preview state; it needs to be reproduced by stage.
- Tracking is already spread across UserMon RUM, `/api/dev/telemetry`, Convex action tracking, and API spans. Some events include upload IDs and device profile data. The site footer currently says analytics are used and links to Privacy and Terms.
- The repository’s older feature documents disagree about the current app. For example, the product page has sample loading and newer resume workflows absent from the old “What's Built” inventory. The first pass should establish the actual production experience and deployment configuration before adding features.

## Work plan

### 1. Establish a safe baseline

1. Record the deployed build, environment, configured Convex deployment, worker status, and relevant Netlify/Convex logs. Compare those with the current repository commit and config.
2. Reproduce the flow with the built-in sample using a clean browser session. Capture the first failing request, response, and backend state without uploading a real person's CV.
3. Map the paths separately: sample selection → upload/session → queued work → worker processing → preview; and email sign-in → code verification → session restore → saved resume access.
4. Use a synthetic profile for every reproduction and record expected versus actual behavior at each step.

**Exit condition:** a short, repeatable reproduction with the failing layer identified, or evidence that the deployed app currently succeeds and the original report needs a more specific symptom.

### 2. Repair the demo journey first

1. Make the sample demo reliable for a first-time visitor, with clear progress and actionable errors at upload, queue, processing, and preview stages.
2. Keep demo data synthetic and label it clearly. Confirm whether visitors should reach a useful preview without creating an account; if account creation is required for saving or exporting, introduce that request at the relevant point with a clear explanation.
3. Make retries safe and idempotent, and ensure a failed worker job cannot leave the visitor in an indefinite loading state.
4. Verify the same journey on a new session, after refresh, and on a narrow mobile viewport.

**Exit condition:** a new visitor can start the sample, reach a complete preview, understand what happened, and recover from a simulated service failure.

### 3. Make product tracking useful and privacy-conscious

1. Inventory every event producer and destination, then choose one canonical path for product events. Keep operational error/performance reporting separate only where it has a clear purpose; prevent duplicate funnel events.
2. Use a small event set: `landing_view`, `demo_started`, `upload_started`, `upload_failed`, `preview_ready`, `sign_in_started`, `sign_in_verified`, `resume_saved`, `export_started`, and `export_completed`.
3. Add stable, non-identifying properties such as flow (`sample`/`file`), outcome, file count, processing stage, and duration. Do not send resume contents, names, email addresses, raw job descriptions, filenames, or upload IDs to product analytics.
4. Review browser/device fingerprinting and identity payload collection. Minimize fields, document retention and access, and make the analytics disclosure match actual collection and user choices.
5. Confirm delivery behavior for non-2xx responses and offline sessions; use bounded retries or a clear drop policy so analytics never blocks the resume flow.
6. Review coverage for API failures and Web Vitals. The provider currently reports LCP/FID/CLS; measure INP and TTFB if the existing pipeline supports them.

**Exit condition:** a documented event schema and funnel dashboard can show where visitors stop, without putting personal resume data into analytics.

### 4. Refresh the product experience

1. Reconcile the live app, repository, deployment, and customer-facing description into one current product map. Mark stale docs and make one overview canonical.
2. Simplify the first screen around three clear choices: try sample, upload a CV, or build/edit a resume (if the existing builder is production-ready).
3. Keep the core promise visible: turn existing CV material into a polished resume, optionally tailor it to a role, preview it, then save/export.
4. Reduce competing controls and explain unfamiliar features in context. Review pricing and checkout only after preview, save, and export paths work reliably.
5. Check accessibility, mobile layout, keyboard use, loading states, and error recovery as part of each journey rather than as a final styling pass.

### 5. Implement in reviewable slices

Recommended order: (a) demo reliability and errors, (b) tracking cleanup and privacy disclosure, (c) first-screen/navigation improvements, (d) account/library improvements, then (e) pricing refinements. For each slice, define acceptance criteria first, implement against synthetic data, review security boundaries for upload/session/ownership, and verify the critical journeys before rollout.

### 6. Roll out and measure

Release behind a reversible deployment step. Monitor demo completion, preview-ready rate, upload and worker failure rate, sign-in verification, save/export completion, and stage latency. Compare against a pre-change baseline and address the largest user-visible failure before widening rollout.

## Decisions to settle during discovery

- Should the sample preview work without sign-in, and which actions require an account?
- Is email-code sign-in the intended production auth flow, or should a different flow be prioritized?
- What analytics retention period and consent behavior should EasyCV use?
- Are payment and PDF export part of the immediate customer journey, or deferred until the free flow is reliable?
- Which current resume-building features are supported for customers, and which remain experimental?

## Current implementation boundary

This document records the proposed work only. It does not change EasyCV, production configuration, telemetry destinations, or the deployed site. The repository already had unrelated working-tree changes at discovery time; those remain untouched.
