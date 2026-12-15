# Code and analysis review

Review date: 15 December 2026.

The chapter reader now explicitly distinguishes JavaScript teaching implementations from illustrative protocol, configuration, SQL, and design snippets. An HTTP request/response example is not a program to paste into the JavaScript runner. Configuration examples need adaptation to the relevant product and version.

## Evidence

- `verify.cjs` checks all 65 chapters, lesson structure, 455 reader views, reference solution outputs for 92 problems and 358 declared cases, plus core trace examples and invalid inputs.
- `interaction-check.cjs` mounts all chapter visuals and executes the problem references through the practice worker, including cancellation, input preservation, and timeout behavior.
- `algorithm-check.cjs` compares AVL membership to a set and inspects ancestor bounds, heights, and balance after 1,000 mutations. Another 1,000 update/query sequences compare lazy and point segment trees with a plain array.
- `experience-check.cjs` adds 300 reproducible comparisons against independent oracles: exhaustive contiguous subarrays for maximum-subarray sum, linear search for rotated search, and exhaustive paths for grid dynamic programming.
- All 44 chapter snippets labeled JavaScript are parsed as function bodies. This catches syntax errors; snippets with dependencies still need their documented context and parsing alone does not establish behavior.
- `platform-check.cjs` verifies assessment submission, evidence tracking, spaced recall, prediction, backups, and project integration. `labs/check.cjs` checks the local HTTP/SQLite service and persistence across restart.

Complexity descriptions must include the actual implementation: array `shift`/`unshift`, copied adapters, output storage, and sorting costs can differ from an idealized deque, linked structure, or heap. The existing practice references describe these baseline limitations rather than promising the complexity of an unimplemented optimization.

## Limits

These are automated and targeted manual checks, not independent expert approval of every sentence, proof, SQL statement, or distributed-system guarantee. Passing finite cases does not establish arbitrary correctness, asymptotic complexity, or production readiness. No “perfect” or professional-certification claim is made. Use chapter reports to attach a counterexample and source when an explanation needs correction.

The browser accessibility gate checks an explicit semantic rule subset (names, labels, valid ARIA, document title and language). It does not establish complete WCAG conformance or comprehensive contrast coverage. External reference URLs are educational sources, not dependencies of the offline cache; their availability can change.
