// Single source of truth for every piece of portfolio prose an agent can read.
//
// Four surfaces consume this module: the MCP server (api/mcp.ts), the /ask
// chat guide (api/chat.ts), the static text mirrors (public/llms.txt and
// public/llms-full.txt) and the prerendered HTML written by
// scripts/build-static.mjs. They used to each hold their own copy, which is
// why the content-sync CI check exists. Edit here, run `npm run build`.
//
// Plain .mjs, not .ts, so the build scripts can import it without a loader.
// Types live in portfolio.d.ts for the TypeScript side.

export const SITE = {
  url: "https://danielkalman.design",
  title: "Daniel Kalman — Product Designer",
  description:
    "Product designer who codes. Design systems, AI product work, and front end — case studies, writing, and an MCP server.",
};

export const OVERVIEW = {
  name: "Daniel Kalman",
  title: "Product Designer",
  experience: "15+ years",
  location: "Berlin",
  current:
    "Zulip (open source team chat, core team, since April 2026) and Biene Club (own AI consulting practice, since March 2026)",
  previous: [
    "Entropy",
    "Radicle",
    "Parity Technologies",
    "Linkurious",
    "DotLoop",
    "Prezi",
    "SatoshiPay",
  ],
  /** The landing page's opening line — the first thing a visitor reads. */
  bio: "I design technical products. Mostly in the open.",
  philosophy:
    "Designer who codes. I design technical products. Mostly in the open. I build prototypes to validate ideas fast and design systems to keep things from falling apart.",
  skills: [
    "Figma",
    "React",
    "Svelte",
    "TypeScript",
    "design systems",
    "user research",
    "prototyping",
  ],
  available: true,
  email: "hey@danielkalman.design",
  contact: "https://danielkalman.design/ask",
  links: {
    linkedin: "https://www.linkedin.com/in/dnlklmn/",
    github: "https://github.com/dnlklmn",
    ask: "https://danielkalman.design/ask",
    mcp: "https://danielkalman.design/api/mcp",
  },
};

// `outcome` answers three questions in order: did it ship, what changed
// because of it, and which part was Daniel's. Every line is confirmed by
// Daniel. No claim appears here that he has not stood behind — the three
// oldest studies carry no outcome because the evidence is gone.
export const CASE_STUDIES = [
  {
    slug: "beeline",
    title: "Beeline",
    subtitle: "Straight to the evals",
    year: 2026,
    tags: ["Methodology", "Product Design", "Vibe coding"],
    company: "Biene Club",
    role: "Methodology, Product Design, Vibe coding",
    url: "https://danielkalman.design/beeline",
    demo: "https://beeline.biene.club",
    demoLabel: "Try it",
    summary:
      "A demonstration of eval-driven development for AI features. Describe a feature in one sentence; Beeline builds it, derives a testable definition of \"good\" (the seed), generates a dataset and scorers from it, grades the result, rewrites until every scorer passes, deploys it behind a live URL, and keeps scoring real production calls.",
    problem:
      "Teams ship AI features on vibes — a few inputs tried, the outputs looked fine. You can't check every output by hand, and a machine can't check them for you until someone writes down what \"good\" means. So evals land on whoever built the feature, late, written against what they already shipped.",
    process:
      "The method came out of consulting with teams building AI features. Framed the method, designed the app around it, built the backend orchestrator and React frontend, deployed it, and monitored production. The central artifact is the seed: a structured, testable definition of good — discrete criteria grouped by coverage, balance, alignment, rot, and safety, each traceable to a stated intent and specific enough that two people would grade it the same. The dataset and scorers are generated from the seed, so they stay pinned to the use cases. The improve loop rewrites the feature until every scorer clears threshold (not the average), and the seed and scorers are never edited to fit.",
    outcome:
      "Live at beeline.biene.club and still scoring production calls. Running it in production found two classes of broken scorer: alignment scorers that had never graded a single live call, and refusals scoring as passes because a model that declines still returns something clean. Both failures reshaped the method — meta-evals now grade Beeline's own build-time calls, and CI gates on an offline eval self-test. Daniel built the whole thing: method, product design, orchestrator, frontend, deployment and production monitoring.",
    mvp: "One sentence in, a deployed and continuously scored feature out — with the seed, dataset, scorers, baseline, improve-loop rounds, and production traces all visible.",
    tech: ["Claude API", "FastAPI", "React", "Braintrust", "OpenRouter", "Docker"],
    bestFor: [
      "AI product teams",
      "eval-driven development",
      "LLM observability and quality",
      "AI methodology and consulting engagements",
    ],
  },
  {
    slug: "good-listener",
    title: "Good Listener",
    subtitle: "Local transcriptions for therapists",
    year: 2026,
    tags: ["UX", "UI", "Front End"],
    company: "Client work",
    role: "Research, Ideation, Design, Prototype, Front End",
    url: "https://danielkalman.design/good-listener",
    summary:
      "Local AI transcription app for therapists. Privacy-first — runs entirely locally using Whisper models, no cloud uploads.",
    problem:
      "Psychology practices are buried in admin. The transcribe-anonymise-summarise-write-report pipeline repeats at every session, eating the time therapists most need for patients.",
    process:
      "1-hour user interview with a practicing psychologist in Amsterdam. Built a pain points framework with Claude categorising friction across cognitive, administrative, and relational dimensions. Documentation emerged as the most consistently painful category. Built multiple prototypes: DSM-5 MCP client (Ollama + local models), n8n/Scriberr transcription workflow, CLI bundling local Whisper models. Integrated Langfuse for tracing and eval-driven improvement.",
    outcome:
      "The research settled where AI belonged in a therapy practice: documentation, not scheduling or billing — the one task that repeats at every session and is rule-governed enough to hand over. Daniel ran the interview, built the pain-points framework, designed the app and built the Tauri front end. It shipped as a working prototype MVP running entirely on the therapist's own machine, and did not find adoption.",
    mvp: "Record, transcribe, and diarize — runs entirely locally, easy to install. Designed in Figma, wrapped in Tauri for native macOS.",
    tech: ["Figma", "Tauri", "Svelte", "Whisper", "n8n", "MCP servers", "Langfuse", "Claude API"],
    bestFor: [
      "AI product teams",
      "health/privacy-sensitive tools",
      "eval-driven development",
      "full-stack product design roles",
    ],
  },
  {
    slug: "auto",
    title: "Auto",
    subtitle: "Collaborative workflow builder for blockchain automations",
    year: 2025,
    tags: ["UX", "UI", "Front End"],
    company: "Entropy Cryptography",
    role: "Ideation, Design, Prototype, User research, Front End",
    url: "https://danielkalman.design/auto",
    demo: "https://auto-workflow-builder.netlify.app/",
    demoLabel: "Demo",
    summary:
      "Visual workflow builder with real-time multiplayer (Figma-like). Bridges on-chain triggers and off-chain actions. Built at Entropy Cryptography.",
    problem:
      "Could Entropy build a better workflow builder altogether, or would being crypto-native be the only differentiator? Use cases vary widely and workflow builders already exist.",
    process:
      "Parallel research tracks: optimal workflow map structure + ideal crypto workflow use cases. Built multiple prototypes exploring directed vs. freeform flows, atomic vs. use-case nodes, whether conditions are connectors or nodes. Forked n8n to experiment with a real workflow builder. Designed the interface with a limited node set to reduce cognitive load. Implemented real-time multiplayer using Yjs CRDTs and WebRTC.",
    outcome:
      "The prototypes settled the node model: a limited set of atomic blocks, each with one distinct purpose, chosen over use-case-specific nodes to keep cognitive load down. Daniel ran both research tracks, designed the interface and built the Yjs multiplayer prototype. It stayed a demo and never went to a production MVP.",
    tech: ["Figma", "Svelte", "Yjs", "WebRTC"],
    bestFor: ["Web3/blockchain companies", "complex data-heavy apps", "collaborative/multiplayer SaaS"],
  },
  {
    slug: "radicle-desktop",
    title: "Radicle Desktop",
    subtitle: "Your Code on Your Machine",
    year: 2024,
    tags: ["UX", "UI", "Front End"],
    company: "Radicle",
    role: "Design, Prototype, User research",
    url: "https://danielkalman.design/radicle-desktop",
    demo: "https://app.radicle.xyz/nodes/rosa.radicle.xyz/rad:z4D5UCArafTzTQpDZNQRuqswh3ury/",
    demoLabel: "Get the app",
    summary:
      "Desktop app for Radicle, a decentralized peer-to-peer code collaboration platform. Manage issues, patches, code review, and notifications. Write and review offline, sync when back online.",
    problem:
      "Radicle's peer-to-peer, local-first model doesn't map neatly onto mental models from GitHub. Every design decision had to bridge that gap honestly without hiding what makes Radicle different.",
    process:
      "Per-feature loop: understand user need + protocol behaviour → hypothesis → wireframes → prototype → high-fidelity handoff. Validated with users and engineering team. Key challenge: patches in Radicle have revisions and each peer may be at a different revision — making this visible without overwhelming users.",
    outcome:
      "Shipped and still downloadable. Daniel designed the app across patches, code review and notifications, including the patch page that made revisions and per-peer state legible instead of hiding them behind a GitHub-style single diff. The design has since moved on.",
    principles: [
      "App mirrors the underlying protocol and CLI tools closely — no mental model switching",
      "Everything in Radicle is immutable and signed — UI reflects that",
      "Local-first: relies on seed nodes for peer discovery",
    ],
    tech: ["Figma", "Svelte"],
    bestFor: ["Developer tools", "open source products", "rigorous user research", "local-first/offline-first apps"],
  },
  {
    slug: "radicle-design-system",
    title: "Radicle Design System",
    subtitle: "Consistency By Design",
    year: 2024,
    tags: ["Design System", "UI", "Front End"],
    company: "Radicle",
    role: "Design Audit, Design System, Design Tokens",
    url: "https://danielkalman.design/radicle-design-system",
    demo: "https://app.radicle.xyz/nodes/rosa.radicle.xyz/rad:z4D5UCArafTzTQpDZNQRuqswh3ury/",
    demoLabel: "Radicle design tokens",
    summary:
      "Complete design system for the Radicle ecosystem. Design tokens, component library, Figma integration, CSS variables, icon system — connecting design tooling directly to code.",
    problem:
      "Radicle Explorer is open-source and anyone can deploy it. Design consistency is particularly challenging in distributed open source projects with diverse contributors.",
    process:
      "UI audit → color system + typographic scale + components in Figma → stakeholder sign-off → token export pipeline (Tokens Studio + Style Dictionary) → Svelte implementation. Tokens stored in a shared Radicle repo as single source of truth.",
    outcome:
      "Adopted by three Radicle clients at the time: the web app, the desktop app, and a mobile app that was never released. One token source replaced the styling each had been keeping on its own, so contributors Daniel would never meet could pick the right colour and text style without asking a designer. Daniel ran the audit, designed the system and built the Figma-to-CSS pipeline. Radicle has since moved on and the system is no longer in use.",
    highlights: [
      "Semantic tokens create a shared language between designers and developers",
      "Components in Figma match production behaviour exactly",
      "Dark and light mode support",
      "Style pays homage to 90s programming interfaces — developer tools with character",
    ],
    tech: ["Figma", "Tokens Studio", "Style Dictionary", "Svelte"],
    bestFor: [
      "Companies scaling a design system",
      "design-engineering collaboration",
      "platform teams",
      "open-source product work",
    ],
  },
  {
    slug: "open-gov-delegation-dashboard",
    title: "Open Gov Delegation Dashboard",
    subtitle: "Making Polkadot governance accessible",
    year: 2023,
    tags: ["UX", "UI", "Front End"],
    company: "Parity Technologies",
    role: "UX Design, Front End",
    url: "https://danielkalman.design/open-gov-delegation-dashboard",
    demo: "https://delegation.polkadot.network/",
    demoLabel: "Live",
    summary:
      "Governance delegation tool for Polkadot. Lets token holders browse delegate profiles, understand voting history, and delegate tokens across governance tracks.",
    problem:
      "Polkadot's OpenGov system gives every token holder a vote, but most lack time or expertise to vote on every proposal. Delegation existed on-chain but had no accessible dedicated interface.",
    process:
      "Designed the full delegation flow and built the frontend using the Polkadot design system. Real on-chain data. One-pager delegation view consolidated everything needed to make a decision without navigating multiple screens.",
    outcome:
      "Three directions were tested — a swipe-based voting interface, a full governance portal, and a delegation-first view — and the delegation-first one shipped, at delegation.polkadot.network, built on the Polkadot design system. Daniel designed the flow and built the production front end. The site has since been retired.",
    tech: ["Figma", "React", "Polkadot.js"],
    bestFor: ["Web3/blockchain teams", "civic tech", "data-dense dashboards", "design systems integration"],
  },
  {
    slug: "polkadot-design-system",
    title: "Polkadot Design System",
    subtitle: "A system to define the look and experience of web3",
    year: 2023,
    tags: ["Design System", "UI", "Front End"],
    company: "Parity Technologies",
    role: "Design System, Design, Front End",
    url: "https://danielkalman.design/polkadot-design-system",
    demo: "https://github.com/dnlklmn/polkadot-theme",
    demoLabel: "GitHub",
    summary:
      "Shared design language for the Polkadot ecosystem. Token pipeline: Figma → Token Studio → Style Dictionary → CSS variables + Tailwind config.",
    problem:
      "Brand designers, product teams, and external builders all worked in isolation. A shared system was needed to improve consistency, collaboration, and speed across a diverse, distributed ecosystem.",
    process:
      "Aligned designers org-wide, collected web3 best practices, defined shared principles. Built the token system: style primitives from Figma via Token Studio → Style Dictionary → CSS + Tailwind. Internal contributions first, with a Treasury-funded ecosystem vision that wasn't realized before company shutdown.",
    outcome:
      "Five Polkadot products were built on the system. Daniel built three of them alongside the system itself — the Open Gov Delegation Dashboard, the Validator Selector and an Asset Menu demo — each feeding new components back into the library; Multisig Commander and a staking dashboard used it too. He aligned designers across the org and ran the design-system syncs and open office hours that brought contributions in from teams he did not manage. The theme is public at github.com/dnlklmn/polkadot-theme. Parity shut down its app-building efforts before the Treasury-funded ecosystem contribution model could be realized.",
    tech: ["Figma", "Token Studio", "Style Dictionary", "React"],
    bestFor: ["Companies scaling a design system", "design-engineering collaboration", "platform teams", "web3 ecosystem"],
  },
  {
    slug: "solar-wallet",
    title: "Solar Wallet",
    subtitle: "A Stellar wallet built for simplicity",
    year: 2019,
    tags: ["UX", "UI", "Prototyping"],
    company: "SatoshiPay",
    role: "User Research, UX Design, Prototyping",
    url: "https://danielkalman.design/solar-wallet",
    demo: "http://solarwallet.io/",
    demoLabel: "Live",
    summary:
      "Stellar wallet designed for simplicity. In-app onboarding, unified send/withdraw, multi-signature support — one of the first Stellar wallets to offer enterprise-grade multi-sig.",
    problem:
      "Stellar wallets were difficult to use, near-impossible for beginners. Three pain points: complicated withdrawals (KYC), fragmented onboarding, no enterprise multi-sig.",
    process:
      "Surveys, user journey mapping, card sorting, Twitter polls. Three focused design solutions: entirely in-app onboarding, unified send/withdraw flow, multi-signature support across devices.",
    tech: ["Figma"],
    bestFor: ["Fintech/crypto products", "user research-driven design", "simplifying complex technical flows"],
  },
  {
    slug: "one-family",
    title: "One Family",
    subtitle: "Baby tracking supercharged",
    year: 2020,
    tags: ["UX", "UI", "Concept Design"],
    company: "Personal Project",
    role: "Concept Design, UX Design, Prototyping",
    url: "https://danielkalman.design/one-family",
    summary:
      "Baby tracking concept app — a personal concept project, never built. Tracks feeds, naps, and routines then generates a personalised schedule. Sleep coach and contextual knowledge base included.",
    problem:
      "Parents spend huge mental energy tracking baby routines. Existing apps captured data but didn't act on it — nights remained unpredictable.",
    process:
      "Concept design exploring how collected tracking data could generate personalized schedules. Sleep coach feature for group or 1:1 sessions with experts. Contextual knowledge base surfaces articles at the right moment.",
    tech: ["Figma"],
    bestFor: ["Consumer app roles", "healthcare/parenting products", "concept-driven UX"],
  },
  {
    slug: "satoshi-pay",
    title: "SatoshiPay Micropayments",
    subtitle: "Micropayments for the web",
    year: 2019,
    tags: ["UX", "UI"],
    company: "SatoshiPay",
    role: "User Research, UX Design, Prototyping",
    url: "https://danielkalman.design/satoshi-pay",
    summary:
      "Redesigned micropayment UI for SatoshiPay. Streamlined purchasing flow, new account creation, adaptable containers that blend into any publisher's website.",
    problem:
      "The micropayment service lacked a clean, user-friendly interface. Major publisher clients required a complete overhaul — faster, simpler, and adaptable to any website context.",
    process:
      "Customer interviews and market research on digital monetization. Identified three core consumer needs. Designed streamlined purchasing flow, trust-building account creation, and flexible containers consistent across any website.",
    tech: ["Figma"],
    bestFor: ["Fintech/payments products", "B2B SaaS", "publisher/consumer contexts"],
  },
];

// The full employment history, as the About page records it. Agent surfaces
// carried only a list of company names before this, so an agent screening for
// tenure, progression or gaps came away with nothing. Newest first.
export const EXPERIENCE = [
  {
    company: "Zulip",
    role: "Principal Product Designer",
    descriptor: "Open source team chat",
    start: "April 2026",
    end: "Present",
    location: "Berlin, Germany",
    summary:
      "I own design direction for the web and desktop apps, from proposal through to shipped code. I wrote the design system’s rulebook and eleven component specs, then built a design review any contributor can run on a pull request, so the team gets a design opinion without waiting for me. All of it happens in the open at chat.zulip.org.",
  },
  {
    company: "Biene Club",
    role: "Freelance Product Designer",
    descriptor: "Independent practice",
    start: "March 2026",
    end: "Present",
    location: "Berlin, Germany",
    summary:
      "The name I take contract work under. I take a feature from research and design through to working code, and write the evals that show it holds up.",
  },
  {
    company: "Entropy",
    role: "Principal Product Designer",
    descriptor: "Blockchain workflow automation platform",
    start: "June 2025",
    end: "March 2026",
    location: "Berlin, Germany",
    summary:
      "Sole designer on a visual workflow builder. I settled the node model through testing, a small set of atomic blocks with one purpose each rather than a node per use case, and shipped the front end in Svelte.",
  },
  {
    company: "Radicle",
    role: "Staff Product Designer",
    descriptor: "Sovereign code collaboration",
    start: "May 2023",
    end: "June 2025",
    location: "Berlin, Germany",
    summary:
      "I owned the design language for the whole ecosystem: tokens through Tokens Studio and Style Dictionary into production CSS, components in Figma and Svelte, icon system, light and dark. GitHub’s mental models don’t apply to peer-to-peer, so the patterns had to be invented and then made to feel obvious.",
  },
  {
    company: "Parity Technologies",
    role: "Staff Product Designer, Design Systems",
    descriptor: "Products for Polkadot",
    start: "October 2021",
    end: "January 2024",
    location: "Berlin, Germany",
    summary:
      "I built the Polkadot design system and got it adopted across an ecosystem of apps built by teams I had no authority over. Designed the Delegation Dashboard and Multisig Commander, two data-heavy apps that had to make delegation and multi-signature approvals legible to non-technical users.",
  },
  {
    company: "Quarters",
    role: "Lead Product Designer",
    descriptor: "Co-living management platform",
    start: "November 2020",
    end: "May 2021",
    location: "Berlin, Germany",
    summary:
      "An attempt to return to web2 that did not stick — the work I care about is in decentralization and distributed systems.",
  },
  {
    company: "SatoshiPay",
    role: "Senior Product Designer",
    descriptor: "Cryptocurrency payments and content monetization",
    start: "March 2018",
    end: "November 2020",
    location: "Berlin, Germany",
    summary:
      "As the first product designer, designed and built prototypes for monetizing content using cryptocurrency, and an app to facilitate cross-border payments.",
  },
  {
    company: "Linkurious",
    role: "UX Consultant",
    descriptor: "Graph visualization and analysis",
    start: "January 2017",
    end: "July 2017",
    location: "Paris, France",
    summary:
      "As a UX consultant, helped Linkurious improve the usability of their graph visualization tool.",
  },
  {
    company: "TOTL",
    role: "Product Designer",
    descriptor: "Automatic journaling app",
    start: "January 2015",
    end: "July 2017",
    location: "San Francisco, CA",
    summary:
      "An experimental project that refined my skills in data visualization and rapid prototyping, and taught me the importance of user research and testing.",
  },
  {
    company: "Dotloop",
    role: "UX Consultant",
    descriptor: "Paperless real estate transaction management",
    start: "January 2015",
    end: "April 2015",
    location: "San Francisco, CA",
    summary:
      "Integrated a camera into the Dotloop app so real estate agents could document property acquisitions. The company was acquired by Zillow shortly after.",
  },
  {
    company: "Prezi",
    role: "UX Designer",
    descriptor: "Zooming presentation software",
    start: "July 2011",
    end: "December 2014",
    location: "Budapest, Hungary",
    summary:
      "My first job as a UX designer. Learned about user research, A/B testing and how rapid prototyping supports both. Designed the capability to reuse content from previous presentations.",
  },
];

export const NOTES = [
  {
    slug: "ax-has-two-faces",
    title: "AX has two faces",
    date: "2026 May 18",
    url: "https://danielkalman.design/notes/ax-has-two-faces",
    description:
      "Agent Experience is half the story. Agents need to use your product, and humans need to trust your agentic features. Both are design work.",
    content: `AX — Agent Experience. Matt Biilmann at Netlify (https://biilmann.blog/articles/introducing-ax/) coined it: make your product usable by AI agents, the way UX is about making it usable by people. Good idea. About to be everywhere. But the framing only covers half.

Agents using your product: agents will interact with your products, so you need to make sure they can. They need to find their way in, understand what your product does, and use it without getting stuck. This is the part of AX that gets talked about — MCP servers, clean APIs, docs that read well to a model, errors that an LLM can actually recover from.

Humans using your agentic features: humans will interact with your agentic features, so you need to make sure they can too. People need to trust what your agent is doing, see what it's about to do before it happens, and stop it or steer it when something looks off. This part gets talked about a lot less, even though it's where most of the friction is right now.

Both are design work. Most teams are doing one and ignoring the other. Some ship an MCP server and call the agent question handled. Others bolt a chat window onto their product and call the human question handled.

You really need both. Two audiences, two surfaces, one product. Neither one excuses neglecting the other.

When I rebuilt my portfolio (https://danielkalman.design/notes/ai-website) I tried to cover both sides. It reads cleanly for people, and it serves an MCP server so agents can query my case studies the same way you can browse them. The next few posts go deeper into each side: what I've learned making products that agents can use, and what I've learned making agentic features that humans can trust.

"If you're working on either side, I'm open for work or projects."`,
  },
  {
    slug: "ai-website",
    title: "A website for the AI age",
    date: "2026 Mar 10",
    url: "https://danielkalman.design/notes/ai-website",
    description:
      "Most websites are made for humans. I added one constraint when rebuilding this portfolio: it should work as well for AI agents as it does for people.",
    content: `A website that only works for humans is increasingly invisible to how people and their agents actually explore the web.

Making it readable: all meaningful content exists as plain text, structured so a language model can read it as fluently as a person skimming it.

Making it usable: an MCP server exposes the portfolio as queryable tools — case studies with full process descriptions, writing with the actual arguments, bio, contact. Any agent that can use tools can query this portfolio directly at https://danielkalman.design/api/mcp.

Adding the LLM guide: a chat interface backed by Claude with the full portfolio as a briefing document. Understands who's visiting and what they're after, then recommends the most relevant work. Conversations traced through Langfuse.

Three ways to consume it: read it yourself, point your AI agent at the MCP server, or just ask.

The portfolio doesn't care how you show up.`,
  },
  {
    slug: "design-systems-make-vibe-coding-real",
    title: "A design system is documented decisions",
    date: "2026 Feb 18",
    url: "https://danielkalman.design/notes/design-systems-make-vibe-coding-real",
    description:
      "A design system isn't only a component library. When I structure tokens, components, and rules, I'm solidifying the choices I've made deliberately.",
    content: `Each token is a decision. Each component is a bundle of decisions. Each rule is a constraint chosen deliberately.

Without documented decisions, each agent prompt reinvents spacing, color, and layout from scratch. The first screen looks fine. The second looks fine. Together they look like two different products. Worse: I couldn't trace back to what I'd implicitly committed to.

When agents work within a design system, they're not making all sorts of decisions — the decisions are already documented. I'm always moving forward. I can track decisions and measure their impact.

Decisions compound. When documented, they compound in your favor. When implicit, they compound against you.

"I build the system first. Then I vibe as hard as I want."`,
  },
  {
    slug: "do-design",
    title: "Why I design again",
    date: "2025 Dec 29",
    url: "https://danielkalman.design/notes/do-design",
    description:
      "AI agents can have working software ready by lunch. What I've come to understand is that I was confusing activity with progress.",
    content: `Design is a decision-making framework. It reduces the solution space and turns vague ambition into a well-defined problem.

What I kept getting wrong: a well-built output can still be solving the wrong problem. In multi-agent workflows, a bad assumption in problem framing cascades through every layer. It looks like momentum — commits landing, PRs opening, demos running — while drifting far from the actual problem.

What I do differently now: frame the problem before decomposing work into agent-sized tasks. Write explicit acceptance criteria. Design the interfaces between agents rather than letting those boundaries emerge from output. Treat constraints as a first-class artifact.

"AI didn't make design obsolete. It made it the highest-leverage thing I can spend time on."`,
  },
];

/** Every crawlable route on the site, for the sitemap and the prerenderer. */
export const ROUTES = [
  { path: "/", title: SITE.title, description: SITE.description, priority: "1.0" },
  {
    path: "/about",
    title: "About — Daniel Kalman",
    description:
      "Product designer who codes. Thinks in systems, designs and builds with AI, then proves it works for people and agents.",
    priority: "0.8",
  },
  {
    path: "/notes",
    title: "Notes — Daniel Kalman",
    description: "Writing on design, AI, design systems and building for agents.",
    priority: "0.8",
  },
  {
    path: "/ask",
    title: "Ask — Daniel Kalman",
    description: "Ask an AI guide which of Daniel's work is most relevant to you.",
    priority: "0.6",
  },
  ...CASE_STUDIES.map((cs) => ({
    path: `/${cs.slug}`,
    title: `${cs.title} — ${cs.subtitle}`,
    description: cs.summary,
    priority: "0.9",
    caseStudy: cs,
  })),
  ...NOTES.map((n) => ({
    path: `/notes/${n.slug}`,
    title: `${n.title} — Daniel Kalman`,
    description: n.description,
    priority: "0.7",
    note: n,
  })),
];

export const caseStudyBySlug = Object.fromEntries(CASE_STUDIES.map((cs) => [cs.slug, cs]));
export const noteBySlug = Object.fromEntries(NOTES.map((n) => [n.slug, n]));
