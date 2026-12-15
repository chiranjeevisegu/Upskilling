<div align="center">

# Upskilling · Forma

### Understand the concept. Watch it work. Build it yourself.

A visual learning platform for **Data Structures & Algorithms** and **System Design**, with a beginner path, executable practice, assessments, and local engineering projects.

[Live website](https://chiranjeevisegu.github.io/Upskilling/) · [Get started](#quick-start) · [Explore the curriculum](#curriculum) · [Run the projects](#hands-on-projects) · [Verify the platform](#testing)

</div>

---

## What is Forma?

> [!NOTE]
> **Why “Forma”?** **Forma** is Latin for **“form” or “shape.”** The name reflects the platform’s purpose: **giving shape to your knowledge and understanding** through clear explanations, visual learning, and hands-on practice.

Forma brings explanations, worked examples, visual execution, coding practice, and revision into one browser-based workspace. Start with programming and networking fundamentals, follow either learning track, and apply the ideas through real local HTTP and SQLite projects.

The frontend uses plain HTML, CSS, and JavaScript. It runs without a frontend build step. Learning records stay in your browser and can be exported to a validated backup file.

## Learning modes and new tools

| Feature | Behavior |
| --- | --- |
| Guest mode | Open lessons, visuals, practice, assessments, and projects without a login |
| Local admin workspace | Username `admin`; uses the separately supplied demo password. A salted PBKDF2 verifier is published, never the plaintext password. Sessions expire after 30 minutes |
| Editorial review | Save chapter correction drafts and read feedback collected in the same browser; export drafts before proposing a repository change |
| Your roadmap | Prioritizes overdue recall, then unfinished chapters in curriculum order; shows prerequisites, recorded coding gaps, and a daily study budget |
| Debugging challenges | Six independent failure scenarios with answer checks and explanations, alongside the existing progressive coding bank |
| Glossary | Search 24 definitions and open their related lessons |
| Chapter feedback | Save a contextual report locally, then optionally open and submit a GitHub issue draft |
| Reading controls | System/light/dark appearance, adjustable lesson text, and reduced-motion support |
| Offline lessons | Opt in under **Reading & offline**; caches only public lesson assets, with versioned updates |

**Admin mode is a local demonstration, not secure authentication.** A static client-side verifier can be bypassed. It does not protect private data, grant repository access, synchronize reports, or publish edits. Guest learning remains open. A secure shared admin service would require a hosted backend, which is intentionally outside this update.

The progress page exports core learning records. **Reading & offline → Export tools data** separately exports preferences, roadmap, challenge attempts, feedback, and editorial drafts; restoring this tools backup replaces the corresponding local records. Login sessions are excluded. No reports are sent automatically.

For the code audit evidence and its limits, see [CONTENT_REVIEW.md](CONTENT_REVIEW.md).

## At a glance

| Learning resource | Included |
| --- | ---: |
| Chapters | **65** |
| Beginner foundations | **7** |
| System Design chapters | **24** |
| DSA chapters | **34** |
| Teaching sections | **390** |
| Chapter visual experiences | **65** |
| Exercises with explained solutions | **131** |
| Study knowledge-check questions | **156** |
| Executable JavaScript problems | **92** |
| Declared coding test cases | **358** |
| Executable local projects | **6** |

The authored teaching material contains approximately **42,750 words**, excluding implementation code, quiz text, and visual captions. These figures are checked against the course data by the verification scripts.

## Live website

Visit **[chiranjeevisegu.github.io/Upskilling](https://chiranjeevisegu.github.io/Upskilling/)** to open the learning platform.

The frontend is hosted on GitHub Pages. For the executable HTTP/SQLite projects, run **both** the frontend and backend locally using the commands below. The backend currently accepts local frontend origins; the hosted GitHub Pages origin cannot connect to it.

## Quick start

### Requirements

- **Node.js 24 or newer** and npm for tests and executable projects.
- **Python 3**, available as `python`, for the bundled static-server command.
- A modern browser.

### 1. Clone and install

```sh
git clone https://github.com/chiranjeevisegu/Upskilling.git
cd Upskilling
npm ci
```

### 2. Start the learning website

```sh
npm start
```

Open **[http://127.0.0.1:3000](http://127.0.0.1:3000)**.

### 3. Start the optional project backend

Keep the website running. In a second terminal in the same directory:

```sh
npm run labs
```

The project service runs at **http://127.0.0.1:9000**. Open **Hands-on projects** in the website and select **Connect local lab**.

Reading lessons, using visual models, practicing code, taking assessments, and saving browser progress do not require the project backend.

> If Python is installed as `python3`, serve the frontend with `python3 -m http.server 3000 --bind 127.0.0.1` instead of `npm start`.

## A learning workflow that goes beyond reading

1. **Understand:** read prerequisites, objectives, detailed explanations, and common mistakes.
2. **Trace:** change visual inputs, advance execution, and inspect state and highlighted pseudocode.
3. **Predict:** write the next expected state change before revealing it.
4. **Implement:** solve a related problem and run its test cases.
5. **Explain:** attempt exercises before opening hints and worked solutions.
6. **Assess:** submit a separate assessment before viewing its explanations.
7. **Revisit:** follow a spaced revision plan and return to weak topics.
8. **Build:** record experiments, failures, and tradeoffs in a hands-on project notebook.

Reading completion, quiz answers, coding results, and delayed recall are separate signals. The platform does not treat a checked chapter as proof of mastery.

## Curriculum

### Start from scratch · 7 chapters

Variables, decisions and loops; functions and references; recursion and debugging; mathematics for algorithms and capacity; terminal and Git workflows; SQL fundamentals; networking fundamentals.

### Data Structures & Algorithms · 34 chapters

| Area | Topics |
| --- | --- |
| Foundations | Complexity, arrays and strings, hash maps, linked lists, stacks and queues |
| Search and sorting | Binary search, insertion sort, merge sort, three-way quicksort, heap sort, stability and invariants |
| Trees and priority | Binary trees, BSTs, heaps, AVL rotations, balanced insertion and deletion |
| Graphs | BFS/DFS, shortest paths, topological ordering, SCCs, Bellman–Ford, negative cycles, DSU and spanning trees |
| Problem-solving patterns | Backtracking, greedy interval scheduling, dynamic programming |
| Dedicated DP lessons | 0/1 knapsack, subsequences and edit distance, obstacle grids, interval DP and matrix chains |
| Advanced structures | Tries, Fenwick trees, segment trees, lazy range additions |
| Representation and strings | Matrices, bit operations, number theory, KMP and overlapping matches |

### System Design · 24 chapters

| Area | Topics |
| --- | --- |
| Request and performance foundations | Web requests, latency, throughput, concurrency, load balancing |
| Data systems | Caching, databases and indexes, replication, consistency, partitioning, queues and streams |
| Contracts and reliability | API design, authorization boundaries, idempotency, observability, recovery |
| Architecture studies | URL shortener and chat platform |
| Distributed coordination | Rate limits, consensus, leader election, distributed transactions and sagas |
| Production operations | Storage internals and WAL, isolation anomalies, service boundaries, schema migrations |
| Delivery and scale | CDNs and object storage, search indexes, canary deployments, multi-region recovery, cost estimation |

Each chapter includes a visual experience. Some use editable algorithm traces or live state models; others use guided architecture diagrams with explicit assumptions.

## Visual and interactive learning

- **Execution controls:** step forward/back, restart, and automatic playback.
- **State inspection:** arrays, pointers, maps, queues, call stacks, DP tables, graph frontiers, and lazy tags.
- **Prediction mode:** commit a prediction before seeing the next step.
- **Algorithm experiments:** sorting, binary search, sliding windows, heaps, graph traversal, DP, KMP, tries, DSU, and range queries.
- **System experiments:** cache hits/misses, invalidation, replication lag, queue growth, shard routing, token budgets, capacity limits, and cost models.
- **Worked reasoning:** invariants, complexity, failure modes, and edge cases accompany the visual models.

## Practice, assessments, and revision

### Coding arena

The arena contains **92 progressive JavaScript problems**, difficulty filters, concept search, hints, saved drafts, reference solutions, and sample/variation cases.

Solutions execute in a browser worker with a two-second time limit. Leaving a problem cancels its active worker. Selected problems also check that the input remains unchanged when the contract requires it. Reference analyses distinguish straightforward correctness baselines from more efficient target approaches.

### Assessments

Study quizzes explain answers immediately. Separate assessments retain answers and withhold explanations until submission. Mixed assessments combine fresh numeric scenarios with concept recall, and weak-topic selection uses previous results.

### Spaced revision

Successful recall on separate days advances a **1 / 3 / 7 / 14 / 30-day** schedule. Repeating within 20 hours does not advance the interval. The revision page highlights due concepts and unsuccessful coding attempts.

Passing before opening a practice reference is recorded separately from a reference-assisted attempt. This is a local study signal, not a proctored credential.

## Hands-on projects

These projects use the actual Node HTTP service and persistent SQLite database, rather than only browser simulations.

| Project | What you can test |
| --- | --- |
| Cache-backed product API | Database versus cache reads, expiry, versioned writes, invalidation, and source-load metrics |
| Token-bucket limiter | Burst capacity, timed refill, independent actor budgets, and HTTP 429 responses |
| Durable job queue | Stable operation keys, payload conflicts, retries, dead jobs, persisted results, and restart recovery |
| URL shortener | Durable mappings, HTTP redirects, input validation, and queued click analytics |
| Chat history | Development sessions, stable client message ids, retry deduplication, and reconnect cursors |
| Reliability experiments | Bounded concurrency, injected latency/errors, percentile measurements, and release decisions |

Each project includes milestones, a failure exercise, a review checklist, and an automatically saved experiment notebook.

For setup, endpoint behavior, persistence, and restart semantics, read **[labs/README.md](labs/README.md)**.

Run a bounded synthetic benchmark after starting the backend:

```sh
npm run bench
```

The harness targets the loopback project service. Its results describe that local workload, not production or cloud capacity.

## Progress, privacy, and backups

Bookmarks, notes, completion markers, drafts, assessments, revision schedules, and project notebooks are stored in the current browser.

From **My progress**, you can:

- Download a JSON backup.
- Preview a backup before importing.
- Merge recovered records while keeping existing notes and drafts by default.
- Explicitly choose to replace matching records.

The importer checks the format, supported keys, record shapes, object keys, and size limits. There is no account-based cloud sync.

Project data is stored in `labs/study.sqlite`. SQLite files and dependencies are excluded from version control. Cache entries, token budgets, development sessions, and runtime metrics reset when the backend restarts.

## Architecture

Forma has a **static learning frontend** and an **optional local project service**. GitHub Pages hosts the frontend assets; lessons, visual models, assessments, and coding execution run in the learner's browser.

### Deployment and runtime boundaries

```mermaid
flowchart TB
    Pages["GitHub Pages: chiranjeevisegu.github.io/Upskilling"]

    subgraph Device["Learner's device"]
        Static["Optional local static server: 127.0.0.1:3000"]
        Browser["Browser workspace: HTML, CSS and JavaScript"]

        subgraph Client["Browser-side learning features"]
            Reader["Curriculum and lesson reader"]
            Visuals["Visual models and execution traces"]
            Arena["Coding practice arena"]
            Worker["Browser Web Worker: solution execution"]
            Recall["Assessments and spaced revision"]
            Tools["Roadmap, glossary, challenges, reading settings"]
            Editorial["Local demo admin, reports and correction drafts"]
            Offline["Opt-in service worker: public lesson cache"]
            Projects["Hands-on project workspace"]
            Local[("Origin-scoped localStorage")]
            Backup["Validated JSON backup file"]
        end

        subgraph Backend["Optional Node.js 24+ project service"]
            API["HTTP API: 127.0.0.1:9000"]
            Runtime["In-memory cache, token buckets, sessions and metrics"]
            Jobs["Background job-processing loop"]
            SQLite[("SQLite WAL: labs/study.sqlite")]
        end
    end

    Pages -->|"HTTPS: static assets"| Browser
    Static -->|"HTTP: static assets"| Browser
    Browser --> Reader
    Browser --> Visuals
    Browser --> Arena
    Browser --> Recall
    Browser --> Tools
    Browser --> Editorial
    Browser --> Offline
    Tools --> Local
    Editorial --> Local
    Browser --> Projects
    Arena <-->|"Messages and results"| Worker
    Reader --> Local
    Arena --> Local
    Recall --> Local
    Projects --> Local
    Local <-->|"Explicit export and import"| Backup
    Projects -.->|"HTTP/JSON: local frontend origin only"| API
    API --> Runtime
    API --> SQLite
    Jobs <-->|"Claim jobs and persist effects/results"| SQLite
```

| Mode | Frontend | Project service | Available behavior |
| --- | --- | --- | --- |
| **Hosted learning** | [GitHub Pages](https://chiranjeevisegu.github.io/Upskilling/) | Not hosted | Lessons, visual models, browser coding practice, assessments, revision, and browser progress |
| **Local full workspace** | `npm start` on port 3000 | `npm run labs` on port 9000 | All learning features plus executable HTTP/SQLite project experiments |

**Connection policy:** `projects.js` targets `http://127.0.0.1:9000`. The service binds to loopback by default and permits local frontend origins. To use the project controls, open the locally served website at `http://127.0.0.1:3000`; starting only the backend does not make those controls work from GitHub Pages.

### Application components

| Component | Responsibility | Main files |
| --- | --- | --- |
| Startup and navigation | Load the ordered frontend scripts, restore hash routes, and render the workspace | `index.html`, `boot.js`, `app.js`, `learning.js`, `platform.js` |
| Authored curriculum | Store lesson explanations, objectives, implementations, exercises, and further-reading references | Course-content and topic-specialization files |
| Visual engine | Build and display stepwise traces, state tables, diagrams, and prediction controls | `visual-engine.js`, `extended-visuals.js`, `rich-visuals.js` |
| Practice runner | Manage problem selection, drafts, test cases, worker execution, and result reporting | `learning.js`, `practice-expansion.js`, `practice-additional.js` |
| Assessment and revision | Retain answers, grade submitted assessments, and schedule later recall | `assessment-engine.js` |
| Learning and editorial tools | Guest/admin modes, roadmap, glossary, feedback, challenges, reading preferences, and separate tools backup | `experience.js`, `experience.css` |
| Offline and publication | Generate a content-versioned public cache and allowlisted static artifact; validate before Actions deployment | `build-site.cjs`, `sw.js`, `.github/workflows/pages.yml` |
| Recovery | Validate, preview, merge, and restore exported browser learning records | `platform.js` |
| Project client | Send bounded requests to the local API and save experiment notebooks | `projects.js` |
| Persistent project service | Implement cache, rate-limit, queue, shortener, chat, and reliability endpoints | `labs/server.cjs` |

### How data moves

1. **Load:** GitHub Pages or the local static server returns the same frontend files. No application server is needed for the learning features.
2. **Learn and practice:** lessons and visual models execute in the browser. Coding solutions run in a Web Worker, communicate by messages, and are terminated after the two-second execution limit or when the learner leaves the problem. This is a local practice mechanism, not a remote secure judge.
3. **Remember:** browser progress, notes, drafts, assessments, and project notebooks are saved in `localStorage`. GitHub Pages and localhost are different origins, so they have separate records. Use backup export/import to move learning data between them.
4. **Experiment locally:** the local Projects workspace calls the Node HTTP service. Products, queued jobs, short-link mappings, and messages persist in SQLite. A background loop processes durable jobs, including queued click analytics; cache entries, token budgets, sessions, and metrics remain process-local.
5. **Recover:** the importer checks backup structure before applying changes. The project service recovers interrupted running jobs as queued on restart. These are separate recovery mechanisms for browser learning records and local project data.

**Technology:** plain HTML/CSS/JavaScript on the frontend; Node.js built-in HTTP, crypto, and SQLite modules for local projects; Python for the development static server. jsdom, Node assertions, VM contexts, and worker threads support the automated checks. Redis, Kafka, a cloud database, and account-based synchronization are not runtime dependencies of this implementation.

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Serve the frontend on port 3000 |
| `npm run labs` | Start the local project backend on port 9000 |
| `npm run bench` | Run the bounded loopback benchmark |
| `npm run check` | Check content integrity and reference implementations |
| `npm test` | Run all content, interaction, platform, algorithm, and persistent-backend checks |

## Testing

```sh
npm test
```

| Suite | Coverage |
| --- | --- |
| `verify.cjs` | Course structure, reader views, reference solutions, and core trace results |
| `interaction-check.cjs` | Every chapter visual, lesson navigation, saved state, input validation, coding workers, cancellation, and mutation contracts |
| `platform-check.cjs` | Prediction mode, assessment submission, delayed recall, filters, project UI/API integration, and backup recovery |
| `algorithm-check.cjs` | 1,000 AVL mutation sequences and 1,000 range-update/query sequences checked against structural invariants and plain references |
| `labs/check.cjs` | Cache, limits, retries, idempotency, redirects, chat, validation, and on-disk SQLite restart recovery |

Desktop and phone-sized layouts, real browser workers, keyboard navigation, assessment behavior, and live project requests have also been exercised. See **[VALIDATION.md](VALIDATION.md)** for the verification record and its limits.

## Repository map

```text
Upskilling/
├── index.html                  # Frontend entry point
├── app.js                      # Workspace shell and core curricula
├── learning.js                 # Reader and coding arena
├── platform.js                 # Navigation, backup, and feature integration
├── assessment-engine.js        # Assessments and spaced revision
├── projects.js                 # Executable-project UI
├── *content*.js                # Authored course content
├── *specializations*.js        # Dedicated topic lessons
├── visual-engine.js            # Core visual models
├── extended-visuals.js          # Additional traces
├── rich-visuals.js              # Detailed state tables and trace logic
├── practice-*.js               # Progressive problem bank
├── *.css                       # Responsive interface styles
├── labs/
│   ├── server.cjs              # Local HTTP/SQLite project backend
│   ├── benchmark.cjs           # Bounded loopback workload
│   ├── check.cjs               # Persistent-backend checks
│   └── README.md               # Project setup and experiments
├── *check.cjs                  # Interaction and invariant suites
├── verify.cjs                  # Content/reference verification
└── VALIDATION.md               # Verification record
```

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `python` is not recognized | Install Python 3 on PATH, or use the documented `python3` alternative |
| A port is already in use | Stop the previous local server before starting another instance on the same port |
| Projects cannot connect | Run `npm start` and `npm run labs`, open the local frontend on port 3000, then select **Connect local lab**. The GitHub Pages origin is not allowed by the current local API policy |
| SQLite is unavailable | Use Node.js 24 or newer |
| Progress differs in another browser | Export from the original browser and import the backup in the new one |
| Fonts do not load offline | The interface falls back to system fonts; the optional Google Fonts request is not required for lessons |

## Scope

Forma is a local learning platform. The examples state their assumptions, and the projects expose real implementation behavior within a deliberately bounded development environment.

- Visual models are teaching tools, not complete implementations of every distributed protocol.
- The coding worker is a local practice runner, not a secure multi-user judge; sample cases cannot prove arbitrary correctness, complexity, or technique.
- Chat uses HTTP send and cursor polling. Its selectable Alice/Bob identities are development fixtures, not production identity verification.
- Assessments and completion markers guide study; they do not certify professional competence.
- The frontend is hosted at **[chiranjeevisegu.github.io/Upskilling](https://chiranjeevisegu.github.io/Upskilling/)**. Executable projects still require the separately running local backend; GitHub Pages does not run the Node.js/SQLite service.

## Contributing

For a useful improvement, include a reproducible problem, the relevant lesson or feature, and the expected behavior. For code changes, run `npm test`. For teaching content, check the explanation, assumptions, example trace, implementation, and exercise answers together.

Further-reading references are linked within the lessons. Explanations, examples, and visual models are authored for this project.

## Checked publication workflow

Run `npm test`, `npm run build`, and `npm run test:browser` (after `npx playwright install chromium`). `build-site.cjs` copies only the frontend’s declared HTML/CSS/JavaScript assets into `.site`; project databases, test code, dependencies, credentials, and the local backend are excluded. Run `node preview-server.cjs` to serve this built artifact on port 3100.

The Pages workflow validates every main-branch push and pull request. Publication depends on successful Node and Chromium checks. In **Repository Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source to use this gated workflow. Branch-based native Pages publication must not remain enabled if you want this workflow to be the sole deployment gate. Once configured, a successful main-branch push updates the live website automatically; local edits alone do not update it.

Offline installation requires HTTPS or localhost. A new cache version installs atomically and activates after existing site tabs close; it does not reload an unfinished coding attempt. Reopen online after updates, then close older tabs. External links and executable local project services remain outside offline support.
