import type { Course, Lesson, LessonType, Module, Review } from "@/types";

/* ------------------------------------------------------------------ *
 * Authoring helpers — keep the catalogue readable while staying typed
 * ------------------------------------------------------------------ */
type LessonSpec = [
  id: string,
  title: string,
  type: LessonType,
  duration: number,
  description: string,
  extras?: Partial<Pick<Lesson, "takeaways" | "resources" | "transcript" | "preview" | "quizId">>,
];

function mod(id: string, title: string, summary: string, lessons: LessonSpec[]): Module {
  return {
    id,
    title,
    summary,
    lessons: lessons.map(([lid, ltitle, type, duration, description, extras]) => ({
      id: lid,
      title: ltitle,
      type,
      duration,
      description,
      ...extras,
    })),
  };
}

function review(
  id: string,
  author: string,
  hue: number,
  rating: number,
  date: string,
  title: string,
  body: string,
  helpful: number,
): Review {
  return { id, author, hue, rating, date, title, body, helpful };
}

/* ------------------------------------------------------------------ *
 * Catalogue
 * ------------------------------------------------------------------ */
export const courses: Course[] = [
  /* ---------------------------------------------------------------- */
  {
    id: "c-react",
    slug: "advanced-react-patterns-performance",
    title: "Advanced React Patterns & Performance",
    subtitle: "Build interfaces that stay fast after the third feature team joins.",
    description:
      "Most React codebases do not get slow because of React. They get slow because of decisions made in week two that nobody revisits. This course works through the composition patterns, state boundaries and rendering strategies that keep a large application responsive, then measures every claim with the profiler rather than intuition.",
    category: "Web Development",
    level: "Advanced",
    instructorId: "i-priya",
    price: 129,
    originalPrice: 199,
    rating: 4.9,
    reviewCount: 3184,
    studentCount: 28450,
    updatedAt: "2026-07-22",
    language: "English",
    hue: 268,
    tags: ["React 19", "Profiling", "Suspense", "Architecture"],
    bestseller: true,
    trending: true,
    certificate: true,
    outcomes: [
      "Diagnose a render performance problem with the React Profiler instead of guessing",
      "Choose between context, a store and prop drilling using a defensible rule",
      "Design compound components that stay ergonomic across dozens of call sites",
      "Ship Suspense and streaming boundaries that improve real user metrics",
      "Write memoisation that actually pays for itself — and delete the rest",
      "Run a performance budget your team will not quietly abandon",
    ],
    requirements: [
      "Two or more years writing React in a production codebase",
      "Comfortable with hooks, TypeScript generics and browser devtools",
      "Node 20+ locally if you want to run the profiling labs",
    ],
    modules: [
      mod("m-react-1", "Rendering Mental Model", "The concepts everything else in the course depends on.", [
        ["l-react-1-1", "What actually triggers a re-render", "video", 14, "A precise walkthrough of the three things that schedule work in React — and the four things developers wrongly believe do.", {
          preview: true,
          takeaways: [
            "State updates schedule work; prop changes alone never do",
            "Context consumers re-render on provider value identity, not deep equality",
            "Parent re-render cascades stop at any memoised boundary",
          ],
          transcript: [
            "Let's start by killing a myth. Passing a new object as a prop does not, on its own, cause a re-render.",
            "What causes a re-render is a state update somewhere in the tree — and then React reconciling downward from that point.",
            "So when you see a component rendering forty times a second, the question is never 'which prop changed'. It's 'who called setState'.",
            "Open the profiler, record ten seconds of the interaction, and sort by render count. The answer is almost always three components up from where you were looking.",
          ],
          resources: [
            { label: "Render trigger cheat sheet", kind: "pdf" },
            { label: "Starter repo — profiling lab", kind: "code" },
          ],
        }],
        ["l-react-1-2", "Reading a React Profiler flame chart", "video", 19, "Record a real interaction, find the committed work, and separate genuine cost from noise.", {
          takeaways: [
            "Commit duration matters more than render duration for perceived lag",
            "Grey bars are not free — they are opportunities you already paid for",
            "Always profile with production builds; dev mode roughly doubles cost",
          ],
        }],
        ["l-react-1-3", "Reconciliation, keys and identity", "reading", 11, "Why a wrong key is a correctness bug before it is a performance bug."],
        ["l-react-1-4", "Lab: find the render storm", "lab", 25, "A dashboard re-renders 200 times per keystroke. Instrument it, find the cause, and prove your fix."],
        ["l-react-1-5", "Module 1 checkpoint", "quiz", 8, "Six questions on the rendering model before we start changing architecture.", { quizId: "q-react-1" }],
      ]),
      mod("m-react-2", "Composition Patterns That Scale", "Component APIs that stay pleasant at 50 call sites.", [
        ["l-react-2-1", "Compound components in practice", "video", 22, "Build a Select from scratch with an internal context so consumers never wire state by hand.", {
          takeaways: [
            "Expose structure, not configuration — slots beat 14 boolean props",
            "Keep the shared context private to the component folder",
            "Every compound API needs an escape hatch or teams will fork it",
          ],
        }],
        ["l-react-2-2", "Headless logic with custom hooks", "video", 17, "Separate behaviour from presentation so the same logic serves three different designs."],
        ["l-react-2-3", "The prop-explosion smell and how to reverse it", "video", 15, "A refactor of a real 23-prop card component down to a composable four-part API."],
        ["l-react-2-4", "Polymorphic components without fighting TypeScript", "reading", 13, "The `as` prop, done in a way that keeps autocomplete and does not require casting."],
        ["l-react-2-5", "Lab: refactor the notification centre", "lab", 30, "Take a rigid component with nine variants and give it a composable API without breaking callers."],
      ]),
      mod("m-react-3", "State Boundaries", "Where state lives decides how fast your app feels.", [
        ["l-react-3-1", "Context is not a state manager", "video", 16, "Why one provider at the app root is the single most common source of avoidable renders.", {
          takeaways: [
            "Split providers by update frequency, not by domain",
            "Memoise the provider value or the provider is pointless",
            "Selector-based stores exist precisely because context lacks them",
          ],
        }],
        ["l-react-3-2", "Choosing between local, lifted, and external state", "video", 18, "A decision rule you can defend in code review, with three worked examples."],
        ["l-react-3-3", "Server state is a different animal", "video", 20, "Cache keys, staleness and invalidation — and why treating fetched data as client state hurts."],
        ["l-react-3-4", "Derived state, and when it is a bug", "reading", 10, "The useEffect-to-setState pattern that quietly doubles your render count."],
        ["l-react-3-5", "Module 3 checkpoint", "quiz", 9, "Seven questions on state placement and its performance consequences.", { quizId: "q-react-2" }],
      ]),
      mod("m-react-4", "Rendering Performance", "Measure, change one thing, measure again.", [
        ["l-react-4-1", "memo, useMemo, useCallback — the real cost model", "video", 21, "Each one has a price. This lesson quantifies it so you stop applying them reflexively.", {
          takeaways: [
            "Memoisation trades allocation and comparison cost for skipped renders",
            "It only wins when the skipped subtree is genuinely expensive",
            "The compiler changes this calculus — but not the mental model",
          ],
        }],
        ["l-react-4-2", "Virtualising long lists correctly", "video", 24, "Windowing with dynamic heights, sticky headers, and keyboard accessibility intact."],
        ["l-react-4-3", "Transitions, deferred values and input responsiveness", "video", 19, "Keep typing at 60fps while an expensive list filters behind it."],
        ["l-react-4-4", "Lab: bring a 900ms interaction under 100ms", "lab", 35, "A guided optimisation with a fixed budget — you must justify every change with a measurement."],
      ]),
      mod("m-react-5", "Production Readiness", "Making the wins survive the next six sprints.", [
        ["l-react-5-1", "Suspense boundaries and streaming UI", "video", 23, "Place boundaries where they improve perceived load, not where the data happens to live."],
        ["l-react-5-2", "Error boundaries that are actually useful", "video", 14, "Granularity, retry affordances, and what to send to your error tracker."],
        ["l-react-5-3", "Performance budgets in CI", "video", 18, "Wire bundle size and interaction latency into the pipeline so regressions fail the build."],
        ["l-react-5-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-react-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-nextjs",
    slug: "fullstack-nextjs-masterclass",
    title: "Full-Stack Next.js 15 Masterclass",
    subtitle: "Server components, caching and deployment for teams shipping weekly.",
    description:
      "The App Router changed where your code runs, and most of the confusion in Next.js projects traces back to that one fact. This course builds a production application end to end — auth, data access, mutations, caching, and deployment — while making the server/client boundary explicit at every step.",
    category: "Web Development",
    level: "Intermediate",
    instructorId: "i-priya",
    price: 119,
    originalPrice: 179,
    rating: 4.8,
    reviewCount: 2140,
    studentCount: 19760,
    updatedAt: "2026-08-02",
    language: "English",
    hue: 232,
    tags: ["Next.js 15", "Server Components", "Caching", "Deployment"],
    trending: true,
    certificate: true,
    outcomes: [
      "Explain exactly which code runs on the server and which ships to the browser",
      "Design a data-access layer that is safe to call from a server component",
      "Use the four Next.js caches deliberately instead of by accident",
      "Handle mutations with server actions, including optimistic UI and error states",
      "Structure route groups and layouts for an app with three user roles",
      "Ship to production with sensible observability and rollback",
    ],
    requirements: [
      "Solid React fundamentals — hooks, composition, controlled inputs",
      "Basic familiarity with HTTP and REST",
      "Node 20+ and a package manager installed",
    ],
    modules: [
      mod("m-next-1", "The App Router Model", "Where your code runs, and why it matters.", [
        ["l-next-1-1", "Server components, plainly explained", "video", 18, "What a server component is, what it cannot do, and the one rule that resolves most confusion.", {
          preview: true,
          takeaways: [
            "Server components never ship their code to the browser",
            "'use client' marks an entry point, not a single file",
            "You can pass server-rendered children into client components",
          ],
          transcript: [
            "A server component is a component that runs once, on the server, and sends its output — not its source — to the browser.",
            "That single sentence resolves about eighty percent of the questions I get about the App Router.",
            "It explains why you can query a database directly inside one. It explains why you cannot use useState in one.",
            "And it explains the rule that trips everyone up: 'use client' is not a file marker. It's a boundary. Everything imported below it joins the client bundle.",
          ],
          resources: [{ label: "Server vs client decision tree", kind: "pdf" }],
        }],
        ["l-next-1-2", "Layouts, templates and route groups", "video", 16, "Structure an app with marketing, dashboard and admin sections that share nothing by accident."],
        ["l-next-1-3", "Loading and error UI as first-class routes", "video", 13, "Streaming skeletons that improve perceived speed rather than just filling space."],
        ["l-next-1-4", "Lab: scaffold a three-role app shell", "lab", 28, "Build the routing skeleton you will use for the rest of the course."],
        ["l-next-1-5", "Module 1 checkpoint", "quiz", 8, "Six questions on the server/client boundary.", { quizId: "q-next-1" }],
      ]),
      mod("m-next-2", "Data Access", "Fetching without leaking secrets or blocking the page.", [
        ["l-next-2-1", "A data-access layer you can trust", "video", 20, "Centralise queries, enforce authorisation at the boundary, and keep secrets off the client."],
        ["l-next-2-2", "Parallel and sequential fetching", "video", 15, "Waterfalls are the default. This lesson shows how to notice and remove them."],
        ["l-next-2-3", "Streaming with Suspense", "video", 17, "Send the shell immediately and let slow sections arrive when they are ready."],
        ["l-next-2-4", "Lab: kill the waterfall", "lab", 26, "A dashboard takes 2.4s to first paint because of nested awaits. Fix it."],
      ]),
      mod("m-next-3", "Caching, Deliberately", "The part of Next.js that surprises teams in production.", [
        ["l-next-3-1", "The four caches and who owns them", "video", 22, "Request memoisation, the data cache, the full route cache and the router cache — separated clearly.", {
          takeaways: [
            "Request memoisation is per-render; the data cache is persistent",
            "revalidateTag is the safest invalidation primitive for most teams",
            "A cached page that shows stale prices is a business bug, not a tech one",
          ],
        }],
        ["l-next-3-2", "Revalidation strategies that match the business", "video", 18, "Time-based, tag-based and on-demand — chosen by how stale the data is allowed to be."],
        ["l-next-3-3", "Dynamic rendering and its cost", "reading", 12, "What forces a route dynamic, and how to check before you deploy."],
        ["l-next-3-4", "Module 3 checkpoint", "quiz", 9, "Seven questions on caching behaviour.", { quizId: "q-next-2" }],
      ]),
      mod("m-next-4", "Mutations & Forms", "Writes, validation, and the states users actually see.", [
        ["l-next-4-1", "Server actions end to end", "video", 21, "Progressive enhancement, validation, and returning typed errors to the form."],
        ["l-next-4-2", "Optimistic UI without lying to the user", "video", 16, "useOptimistic, rollback on failure, and how to word the failure message."],
        ["l-next-4-3", "File uploads and long-running work", "video", 19, "Move the slow part off the request path and report progress honestly."],
        ["l-next-4-4", "Lab: build the enrolment flow", "lab", 32, "A complete create-update-delete flow with validation and optimistic feedback."],
      ]),
      mod("m-next-5", "Ship It", "From localhost to a URL you would show a client.", [
        ["l-next-5-1", "Environment configuration and secrets", "video", 14, "A layout that keeps server-only values genuinely server-only."],
        ["l-next-5-2", "Observability: logs, traces and Web Vitals", "video", 17, "Know that something is slow before your users tell you."],
        ["l-next-5-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-next-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-ts",
    slug: "typescript-in-depth",
    title: "TypeScript in Depth for Product Teams",
    subtitle: "Types that catch real bugs without turning your codebase into a puzzle.",
    description:
      "There are two ways to fail with TypeScript: type everything as `any`, or write types so clever nobody can change the code. This course teaches the middle path used by teams that ship — modelling your domain accurately, making illegal states unrepresentable, and knowing when to stop.",
    category: "Web Development",
    level: "Intermediate",
    instructorId: "i-marcus",
    price: 99,
    originalPrice: 149,
    rating: 4.8,
    reviewCount: 1876,
    studentCount: 31480,
    updatedAt: "2026-06-18",
    language: "English",
    hue: 196,
    tags: ["TypeScript", "Generics", "Domain Modelling", "Migration"],
    bestseller: true,
    certificate: true,
    outcomes: [
      "Model a domain so that invalid states fail to compile",
      "Write generics that improve autocomplete rather than obscure it",
      "Read and fix the intimidating half of TypeScript error messages",
      "Type an API boundary once and derive everything else from it",
      "Migrate a JavaScript codebase incrementally without a freeze",
      "Recognise when a type is too clever and simplify it",
    ],
    requirements: [
      "Working JavaScript knowledge, including promises and modules",
      "Some exposure to TypeScript syntax — you have annotated a function before",
    ],
    modules: [
      mod("m-ts-1", "Foundations, Properly", "The parts everyone skips and later regrets.", [
        ["l-ts-1-1", "Structural typing and what it implies", "video", 15, "Why TypeScript accepts a shape it has never seen — and the bugs that hide in that flexibility.", {
          preview: true,
          takeaways: [
            "Compatibility is by shape, not by name",
            "Excess property checks only fire on object literals",
            "Branded types recover nominal behaviour when you need it",
          ],
        }],
        ["l-ts-1-2", "Unions, narrowing and control flow analysis", "video", 18, "How the compiler tracks what a value can be as it moves through your code."],
        ["l-ts-1-3", "unknown, never, and the death of any", "video", 14, "A practical replacement policy for every `any` currently in your codebase."],
        ["l-ts-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on the type system fundamentals.", { quizId: "q-ts-1" }],
      ]),
      mod("m-ts-2", "Modelling the Domain", "Make the wrong thing impossible to write.", [
        ["l-ts-2-1", "Discriminated unions as a design tool", "video", 20, "Replace optional-field soup with states that carry exactly the data they need.", {
          takeaways: [
            "A loading state should not have a `data` field at all",
            "One literal discriminant unlocks exhaustive checking",
            "Exhaustiveness via `never` turns new cases into compile errors",
          ],
        }],
        ["l-ts-2-2", "Branded and opaque types", "video", 13, "Stop passing a UserId where an OrderId belongs, without runtime cost."],
        ["l-ts-2-3", "Parse, don't validate", "video", 19, "Push uncertainty to the edge of the system so the core stays honest."],
        ["l-ts-2-4", "Lab: model a checkout state machine", "lab", 30, "Eight states, twelve transitions, zero impossible combinations."],
      ]),
      mod("m-ts-3", "Generics & Inference", "Powerful without being unreadable.", [
        ["l-ts-3-1", "Generic functions that infer well", "video", 21, "Parameter ordering, constraints and defaults — and how each affects autocomplete."],
        ["l-ts-3-2", "Conditional and mapped types in moderation", "video", 23, "The three patterns worth knowing, and the ones to leave in library code."],
        ["l-ts-3-3", "Template literal types for real APIs", "video", 16, "Type-safe route builders and event names with genuine payoff."],
        ["l-ts-3-4", "Module 3 checkpoint", "quiz", 9, "Seven questions on generics and inference.", { quizId: "q-ts-2" }],
      ]),
      mod("m-ts-4", "In the Real Codebase", "Migration, tooling and team conventions.", [
        ["l-ts-4-1", "Incremental migration without a freeze", "video", 22, "File-by-file strictness, allowJs, and the order that minimises churn."],
        ["l-ts-4-2", "Typing the API boundary once", "video", 18, "Generate or derive client types so the contract cannot drift silently."],
        ["l-ts-4-3", "Reading horrifying error messages", "video", 17, "A repeatable method for the 200-line errors that make people give up."],
        ["l-ts-4-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-ts-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-uxui",
    slug: "product-design-systems-figma",
    title: "Product Design Systems with Figma",
    subtitle: "From a component library nobody uses to a system teams adopt on their own.",
    description:
      "A design system is an internal product with users, a roadmap and a support burden. This course covers the craft — tokens, variables, component APIs, accessibility — and the operating model that decides whether any of it gets used.",
    category: "Design",
    level: "Intermediate",
    instructorId: "i-sofia",
    price: 109,
    originalPrice: 159,
    rating: 4.9,
    reviewCount: 1542,
    studentCount: 26740,
    updatedAt: "2026-07-05",
    language: "English",
    hue: 330,
    tags: ["Figma", "Design Tokens", "Accessibility", "Design Ops"],
    bestseller: true,
    certificate: true,
    outcomes: [
      "Build a token architecture that survives a full rebrand",
      "Design component APIs with variants and properties engineers can map 1:1",
      "Audit an existing product and produce a prioritised consolidation plan",
      "Meet WCAG 2.2 AA contrast and focus requirements by construction",
      "Run a contribution model that does not bottleneck on one person",
      "Measure adoption and report it to leadership credibly",
    ],
    requirements: [
      "Comfortable in Figma — frames, auto layout, components",
      "Some experience shipping product UI with engineers",
    ],
    modules: [
      mod("m-ux-1", "Foundations & Tokens", "The layer everything else inherits from.", [
        ["l-ux-1-1", "Three-tier token architecture", "video", 17, "Primitive, semantic and component tokens — and why skipping the middle tier costs you a rebrand.", {
          preview: true,
          takeaways: [
            "Primitives name colour; semantics name intent",
            "Components should never reference a primitive directly",
            "Theming is nearly free once semantics exist",
          ],
        }],
        ["l-ux-1-2", "Typography scales that hold up", "video", 15, "Choose a ratio, set line heights by role, and stop eyeballing sizes per screen."],
        ["l-ux-1-3", "Spacing, density and the 4pt grid", "video", 12, "One scale, applied consistently, does more for polish than any single visual choice."],
        ["l-ux-1-4", "Figma variables and modes in practice", "video", 19, "Light, dark and compact modes wired so a single switch drives the whole file."],
        ["l-ux-1-5", "Module 1 checkpoint", "quiz", 8, "Six questions on tokens and foundations.", { quizId: "q-ux-1" }],
      ]),
      mod("m-ux-2", "Component Craft", "APIs, not just artwork.", [
        ["l-ux-2-1", "Designing a component API", "video", 21, "Variants, boolean properties and slots — modelled to match how engineers will build it."],
        ["l-ux-2-2", "States: the ones everyone forgets", "video", 16, "Hover, focus-visible, active, disabled, loading, error, empty — specified once, reused everywhere."],
        ["l-ux-2-3", "Composition over configuration", "video", 14, "When to add a variant and when to break the component apart instead."],
        ["l-ux-2-4", "Lab: build a data table component", "lab", 34, "Sorting, selection, density and empty states in a single well-documented component."],
      ]),
      mod("m-ux-3", "Accessibility by Construction", "Cheaper than retrofitting, every time.", [
        ["l-ux-3-1", "Contrast, colour and the 4.5:1 reality", "video", 15, "Build a palette that passes AA before it reaches engineering."],
        ["l-ux-3-2", "Focus order and keyboard journeys", "video", 17, "Specify tab order in the design file so it does not get invented in code."],
        ["l-ux-3-3", "Annotating for screen readers", "reading", 13, "Roles, labels and live regions expressed in a way developers can act on."],
        ["l-ux-3-4", "Module 3 checkpoint", "quiz", 9, "Seven questions on accessible design decisions.", { quizId: "q-ux-2" }],
      ]),
      mod("m-ux-4", "Adoption & Operations", "The half that determines whether the system lives.", [
        ["l-ux-4-1", "Contribution models that scale", "video", 18, "Federated, centralised and hybrid — with the staffing each one assumes."],
        ["l-ux-4-2", "Versioning and breaking changes", "video", 16, "Communicate a breaking change so teams migrate instead of forking."],
        ["l-ux-4-3", "Measuring adoption honestly", "video", 19, "Detach rates, coverage and the metric that finally convinced our leadership."],
        ["l-ux-4-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-ux-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-ds",
    slug: "data-analysis-python-pandas",
    title: "Data Analysis with Python & Pandas",
    subtitle: "Go from raw CSV to a decision your stakeholders trust.",
    description:
      "Analysis rarely fails at the modelling step. It fails at the messy join, the silently dropped rows, the chart that implies causation. This course teaches the full path — load, clean, reshape, visualise, communicate — using datasets with the exact problems real data has.",
    category: "Data Science",
    level: "Beginner",
    instructorId: "i-daniel",
    price: 89,
    originalPrice: 139,
    rating: 4.7,
    reviewCount: 2903,
    studentCount: 39120,
    updatedAt: "2026-05-28",
    language: "English",
    hue: 152,
    tags: ["Python", "Pandas", "Cleaning", "Visualisation"],
    bestseller: true,
    certificate: true,
    outcomes: [
      "Load, inspect and profile an unfamiliar dataset in under ten minutes",
      "Clean missing, duplicated and inconsistent records defensibly",
      "Reshape data with groupby, pivot and merge without silent row loss",
      "Build charts that answer a question rather than decorate a slide",
      "Write analysis notebooks a colleague can rerun six months later",
      "Present findings with the uncertainty stated plainly",
    ],
    requirements: [
      "Basic Python — variables, functions, loops",
      "No statistics background required",
      "Python 3.11+ or a free Colab account",
    ],
    modules: [
      mod("m-ds-1", "Getting Data In", "The first hour with a new dataset.", [
        ["l-ds-1-1", "DataFrames and Series, concretely", "video", 16, "The two objects everything in pandas is built from, explained through one real file.", {
          preview: true,
          takeaways: [
            "A DataFrame is a dict of Series sharing an index",
            "The index is not a column — that distinction causes most beginner bugs",
            "dtypes decide what operations are even available",
          ],
        }],
        ["l-ds-1-2", "Reading messy CSVs and Excel exports", "video", 18, "Encodings, thousands separators, merged header rows — the things that break read_csv."],
        ["l-ds-1-3", "Profiling a dataset in ten minutes", "video", 14, "A repeatable checklist that surfaces the problems before you build on them."],
        ["l-ds-1-4", "Lab: profile the sales export", "lab", 25, "A 60k-row export with four deliberate data-quality traps. Find all of them."],
        ["l-ds-1-5", "Module 1 checkpoint", "quiz", 8, "Six questions on loading and profiling.", { quizId: "q-ds-1" }],
      ]),
      mod("m-ds-2", "Cleaning Without Lying", "Every cleaning decision is an editorial one.", [
        ["l-ds-2-1", "Missing data: drop, fill, or flag", "video", 19, "Three strategies, the assumption each makes, and how to document your choice."],
        ["l-ds-2-2", "Duplicates and near-duplicates", "video", 15, "Exact matches are easy. This covers the ones that differ by whitespace and case."],
        ["l-ds-2-3", "Types, dates and categories", "video", 17, "Fix dtypes early and half your later bugs disappear."],
        ["l-ds-2-4", "Lab: clean and document", "lab", 28, "Produce a cleaned dataset plus a changelog defending each decision."],
      ]),
      mod("m-ds-3", "Reshaping & Aggregation", "Where the analysis actually happens.", [
        ["l-ds-3-1", "groupby, properly understood", "video", 22, "Split-apply-combine, with the four aggregation shapes you will use constantly."],
        ["l-ds-3-2", "Merges and the rows you lose", "video", 20, "Join types, key cardinality, and always checking row counts before and after."],
        ["l-ds-3-3", "Pivot, melt and tidy data", "video", 16, "Move between wide and long deliberately instead of by trial and error."],
        ["l-ds-3-4", "Module 3 checkpoint", "quiz", 9, "Seven questions on reshaping and joins.", { quizId: "q-ds-2" }],
      ]),
      mod("m-ds-4", "Communicating Findings", "An analysis nobody acts on did not happen.", [
        ["l-ds-4-1", "Charts that answer a question", "video", 18, "Pick the mark from the question, not from the chart menu."],
        ["l-ds-4-2", "Notebooks a colleague can rerun", "video", 15, "Structure, seeds, and the parameters that belong at the top of the file."],
        ["l-ds-4-3", "Presenting uncertainty without hedging", "video", 17, "Say what you know, what you assumed, and what would change your mind."],
        ["l-ds-4-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-ds-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-ml",
    slug: "applied-machine-learning-foundations",
    title: "Applied Machine Learning Foundations",
    subtitle: "The decisions that determine whether a model ever reaches production.",
    description:
      "Fitting a model is the easy part. This course concentrates on everything around it: framing the problem, building an evaluation you trust, handling leakage, and deciding whether the thing is good enough to ship.",
    category: "Data Science",
    level: "Advanced",
    instructorId: "i-aisha",
    price: 149,
    originalPrice: 219,
    rating: 4.8,
    reviewCount: 1128,
    studentCount: 22880,
    updatedAt: "2026-07-11",
    language: "English",
    hue: 22,
    tags: ["Machine Learning", "Evaluation", "Feature Engineering", "MLOps"],
    trending: true,
    certificate: true,
    outcomes: [
      "Translate a business problem into a modelling problem — or reject it",
      "Build validation splits that reflect how the model will actually be used",
      "Detect and eliminate the four common sources of leakage",
      "Choose metrics that match the cost of each error type",
      "Interpret a model well enough to defend it to a non-technical stakeholder",
      "Plan monitoring and retraining before launch, not after",
    ],
    requirements: [
      "Comfortable with Python and pandas",
      "Basic probability and linear algebra",
      "Some prior exposure to scikit-learn",
    ],
    modules: [
      mod("m-ml-1", "Framing the Problem", "Most failed projects fail here.", [
        ["l-ml-1-1", "From business question to target variable", "video", 19, "The translation step, with three examples where the obvious target was wrong.", { preview: true }],
        ["l-ml-1-2", "When not to use machine learning", "video", 14, "Four situations where a rule, a query or a heuristic beats a model."],
        ["l-ml-1-3", "Baselines you must beat", "video", 13, "If you cannot state the baseline, you cannot claim an improvement."],
        ["l-ml-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on problem framing.", { quizId: "q-ml-1" }],
      ]),
      mod("m-ml-2", "Evaluation You Can Trust", "The most under-taught skill in the field.", [
        ["l-ml-2-1", "Splits that match deployment", "video", 20, "Random, temporal and grouped splits — and the cost of choosing wrong."],
        ["l-ml-2-2", "Leakage: four ways it happens", "video", 22, "Target leakage, train-test contamination, temporal leakage and group leakage."],
        ["l-ml-2-3", "Choosing a metric by error cost", "video", 18, "Precision, recall and calibration framed as business decisions."],
        ["l-ml-2-4", "Lab: find the leak", "lab", 32, "A model scores 0.98 AUC. Something is wrong. Find it."],
      ]),
      mod("m-ml-3", "Features & Models", "Where effort actually pays off.", [
        ["l-ml-3-1", "Feature engineering that generalises", "video", 21, "Encoding, scaling and interactions — with the pipeline discipline that prevents leakage."],
        ["l-ml-3-2", "Linear models, trees and gradient boosting", "video", 24, "When each wins, and why boosted trees remain the default for tabular data."],
        ["l-ml-3-3", "Tuning without fooling yourself", "video", 17, "Nested validation and the multiple-comparisons trap."],
        ["l-ml-3-4", "Module 3 checkpoint", "quiz", 9, "Seven questions on features and model selection.", { quizId: "q-ml-2" }],
      ]),
      mod("m-ml-4", "Into Production", "Latency, drift and the retraining loop.", [
        ["l-ml-4-1", "Serving under a latency budget", "video", 19, "Batch, online and hybrid — with the trade-off table."],
        ["l-ml-4-2", "Monitoring drift and degradation", "video", 20, "What to log on day one so you can diagnose month six."],
        ["l-ml-4-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-ml-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-aws",
    slug: "aws-solutions-architect-essentials",
    title: "AWS Solutions Architect Essentials",
    subtitle: "Design cloud architecture with the operational bill attached.",
    description:
      "Reference architectures are easy to draw and expensive to run. This course covers the core AWS services through the lens of the three questions that matter in review: what happens when it fails, what does it cost at 10x, and who gets paged.",
    category: "Cloud & DevOps",
    level: "Intermediate",
    instructorId: "i-tobias",
    price: 139,
    originalPrice: 199,
    rating: 4.8,
    reviewCount: 2456,
    studentCount: 24310,
    updatedAt: "2026-06-30",
    language: "English",
    hue: 40,
    tags: ["AWS", "Networking", "Cost", "Reliability"],
    bestseller: true,
    certificate: true,
    outcomes: [
      "Design a VPC layout that supports growth without renumbering",
      "Choose between EC2, ECS, Lambda and Fargate with a cost model",
      "Apply IAM least privilege in a way teams can actually work with",
      "Build multi-AZ resilience and state the resulting RTO and RPO",
      "Forecast and control spend before the invoice arrives",
      "Pass an architecture review with the trade-offs written down",
    ],
    requirements: [
      "Basic networking — subnets, routing, DNS",
      "Command-line comfort",
      "An AWS free-tier account for the labs",
    ],
    modules: [
      mod("m-aws-1", "Core Building Blocks", "The services every architecture touches.", [
        ["l-aws-1-1", "Regions, AZs and blast radius", "video", 16, "Design decisions that determine what a single failure can take down.", { preview: true }],
        ["l-aws-1-2", "VPC design that scales", "video", 22, "CIDR planning, subnet tiers and the mistakes that force a rebuild."],
        ["l-aws-1-3", "IAM without becoming the bottleneck", "video", 20, "Roles, policies and permission boundaries that stay least-privilege in practice."],
        ["l-aws-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on core AWS building blocks.", { quizId: "q-aws-1" }],
      ]),
      mod("m-aws-2", "Compute & Storage", "Picking the right primitive.", [
        ["l-aws-2-1", "EC2, ECS, Fargate and Lambda compared", "video", 23, "A decision table built on cost, cold starts and operational load."],
        ["l-aws-2-2", "S3 patterns and lifecycle economics", "video", 18, "Storage classes, lifecycle rules and the retrieval costs people forget."],
        ["l-aws-2-3", "Databases: RDS, Aurora and DynamoDB", "video", 24, "Access patterns first, engine second."],
        ["l-aws-2-4", "Lab: right-size a workload", "lab", 30, "An over-provisioned stack costing $9,400/month. Cut it without hurting p99."],
      ]),
      mod("m-aws-3", "Resilience & Operations", "What happens at 3am.", [
        ["l-aws-3-1", "Multi-AZ, failover and honest RTO", "video", 21, "Design for failure and state the recovery numbers you can actually meet."],
        ["l-aws-3-2", "Observability with CloudWatch and X-Ray", "video", 19, "Metrics, alarms and traces that shorten incidents."],
        ["l-aws-3-3", "Cost control that survives quarter-end", "video", 17, "Budgets, tagging discipline and the reports leadership will ask for."],
        ["l-aws-3-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-aws-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-k8s",
    slug: "kubernetes-for-developers",
    title: "Kubernetes for Application Developers",
    subtitle: "Enough cluster knowledge to ship confidently — and debug at 3am.",
    description:
      "You do not need to run a cluster to deploy to one, but you do need a working model of what happens after `kubectl apply`. This course gives application engineers exactly that: workloads, networking, config, and a debugging method that works under pressure.",
    category: "Cloud & DevOps",
    level: "Advanced",
    instructorId: "i-tobias",
    price: 129,
    originalPrice: 189,
    rating: 4.7,
    reviewCount: 1394,
    studentCount: 17250,
    updatedAt: "2026-07-19",
    language: "English",
    hue: 212,
    tags: ["Kubernetes", "Helm", "Debugging", "CI/CD"],
    certificate: true,
    outcomes: [
      "Explain what happens between `kubectl apply` and a running pod",
      "Write manifests with correct probes, limits and rollout strategy",
      "Debug CrashLoopBackOff and ImagePullBackOff methodically",
      "Manage configuration and secrets without baking them into images",
      "Set resource requests using real usage data",
      "Ship a zero-downtime rolling deployment you have actually verified",
    ],
    requirements: [
      "Docker fundamentals — images, layers, registries",
      "Comfortable with YAML and the terminal",
      "Access to any cluster, including kind or minikube",
    ],
    modules: [
      mod("m-k8s-1", "The Object Model", "Pods, controllers and the reconciliation loop.", [
        ["l-k8s-1-1", "What happens after kubectl apply", "video", 18, "The full path from API server to a running container, narrated once, clearly.", { preview: true }],
        ["l-k8s-1-2", "Deployments, ReplicaSets and rollouts", "video", 20, "Rollout strategy, surge, and how to actually verify zero downtime."],
        ["l-k8s-1-3", "Probes: liveness, readiness, startup", "video", 17, "Three probes, three jobs — and the misconfiguration that causes restart loops."],
        ["l-k8s-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on the Kubernetes object model.", { quizId: "q-k8s-1" }],
      ]),
      mod("m-k8s-2", "Networking & Config", "How traffic and settings reach your container.", [
        ["l-k8s-2-1", "Services, Ingress and DNS", "video", 21, "Follow a request from the internet to your process, hop by hop."],
        ["l-k8s-2-2", "ConfigMaps, Secrets and the twelve-factor line", "video", 16, "Keep configuration out of images without scattering it either."],
        ["l-k8s-2-3", "Resource requests, limits and QoS", "video", 19, "Set numbers from measurements, and understand what eviction does."],
        ["l-k8s-2-4", "Lab: fix the broken deployment", "lab", 30, "Four independent faults in one manifest. Diagnose each with kubectl alone."],
      ]),
      mod("m-k8s-3", "Operating & Shipping", "Day two, and the pager.", [
        ["l-k8s-3-1", "A debugging method that works under pressure", "video", 22, "Events, logs, describe, exec — in the order that finds the answer fastest."],
        ["l-k8s-3-2", "Helm and environment promotion", "video", 20, "Values files, templating restraint, and promoting the same artefact."],
        ["l-k8s-3-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-k8s-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-growth",
    slug: "growth-marketing-analytics",
    title: "Growth Marketing Analytics",
    subtitle: "Attribution you can defend and experiments that mean something.",
    description:
      "Growth teams drown in dashboards while still guessing about what works. This course builds the measurement layer first — events, cohorts, attribution — then runs experiments on top of it that survive scrutiny from finance.",
    category: "Marketing",
    level: "Intermediate",
    instructorId: "i-hannah",
    price: 99,
    originalPrice: 149,
    rating: 4.6,
    reviewCount: 987,
    studentCount: 12470,
    updatedAt: "2026-06-09",
    language: "English",
    hue: 300,
    tags: ["Analytics", "Experimentation", "Attribution", "Retention"],
    certificate: true,
    outcomes: [
      "Design an event taxonomy that does not need rewriting in six months",
      "Build cohort retention curves and read them correctly",
      "Choose an attribution model and state its blind spots out loud",
      "Size an experiment so the result is actually conclusive",
      "Calculate payback and LTV:CAC the way finance will check it",
      "Present growth results without overclaiming causality",
    ],
    requirements: [
      "Some marketing or product analytics exposure",
      "Comfortable reading charts and basic spreadsheets",
    ],
    modules: [
      mod("m-gr-1", "Measurement Foundations", "You cannot optimise what you mis-measure.", [
        ["l-gr-1-1", "Designing an event taxonomy", "video", 18, "Naming, properties and governance that keep the schema usable at scale.", { preview: true }],
        ["l-gr-1-2", "The funnel and where it lies to you", "video", 15, "Step definitions, windows, and the drop-off that is actually a tracking bug."],
        ["l-gr-1-3", "Cohort retention curves", "video", 17, "Read a retention curve properly and stop celebrating a flattening that is not there."],
        ["l-gr-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on measurement foundations.", { quizId: "q-gr-1" }],
      ]),
      mod("m-gr-2", "Attribution & Channels", "Credit assignment without self-deception.", [
        ["l-gr-2-1", "Attribution models compared", "video", 20, "First touch, last touch, linear and data-driven — with each one's failure mode."],
        ["l-gr-2-2", "Incrementality and geo holdouts", "video", 19, "The only way to know whether a channel is adding anything."],
        ["l-gr-2-3", "Blended CAC and payback periods", "video", 16, "The metrics your CFO will actually recalculate."],
        ["l-gr-2-4", "Lab: audit a channel report", "lab", 26, "A report claims 6x ROAS. Identify the three reasons it is overstated."],
      ]),
      mod("m-gr-3", "Experimentation", "Conclusive results, not directional ones.", [
        ["l-gr-3-1", "Sizing an experiment honestly", "video", 21, "MDE, power and the duration nobody wants to hear."],
        ["l-gr-3-2", "Peeking, novelty effects and other traps", "video", 18, "Why your significant result vanished the following month."],
        ["l-gr-3-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-gr-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-brand",
    slug: "brand-storytelling-for-saas",
    title: "Brand Storytelling for SaaS",
    subtitle: "Positioning and narrative that make the product easier to sell.",
    description:
      "Feature lists do not differentiate. This course teaches positioning as a research exercise and narrative as a distribution asset — with the messaging tests to prove which version works.",
    category: "Marketing",
    level: "Beginner",
    instructorId: "i-hannah",
    price: 79,
    originalPrice: 119,
    rating: 4.6,
    reviewCount: 742,
    studentCount: 6460,
    updatedAt: "2026-04-16",
    language: "English",
    hue: 340,
    tags: ["Positioning", "Messaging", "Content", "Narrative"],
    certificate: true,
    outcomes: [
      "Run positioning research with customers rather than in a workshop",
      "Write a messaging hierarchy the whole company can repeat",
      "Turn one narrative into a quarter of coherent content",
      "Test messaging with real signal instead of internal preference",
      "Build a voice guide that survives a change of copywriter",
    ],
    requirements: ["No prior marketing experience required", "Access to a product or brand to work on"],
    modules: [
      mod("m-br-1", "Positioning", "Before you write a single headline.", [
        ["l-br-1-1", "Positioning as research, not workshop", "video", 16, "Customer interviews that surface the alternative you are truly competing against.", { preview: true }],
        ["l-br-1-2", "Competitive alternatives and unique attributes", "video", 15, "The framework, applied to a real product live."],
        ["l-br-1-3", "Module 1 checkpoint", "quiz", 8, "Six questions on positioning fundamentals.", { quizId: "q-br-1" }],
      ]),
      mod("m-br-2", "Narrative & Messaging", "One story, many surfaces.", [
        ["l-br-2-1", "The messaging hierarchy", "video", 18, "Category, promise, pillars and proof — with a template you can fill in."],
        ["l-br-2-2", "Writing a homepage that converts", "video", 20, "Structure, specificity and cutting the adjectives."],
        ["l-br-2-3", "Voice, tone and consistency", "video", 14, "A voice guide that gives writers rules rather than adjectives."],
        ["l-br-2-4", "Lab: rewrite a homepage", "lab", 28, "Take a vague SaaS homepage and rebuild it around one clear claim."],
      ]),
      mod("m-br-3", "Distribution & Proof", "Making the story travel.", [
        ["l-br-3-1", "One narrative, a quarter of content", "video", 17, "Turn a single point of view into a coherent publishing plan."],
        ["l-br-3-2", "Testing messaging with real signal", "video", 16, "Ads, landing pages and interviews as a cheap validation loop."],
        ["l-br-3-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-br-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-sec",
    slug: "practical-application-security",
    title: "Practical Application Security",
    subtitle: "Threat modelling and secure defaults for teams shipping every week.",
    description:
      "Security work fails when it arrives as a gate at the end. This course puts it where it belongs — in design review and code review — starting from real disclosed incidents and working backwards to the decision that allowed them.",
    category: "Cybersecurity",
    level: "Advanced",
    instructorId: "i-rahul",
    price: 149,
    originalPrice: 209,
    rating: 4.9,
    reviewCount: 863,
    studentCount: 14260,
    updatedAt: "2026-08-05",
    language: "English",
    hue: 12,
    tags: ["AppSec", "Threat Modelling", "OWASP", "Auth"],
    trending: true,
    certificate: true,
    outcomes: [
      "Run a threat model on a feature in under an hour",
      "Recognise the OWASP Top 10 as they appear in real pull requests",
      "Design authentication and session handling with secure defaults",
      "Prevent injection and SSRF structurally rather than by review",
      "Handle secrets, dependencies and supply chain risk pragmatically",
      "Write a security review comment that gets acted on",
    ],
    requirements: [
      "Professional experience building web applications",
      "Familiarity with HTTP, cookies and TLS basics",
    ],
    modules: [
      mod("m-sec-1", "Thinking Like an Attacker", "Structured, not paranoid.", [
        ["l-sec-1-1", "Threat modelling in one hour", "video", 20, "A lightweight STRIDE pass that fits inside a normal design review.", { preview: true }],
        ["l-sec-1-2", "Trust boundaries and data flow", "video", 17, "Draw the diagram that makes the risky edges obvious."],
        ["l-sec-1-3", "Module 1 checkpoint", "quiz", 8, "Six questions on threat modelling.", { quizId: "q-sec-1" }],
      ]),
      mod("m-sec-2", "The Vulnerabilities That Matter", "From the Top 10 to your diff.", [
        ["l-sec-2-1", "Injection, still number one", "video", 21, "SQL, command and template injection — with the structural fixes, not just escaping."],
        ["l-sec-2-2", "Broken access control in practice", "video", 23, "IDOR and missing function-level checks, shown in code that looks fine."],
        ["l-sec-2-3", "SSRF and the cloud metadata endpoint", "video", 18, "Why an innocuous URL field became a breach at three major companies."],
        ["l-sec-2-4", "Lab: exploit and patch", "lab", 34, "A deliberately vulnerable app. Find four issues, then fix them properly."],
      ]),
      mod("m-sec-3", "Auth, Secrets & Supply Chain", "The infrastructure of trust.", [
        ["l-sec-3-1", "Sessions, tokens and secure defaults", "video", 22, "Cookie attributes, rotation and revocation — with the defaults to standardise on."],
        ["l-sec-3-2", "Secrets management that developers accept", "video", 17, "Rotation, scoping and keeping credentials out of the repository."],
        ["l-sec-3-3", "Dependency and supply chain risk", "video", 19, "Triage advisories by exploitability instead of by CVSS alone."],
        ["l-sec-3-4", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-sec-final" }],
      ]),
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "c-lead",
    slug: "engineering-leadership-fundamentals",
    title: "Engineering Leadership Fundamentals",
    subtitle: "The first eighteen months, without the expensive mistakes.",
    description:
      "New engineering managers are handed a team and very little else. This course covers the concrete mechanics — one-to-ones, feedback, hiring, performance, prioritisation — with scripts for the conversations people avoid.",
    category: "Business",
    level: "Intermediate",
    instructorId: "i-elena",
    price: 109,
    originalPrice: 159,
    rating: 4.7,
    reviewCount: 1216,
    studentCount: 11540,
    updatedAt: "2026-05-14",
    language: "English",
    hue: 88,
    tags: ["Leadership", "Hiring", "Feedback", "Strategy"],
    certificate: true,
    outcomes: [
      "Run one-to-ones that surface problems before they become resignations",
      "Give corrective feedback that changes behaviour without damaging trust",
      "Design an interview loop that predicts on-the-job performance",
      "Write a performance review that is fair, specific and defensible",
      "Prioritise a roadmap against real capacity rather than optimism",
      "Handle the underperformance conversation properly",
    ],
    requirements: [
      "Currently leading a team, or about to",
      "No prior management training assumed",
    ],
    modules: [
      mod("m-ld-1", "The Core Mechanics", "The habits that compound.", [
        ["l-ld-1-1", "One-to-ones that are worth the hour", "video", 18, "Agenda ownership, the four recurring questions, and what to never use the slot for.", { preview: true }],
        ["l-ld-1-2", "Feedback that lands", "video", 19, "Specific, timely, behavioural — with scripts for three hard conversations."],
        ["l-ld-1-3", "Delegation and the trust ladder", "video", 15, "Hand over outcomes, not tasks, at a pace the person can absorb."],
        ["l-ld-1-4", "Module 1 checkpoint", "quiz", 8, "Six questions on leadership mechanics.", { quizId: "q-ld-1" }],
      ]),
      mod("m-ld-2", "Building the Team", "Hiring and growing people.", [
        ["l-ld-2-1", "Interview loops that predict performance", "video", 21, "Signal design, structured scoring and reducing your own bias."],
        ["l-ld-2-2", "Onboarding to first meaningful contribution", "video", 16, "A 30-60-90 plan with checkpoints that catch problems early."],
        ["l-ld-2-3", "Career growth and the promotion case", "video", 20, "Turn vague ambition into evidence a committee will accept."],
        ["l-ld-2-4", "Lab: write a promotion packet", "lab", 25, "Build the case for a real engineer using a structured evidence template."],
      ]),
      mod("m-ld-3", "Performance & Strategy", "The hard parts.", [
        ["l-ld-3-1", "The underperformance conversation", "video", 22, "How to open it, what to document, and how to give a genuine path back."],
        ["l-ld-3-2", "Roadmaps against real capacity", "video", 19, "Planning with the interrupt load and on-call cost included."],
        ["l-ld-3-3", "Final assessment", "quiz", 15, "Twelve questions across the full course. 70% to earn your certificate.", { quizId: "q-ld-final" }],
      ]),
    ],
  },
];

export const courseById = Object.fromEntries(courses.map((c) => [c.id, c])) as Record<string, Course>;

/* ------------------------------------------------------------------ *
 * Derived helpers
 * ------------------------------------------------------------------ */
export function allLessons(course: Course): Lesson[] {
  return course.modules.flatMap((m) => m.lessons);
}

export function lessonCount(course: Course) {
  return course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

export function totalMinutes(course: Course) {
  return course.modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.duration, 0),
    0,
  );
}

export function findLesson(courseId: string, lessonId: string) {
  const course = courseById[courseId];
  if (!course) return null;
  for (const m of course.modules) {
    const idx = m.lessons.findIndex((l) => l.id === lessonId);
    if (idx !== -1) return { course, module: m, lesson: m.lessons[idx], indexInModule: idx };
  }
  return null;
}

export function flatLessonIndex(course: Course, lessonId: string) {
  return allLessons(course).findIndex((l) => l.id === lessonId);
}

export function adjacentLessons(course: Course, lessonId: string) {
  const flat = allLessons(course);
  const i = flat.findIndex((l) => l.id === lessonId);
  return {
    prev: i > 0 ? flat[i - 1] : null,
    next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
    index: i,
    total: flat.length,
  };
}

export const categories = [
  "Web Development",
  "Data Science",
  "Design",
  "Marketing",
  "Business",
  "Cloud & DevOps",
  "Cybersecurity",
] as const;

export const levels = ["Beginner", "Intermediate", "Advanced"] as const;

/* ------------------------------------------------------------------ *
 * Reviews
 * ------------------------------------------------------------------ */
export const reviewsByCourse: Record<string, Review[]> = {
  "c-react": [
    review("r-1", "Lena Kowalski", 292, 5, "2026-07-30", "The profiler module alone paid for the course",
      "I had been reaching for useMemo on reflex for two years. Priya's cost model made me delete about forty of them and the app got measurably faster. The lab where you have to justify every change with a measurement should be mandatory reading for my whole team.", 214),
    review("r-2", "Daniel Brooks", 268, 5, "2026-07-12", "Finally, an advanced course that is actually advanced",
      "No re-explaining useState for twenty minutes. It starts where you already are and goes deeper. The compound component refactor changed how I design component APIs entirely.", 168),
    review("r-3", "Omar Haddad", 40, 4, "2026-06-24", "Excellent, though the pace is real",
      "This is not a course you finish on a Sunday afternoon. I needed two passes on the state boundaries module. Worth it — our dashboard interaction went from 900ms to under 120ms using exactly the method taught here.", 97),
    review("r-4", "Vikram Iyer", 300, 5, "2026-06-02", "The best explanation of Suspense I have found",
      "Boundary placement finally clicked. I had been putting them where the data was fetched rather than where the user perceives waiting, which is the entire point.", 143),
  ],
  "c-nextjs": [
    review("r-5", "Daniel Brooks", 268, 5, "2026-08-04", "The caching module is the reason to buy this",
      "Four caches, explained separately, with who owns each. I had been debugging stale data for weeks and the answer was in lesson three of module three.", 189),
    review("r-6", "Noah Petersen", 196, 5, "2026-07-21", "Made server components click",
      "The 'use client is a boundary, not a file marker' framing solved something I had been quietly confused about for months.", 121),
    review("r-7", "Mei Tanaka", 176, 4, "2026-06-28", "Great, wish it went further on testing",
      "Everything covered is covered well. I would have liked a module on testing server actions, but the mutation lessons are excellent as they stand.", 64),
  ],
  "c-ts": [
    review("r-8", "Carlos Mendes", 148, 5, "2026-07-08", "Practical, not academic",
      "I have bounced off type-level programming content before. This course draws a clear line between types that help a product team and types that belong in a library. That distinction is worth the price.", 232),
    review("r-9", "Arjun Nair", 258, 5, "2026-06-15", "The discriminated union module changed my code",
      "Modelling a checkout state machine so illegal states do not compile is one of those ideas that immediately makes old code look wrong. I refactored three modules the same week.", 176),
    review("r-10", "Liam O'Sullivan", 140, 4, "2026-05-30", "Strong migration guidance",
      "The incremental migration order saved us from a freeze we had already scheduled. Docked one star only because the conditional types lesson moves fast.", 88),
  ],
  "c-uxui": [
    review("r-11", "Fatima Al-Rashid", 318, 5, "2026-07-25", "The adoption module is what makes this different",
      "Plenty of courses teach Figma components. Almost none teach the contribution model or how to report adoption to leadership. That is the part that decides whether the system survives.", 156),
    review("r-12", "Isabel Ferreira", 336, 5, "2026-06-19", "Three-tier tokens, explained perfectly",
      "We skipped the semantic layer when we built ours and paid for it during the rebrand. Sofia explains exactly why in the first lesson.", 134),
    review("r-13", "Hana Kim", 312, 5, "2026-05-22", "Accessibility as construction, not audit",
      "Building contrast and focus order into the design file rather than catching them later has already removed a whole class of bug tickets for us.", 109),
  ],
  "c-ds": [
    review("r-14", "Grace Mwangi", 164, 5, "2026-06-11", "The cleaning module is honest about the trade-offs",
      "Daniel treats every cleaning decision as editorial and makes you document it. I have started shipping a changelog with every analysis and stakeholders trust the work more.", 198),
    review("r-15", "Nadia Popescu", 184, 5, "2026-05-18", "Best beginner data course I have taken",
      "It uses data with the actual problems real data has — bad encodings, merged headers, near-duplicates. That alone puts it ahead of everything else at this level.", 167),
    review("r-16", "Mei Tanaka", 176, 4, "2026-04-29", "Excellent for the fundamentals",
      "Very clear on groupby and merges, which is where I kept losing rows silently. Would love a follow-up on time series.", 92),
  ],
  "c-ml": [
    review("r-17", "Nadia Popescu", 184, 5, "2026-07-15", "The leakage lab is worth the entire fee",
      "I found a temporal leak in one of our production models within a week of taking it. Aisha's four categories are now on our review checklist.", 143),
    review("r-18", "Grace Mwangi", 164, 5, "2026-06-05", "Focused on what actually blocks deployment",
      "Very little time on algorithm internals and a lot on evaluation, monitoring and framing. That is the right ratio for applied work.", 118),
  ],
  "c-aws": [
    review("r-19", "Ethan Rivera", 220, 5, "2026-07-02", "Architecture with the bill attached",
      "The right-sizing lab took a $9,400 monthly stack down realistically. I ran the same exercise on our own infrastructure and found $3,100.", 176),
    review("r-20", "Yusuf Demir", 210, 5, "2026-06-14", "VPC module saved us a rebuild",
      "We were about to make exactly the CIDR mistake Tobias warns about in lesson two.", 131),
  ],
  "c-k8s": [
    review("r-21", "Jonas Weber", 120, 5, "2026-07-27", "The debugging method actually works under pressure",
      "Events, describe, logs, exec — in that order. I have used it during two real incidents since and it found the cause both times.", 154),
    review("r-22", "Yusuf Demir", 210, 4, "2026-06-20", "Exactly the right depth for app developers",
      "I do not run the cluster and this course respects that. Enough to be dangerous in the right way.", 87),
  ],
  "c-growth": [
    review("r-23", "Hana Kim", 312, 5, "2026-06-26", "The attribution audit lab is brutal and useful",
      "We had been reporting a 6x ROAS internally. After this course, honestly closer to 2.4x. Painful, but the plan built on the real number is working better.", 142),
    review("r-24", "Ava Thompson", 12, 4, "2026-05-09", "Strong on experimentation discipline",
      "The sizing lesson stopped us calling a two-day test conclusive. That habit alone was worth it.", 76),
  ],
  "c-brand": [
    review("r-25", "Zara Malik", 28, 5, "2026-05-31", "Positioning as research, not a workshop",
      "The interview approach surfaced that our real competitor was a spreadsheet, not the product we had been benchmarking against for a year.", 118),
    review("r-26", "Ava Thompson", 12, 4, "2026-04-22", "Practical messaging hierarchy",
      "The template is genuinely reusable. Our whole team now describes the product the same way, which is new.", 69),
  ],
  "c-sec": [
    review("r-27", "Sara Lindgren", 232, 5, "2026-08-01", "Real incidents, worked backwards",
      "Starting from disclosed breaches and tracing back to the line of code makes this stick in a way that abstract Top 10 coverage never has for me.", 164),
    review("r-28", "Vikram Iyer", 300, 5, "2026-07-06", "The access control module is uncomfortably relatable",
      "The IDOR examples look exactly like code that has passed review on my team. We have added two checks to our template because of it.", 137),
  ],
  "c-lead": [
    review("r-29", "Tom Bergström", 96, 5, "2026-06-17", "Scripts for the conversations people avoid",
      "The underperformance lesson gives you actual words. I had been circling that conversation for a month and it went well because of this.", 151),
    review("r-30", "Zara Malik", 28, 4, "2026-05-11", "Concrete and unsentimental",
      "No inspirational filler. One-to-one structure, feedback scripts, promotion evidence templates. Exactly what a new manager needs.", 104),
  ],
};
