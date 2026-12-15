# Verification record

Edition: 15 December 2026. Counts are derived from the authored course objects, not manually populated dashboard claims.

## Content and implementations

- 65 chapters: 7 foundational, 24 System Design, 34 DSA.
- 390 teaching sections and 455 reader-tab combinations.
- 42,754 words in teaching material, worked examples, analyses, and solved exercises, excluding code, quizzes, and visual captions.
- 131 solved exercises and 156 study-quiz questions.
- 92 executable coding problems with 358 declared sample/variation test cases.
- Reference implementations passed the declared cases.

## Interaction and state

`interaction-check.cjs` mounts each chapter's embedded and dedicated visual, advances traces, navigates all lesson tabs, checks notes/bookmarks/progress, applies inputs, tests validation, and runs every reference through the worker protocol. It also checks worker termination and rejection of input mutation where the contract forbids it.

`platform-check.cjs` covers predicted-step reveal, actual algorithm results, hidden-until-submit assessment feedback, saved answers, idempotent submission, delayed-review progression, practice-reference tracking, filtering, backup validation and merge/overwrite, skip-link focus, and project UI integration with the real API handler.

`algorithm-check.cjs` uses reproducible sequences of 1,000 AVL mutations and 1,000 range-update/query operations. It checks membership, ancestor bounds, stored heights, balance, lazy sums, empty intervals, and invalid bounds against plain reference structures.

`labs/check.cjs` checks the actual Node request handler and on-disk SQLite recovery, including cache invalidation, rate rejection, queue retries, idempotency conflicts, interrupted-job recovery, redirects, click processing, chat sessions, message replay, reconnect cursors, validation, and injected failures.

## Real-browser observations

The in-app browser successfully loaded the live static site. The following were exercised through visible UI controls:

- Desktop overview and detailed merge-sort reader.
- Interactive sorting advancement and highlighted trace pseudocode.
- A 390×844 phone viewport; the checked lesson and practice pages had no horizontal document overflow.
- A real browser worker passed all four two-sum test cases.
- Shift+Tab left the coding editor successfully.
- Assessment radio groups were exposed in the accessibility tree and explanations remained hidden before submission.
- Browser console had no unexpected errors during those learning checks.
- The Projects screen connected to the real service on port 9000. Two product reads returned database then cache sources.
- A bounded 12-request, concurrency-3 workload returned zero normal errors. Its injected-failure variant returned four errors, matching the declared every-third failure policy for that run.

These are targeted checks, not exhaustive device, screen-reader, security, distributed-correctness, or production-performance certification. Development chat identities and local synthetic workloads retain their stated limits. See `README.md` and `labs/README.md` for the operating contract.

## Learning tools update — 15 December 2026

Added explicit guest mode, a clearly labeled local admin demonstration, chapter feedback and editorial drafts, a prerequisite-aware chapter-order roadmap, 24 glossary terms, six debugging challenges, adjustable reading preferences, and an opt-in versioned service worker. New local-tool backups validate records before writing and roll back a partial storage failure; sessions are excluded. Code tabs distinguish runnable JavaScript teaching implementations from illustrative snippets.

New regression coverage: `experience-check.cjs` verifies the new routes, guest display, expiry checks on draft writes, escaped reports, settings, glossary, challenge answers, malformed backups, cache scope, local asset existence, and 300 independent algorithm-oracle comparisons. `browser-tests/learning.spec.cjs` covers semantic accessibility, phone-width page overflow, persistent theme settings, glossary filtering, and offline reloads in Chromium. The semantic accessibility subset and content-review limits are documented in `CONTENT_REVIEW.md`.

Final verification for this update: `npm test` passed all existing suites and the new learning-tools checks. `npm run build` prepared 30 allowlisted publication files. Chromium: **3 browser tests passed**, including five route accessibility/mobile checks and a reload with the network disabled. Syntax parsing covered all 44 JavaScript chapter snippets. No independent expert review or full WCAG certification is implied.

## Navigation update — 15 December 2026

Per the revised scope, removed the admin route, password verifier, login forms, and account-choice flow; all learning remains available as a guest. Replaced the permanent sidebar with a top-left transparent Menu control and a transparent, blurred drawer. Menu rows have translucent surfaces for legibility over dark content. Navigation closes on selection, Escape, close, and outside click; focus is contained while open and returns to the menu control afterward. Older editorial backup records are retained for compatibility without exposing an admin UI. No visitor tracking was added.

Regression coverage now exercises menu visibility, focus, removal of login controls, navigation, and outside-click dismissal at desktop and phone widths, alongside the existing learning and offline checks.
