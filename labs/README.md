# Executable local projects

Requires Node 24 or newer. Run `npm run labs` from the workspace. The service binds **127.0.0.1:9000** and persists study data in `labs/study.sqlite` using SQLite WAL. From the website, open **Projects**, connect, and run the scenario controls. The website's static server can run separately with `npm start`.

The two chat identities are intentionally selectable development fixtures, not verified real accounts. This local lab is not a production-ready authentication service. No email, cloud account, or paid infrastructure is used.

## Projects and experiments

1. **Cache:** read `/api/product` twice and observe database versus cache. Update price through `POST /api/product`, read again, and test expiry after three seconds. Compare cache metrics.
2. **Token bucket:** make a burst of `POST /api/limit` requests under one `X-Study-Actor`. Observe five initial tokens, 429 responses, and refill at two per second. Explain why separate processes would need shared atomic coordination.
3. **Durable queue:** submit an uppercase job with `key`, `text`, and `failUntil`. Inspect `/api/jobs`, duplicate the same key, try a different payload under it, restart the service, and inspect persisted status. Jobs retry up to three attempts; poison jobs become dead. The effect and completed status commit together locally.
4. **Shortener:** create a URL through `/api/links`, resolve `/r/:code`, and inspect click analytics after the worker advances. The redirect enqueues a durable analytics job; it does not wait for analytics processing.
5. **Chat:** choose Alice or Bob through `/api/session`; send with bearer token and stable clientId. Retry the same message, then fetch `/api/messages?after=<cursor>` to recover history. This capstone uses HTTP send plus cursor-based polling, not a claimed WebSocket implementation.
6. **Reliability:** change delay and failEvery on `/api/work`. Run `npm run bench` for a bounded loopback benchmark and compare the output after changing a declared assumption.

## Project completion evidence

For each project, record the contract, edge cases, measured observations, a failure scenario, and limitations. The website keeps checklists and experiment output; these are local learning records, not an externally verified credential.

## Data and restart

Jobs, links, products, and messages persist. On restart, interrupted running jobs return to queued. Cache entries, token budgets, development sessions, and runtime metrics reset. A local durable transaction prevents duplicate uppercase/click effects within its SQLite boundary; this does not establish exactly-once external email or payment delivery.
