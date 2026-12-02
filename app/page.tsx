import { Effects } from "./effects";
import { SiteNav } from "./site-nav";

// Stagger delay for an animation, as a CSS custom property.
const d = (seconds: number) =>
  ({ "--d": `${seconds}s` }) as React.CSSProperties;

const GITHUB = "https://github.com/fwara07";
// Files in /public need the GitHub Pages base path added by hand.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "10,000+", label: "users on FacelessVidz, built solo" },
  { value: "~1,000", label: "users on SnapBuff, launched in 2026" },
  { value: "3,000+", label: "daily actives on justcoinflip" },
  { value: "1st", label: "place at HackDecouverte, out of 185" },
];

type Flagship = {
  name: string;
  tagline: string;
  year: string;
  role: string;
  metric: { value: string; label: string };
  extraMetrics: string[];
  description: string;
  stack: string[];
  link: { href: string; label: string };
  note?: string;
};

const flagships: Flagship[] = [
  {
    name: "FacelessVidz",
    tagline: "AI video ads, made by chatting",
    year: "2026",
    role: "Founder · solo build",
    metric: { value: "10,000+", label: "users" },
    extraMetrics: ["$19K+ ARR", "43x MRR growth in 3 months"],
    description:
      "An AI SaaS that turns out short-form videos and UGC-style ads. You build a workflow on a node canvas (or ask Claude to build it for you), and it handles scripts, images, voice, and clips end to end. I built the product, the AI pipelines, Stripe billing, and the growth loops myself.",
    stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "Stripe", "AI pipelines"],
    link: { href: "https://facelessvidz.com", label: "facelessvidz.com" },
  },
  {
    name: "SnapBuff",
    tagline: "A week of content from one car",
    year: "2026",
    role: "Founder · solo build",
    metric: { value: "~1,000", label: "users" },
    extraMetrics: ["Live since August 2026"],
    description:
      "Detail shops already film every car they work on. SnapBuff takes that footage and returns ready-to-post 9:16 reels, carousels, captions, and hashtags. It always uses their real work and never fakes the car. A video worker renders everything in the background.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "FFmpeg worker", "Fly.io"],
    link: { href: "https://snapbuff.com", label: "snapbuff.com" },
    note: "Closed source",
  },
  {
    name: "justcoinflip",
    tagline: "On-chain games on Solana",
    year: "2022",
    role: "Founding full-stack developer · Eighties",
    metric: { value: "3,000+", label: "daily actives" },
    extraMetrics: ["Reached in 4 months"],
    description:
      "An on-chain game platform where I built the UI, wallet flows, and core game logic, plus HILO, a prediction card game. The hard part was making blockchain transactions feel instant to players.",
    stack: ["Next.js", "TypeScript", "Solana", "Wallet adapters"],
    link: { href: "https://www.justcoinflip.xyz", label: "justcoinflip.xyz" },
    note: "Closed source",
  },
];


const experiences = [
  {
    company: "SnapBuff",
    role: "Founder & Full-Stack Developer",
    period: "Aug 2026 – Present",
    location: "Montreal, QC",
    bullets: [
      "Built and launched snapbuff.com, a content tool for auto detailing shops. Close to 1,000 users so far.",
      "Monorepo with a Next.js app, a background video worker, Supabase, and Stripe subscriptions priced by upload.",
    ],
  },
  {
    company: "FacelessVidz",
    role: "Founder & Full-Stack Developer",
    period: "Feb 2026 – Present",
    location: "Montreal, QC",
    bullets: [
      "Built and launched FacelessVidz.com and grew it to 10,000+ users, all product-led.",
      "Took MRR from $36 in February to $1,534 by late April. About 43x in under three months.",
      "Designed the whole architecture: Next.js, TypeScript, Node.js, Supabase, and AI pipelines for scripts, ideation, and video production.",
      "Built the unglamorous parts too: Stripe subscriptions, webhooks, auth, sessions, and internal analytics.",
    ],
  },
  {
    company: "Avivar Inc",
    role: "Software Developer & Consultant",
    period: "Feb 2025 – Present",
    location: "Montreal, QC",
    bullets: [
      "Lead developer on DrivingCourses.com, a Canada-wide driving school directory. Next.js and .NET 8/9 on AWS, server-rendered for SEO.",
      "Built a multi-tenant driving school platform that ships as a website, mobile app, and desktop app from one React + Vite codebase.",
      "Wrote AI-assisted crawling pipelines on the Google Places API that ingested 2,000+ schools and cut manual entry by about 80%.",
    ],
  },
  {
    company: "Pool Party (Web3)",
    role: "Frontend Developer",
    period: "Apr 2023 – Jan 2024",
    location: "Remote",
    bullets: [
      "Built NFT minting, staking, and token-holder dashboards with Next.js, TypeScript, TailwindCSS, and wallet adapters.",
    ],
  },
  {
    company: "Eighties (Web3 Gaming)",
    role: "Founding Full-Stack Developer",
    period: "Jun 2022 – Sep 2022",
    location: "Remote",
    bullets: [
      "Joined the founding team of justcoinflip and built the on-chain game systems and real-time UI. 3,000+ daily active users within four months.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Jan 2022 – Present",
    location: "Montreal, QC",
    bullets: [
      "Delivered 20+ production apps for startups and small businesses. Rough idea in, working MVP out, fast.",
    ],
  },
];

const moreWork = [
  {
    title: "BudgetReveal",
    year: "2025",
    description:
      "Upload a bank statement, get your spending categorized and explained. Gemini does the extraction; the UI does the rest.",
    stack: "Next.js · TypeScript · Gemini",
    link: "https://budgetreveal.com",
    repo: `${GITHUB}/Budget-Reveal`,
  },
  {
    title: "DrivingCourses.com",
    year: "2025",
    description:
      "Canada-wide driving school directory with geolocation search and AI-assisted data ingestion. Lead engineer at Avivar.",
    stack: "Next.js · .NET · SQL Server · AWS",
    link: null,
    repo: null,
  },
  {
    title: "Multi-Tenant Driving School Platform",
    year: "2025",
    description:
      "One React codebase, three products: website, mobile app via Capacitor, and desktop app via Electron.",
    stack: "React · Vite · TanStack · Capacitor · Electron",
    link: null,
    repo: null,
  },
  {
    title: "BuzzDoc",
    year: "2021",
    description:
      "AI document analysis built before ChatGPT existed. Upload a PDF, get summaries, keywords, and practice questions.",
    stack: "Next.js · Firebase · OpenAI",
    link: "https://buzzdoc.vercel.app",
    repo: `${GITHUB}/Buzzdoc-AI-Document-Analysis`,
  },
];

// Public repositories with full READMEs.
const repos = [
  {
    name: "Budget-Reveal",
    blurb:
      "Drop in a bank statement and Gemini pulls out every transaction, sorts it into categories, and writes a plain-English report on where the money went.",
    detail: "Next.js 16 · TypeScript · Gemini · Recharts",
    live: "https://budgetreveal.com",
  },
  {
    name: "Buzzdoc-AI-Document-Analysis",
    blurb:
      "Upload a PDF and get summaries, keywords, explanations, practice questions, and notes back. Built in 2021, before ChatGPT made this normal.",
    detail: "Next.js · TypeScript · Firebase · Stripe",
    live: "https://buzzdoc.vercel.app",
  },
  {
    name: "Gamezz",
    blurb:
      "A small browser game world for my Web Development course: an idle business sim, a two-player clicker, and a shop, with a Rick and Morty NPC that roasts you.",
    detail: "JavaScript · jQuery · REST APIs · GitHub Pages",
    live: "https://fwara07.github.io/Gamezz/",
  },
  {
    name: "Fanuel-Portfolio",
    blurb:
      "This site. A Next.js static export, deployed to GitHub Pages by a GitHub Actions workflow on every push to main.",
    detail: "Next.js · Tailwind CSS · GitHub Actions",
    live: null,
  },
];

const otherProjects = [
  { title: "Merged Casino", link: "https://mergedcasino.vercel.app", description: "Casino-style interface with multiple game modules." },
  { title: "FX Replay", link: "https://fxreplay.vercel.app", description: "Replay market data and test trading strategies." },
  { title: "Solpop", link: "https://solpop.vercel.app", description: "Pop balloons on Solana for a shot at a jackpot." },
  { title: "Solty Krakens Mint", link: "https://soltymint.vercel.app/", description: "Mint site for an NFT collection." },
  { title: "Solteria", link: "https://solteria-six.vercel.app", description: "Lottery-style Web3 prototype on Solana." },
  { title: "Spanish Finals Quiz", link: "https://spanish-finals.vercel.app", description: "Quiz app I built to study for my Spanish final." },
];

const skills = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "C#", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack", "Vite"] },
  { category: "Backend", items: ["Node.js", ".NET", "REST APIs", "Webhooks", "Background workers"] },
  { category: "Data", items: ["PostgreSQL", "Supabase", "SQL Server"] },
  { category: "AI", items: ["LLM APIs", "Multimodal extraction", "Video pipelines", "MCP"] },
  { category: "SaaS", items: ["Stripe billing", "Auth", "Analytics", "Multi-tenant"] },
  { category: "Mobile & Desktop", items: ["Capacitor", "Electron"] },
  { category: "Web3", items: ["Solana", "Wallet adapters", "Candy Machine v3"] },
  { category: "DevOps", items: ["Git", "Docker", "GitHub Actions", "AWS", "Vercel", "Fly.io"] },
];

const education = [
  { period: "2024 – 2027", school: "John Abbott College", detail: "Computer Science Technical Program · Dean's List every semester" },
  { period: "2025", school: "McGill University", detail: "Computer Science Summer Program" },
  { period: "2024", school: "Dawson College", detail: "Artificial Intelligence Certification: neural networks and applied ML, taught by professors from the Dawson Accelerator program" },
  { period: "2019 – 2024", school: "West Island College", detail: "High School Diploma, High Sciences" },
];

const otherHackathons = [
  {
    date: "Jan 2026",
    event: "ConUHacks X · Concordia University",
    detail:
      "An AI coding coach for people learning to code while AI does the work for them. GitHub integration tracked what learners actually wrote, and the AI taught fundamentals instead of handing over answers. Built in 24 hours.",
  },
];

// Volunteer work, community involvement, and hobbies.
const beyondCode = [
  {
    kind: "Volunteering",
    title: "CHSLD Bayview",
    when: "12 weeks · last semester",
    detail:
      "Ran art activities with elderly residents of the long-term care home and helped look after the birds, cleaning their cages.",
  },
  {
    kind: "Church · Tech",
    title: "Technical setup",
    when: "Every Saturday since 2020",
    detail:
      "Every Saturday from 11 to 2, I handle the technical setup at my church. I started during COVID and have kept at it ever since.",
  },
  {
    kind: "Church · Youth",
    title: "Youth activities",
    when: "Ongoing",
    detail:
      "I also help out with the youth activities at my church.",
  },
  {
    kind: "Hobby",
    title: "Basketball",
    when: "Whenever I can",
    detail:
      "My favourite way to get away from the screen.",
  },
];

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#pitch", label: "Pitch" },
  { href: "#hackathons", label: "Hackathons" },
  { href: "#experience", label: "Experience" },
  { href: "#code", label: "Code" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-accent ${className}`}
    >
      {children}
    </a>
  );
}

function Section({
  id,
  title,
  sub,
  children,
}: {
  id: string;
  title: React.ReactNode;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <h2 data-reveal="up" className="max-w-3xl text-4xl leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub && (
        <p
          data-reveal="up"
          style={d(0.1)}
          className="mt-4 max-w-2xl text-base leading-relaxed text-muted"
        >
          {sub}
        </p>
      )}
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Serif({ children }: { children: React.ReactNode }) {
  return <span className="font-serif italic font-normal">{children}</span>;
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md bg-surface-2 px-2 py-0.5 text-xs text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function FlagshipCard({
  project,
  big,
  reveal,
}: {
  project: Flagship;
  big?: boolean;
  reveal: "scale" | "left" | "right";
}) {
  return (
    <article
      data-reveal={reveal}
      className="spot group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-[translate] duration-300 hover:-translate-y-1 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className={`font-semibold tracking-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
            {project.name}
          </h3>
          <p className="mt-1 text-[15px] text-ink">{project.tagline}</p>
          <p className="mt-1 text-sm text-muted">
            {project.role} · {project.year}
          </p>
        </div>
        <div className="shrink-0 sm:text-right">
          <p data-count className={`font-serif leading-none tabular-nums ${big ? "text-5xl sm:text-6xl" : "text-4xl"}`}>
            {project.metric.value}
          </p>
          <p className="mt-1 text-sm text-faint">{project.metric.label}</p>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
        {project.extraMetrics.map((metric) => (
          <li key={metric} className="flex items-center gap-2">
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full bg-accent`} />
            {metric}
          </li>
        ))}
      </ul>

      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="mt-6">
        <Chips items={project.stack} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <ExternalLink href={project.link.href} className="font-medium">
          {project.link.label} ↗
        </ExternalLink>
        {project.note && (
          <span className="text-sm text-faint">{project.note}</span>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function PortfolioPage() {
  const [facelessvidz, snapbuff, justcoinflip] = flagships;

  return (
    <div id="top" className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
      >
        Skip to content
      </a>
      <Effects />
      <SiteNav links={navLinks} />

      <main id="main" className="relative z-10">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pb-24 sm:pt-28">
            <a
              href="https://snapbuff.com"
              target="_blank"
              rel="noreferrer"
              style={d(0.05)}
              className="intro-fade inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 px-3.5 py-1.5 text-xs text-muted backdrop-blur transition-colors hover:text-ink"
            >
              <span className="live-dot h-2 w-2 rounded-full bg-accent" />
              Currently building SnapBuff · Montreal
            </a>

            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl">
              <span className="intro-line">
                <span style={d(0.15)}>I build products</span>
              </span>
              <span className="intro-line">
                <span style={d(0.3)}>
                  people <Serif>actually</Serif> use.
                </span>
              </span>
            </h1>

            <p style={d(0.55)} className="intro-fade mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              I&apos;m Fanuel Wara, a full-stack developer and founder. I built{" "}
              <strong className="font-semibold text-ink">FacelessVidz</strong>{" "}
              to 10,000+ users on my own, launched{" "}
              <strong className="font-semibold text-ink">SnapBuff</strong> this
              year, and won{" "}
              <strong className="font-semibold text-ink">
                1st place at HackDecouverte
              </strong>
              . I study Computer Science at John Abbott College (Dean&apos;s
              List every semester) and ship the rest of the time.
            </p>

            <div style={d(0.7)} className="intro-fade mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-surface transition-transform hover:-translate-y-0.5"
              >
                See my work
              </a>
              <a
                href="mailto:fanuelwara05@gmail.com"
                className="rounded-full border border-line bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
              >
                Get in touch
              </a>
              <span className="ml-2 flex gap-4 text-sm text-muted">
                <ExternalLink href={GITHUB}>GitHub</ExternalLink>
                <ExternalLink href="https://www.linkedin.com/in/fwara">
                  LinkedIn
                </ExternalLink>
              </span>
            </div>

            <dl style={d(0.85)} className="intro-fade mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="spot bg-card p-5 sm:p-6">
                  <dd data-count data-count-delay="900" className="font-serif text-4xl leading-none tabular-nums sm:text-5xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-3 text-sm leading-snug text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6">
          {/* FLAGSHIP WORK */}
          <Section
            id="work"
            title={
              <>
                Three products, <Serif>real users.</Serif>
              </>
            }
            sub="I've shipped 20+ apps. These are the three I'm proudest of, because people actually showed up to use them."
          >
            <FlagshipCard project={facelessvidz} big reveal="scale" />
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <FlagshipCard project={snapbuff} reveal="left" />
              <FlagshipCard project={justcoinflip} reveal="right" />
            </div>
          </Section>

          {/* PITCH VIDEO */}
          <Section
            id="pitch"
            title={
              <>
                Watch me walk through <Serif>FacelessVidz.</Serif>
              </>
            }
            sub="A screen-recorded tour of the product: building a video workflow on the canvas, the Claude integration, AI characters, and the voice studio."
          >
            <figure data-reveal="scale" className="overflow-hidden rounded-2xl border border-line bg-black">
              <video
                className="aspect-video w-full"
                controls
                preload="none"
                playsInline
                poster={`${BASE}/video/facelessvidz-poster.jpg`}
              >
                <source
                  src={`${BASE}/video/facelessvidz-walkthrough.mp4`}
                  type="video/mp4"
                />
                Your browser can&apos;t play this video.{" "}
                <a href={`${BASE}/video/facelessvidz-walkthrough.mp4`}>
                  Download it instead.
                </a>
              </video>
            </figure>
            <p className="mt-3 text-sm text-faint">
              FacelessVidz walkthrough · 4:40
            </p>
          </Section>

          {/* HACKATHONS */}
          <Section
            id="hackathons"
            title={
              <>
                Built in a weekend, <Serif>judged first.</Serif>
              </>
            }
          >
            <article data-reveal="scale" className="spot overflow-hidden rounded-2xl bg-ink p-8 text-surface sm:p-10">
              <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
                <div data-reveal="up" style={d(0.35)}>
                  <p className="font-serif text-8xl leading-none text-accent sm:text-9xl">
                    1st
                  </p>
                  <p className="mt-2 text-sm opacity-60">
                    out of 185 participants
                  </p>
                </div>
                <div>
                  <p className="text-sm opacity-60">
                    HackDecouverte · Concordia University · Nov 2026
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                    HeyJenna
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed opacity-80">
                    Students moving into their first apartment usually have no
                    idea how to furnish it, and no money to get it wrong. With
                    HeyJenna they upload their floor plan and get back a 3D
                    model of the place, furnished, with the price of every
                    piece picked to fit their budget.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                    <span className="rounded-full bg-accent px-3 py-1 font-medium text-accent-ink">
                      Prize: a new iPad
                    </span>
                    <a
                      href="https://www.instagram.com/p/DgGJDJbFHUj/?img_index=1"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-surface/25 px-3 py-1 transition-colors hover:border-surface"
                    >
                      Featured on John Abbott&apos;s Instagram ↗
                    </a>
                  </div>
                </div>
              </div>
            </article>

            <div className="mt-8 space-y-6">
              {otherHackathons.map((hack) => (
                <div
                  key={hack.event}
                  data-reveal="up"
                  className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <p className="text-sm text-faint">{hack.date}</p>
                  <div>
                    <h3 className="font-semibold">{hack.event}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {hack.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* EXPERIENCE */}
          <Section
            id="experience"
            title={
              <>
                Where I&apos;ve <Serif>shipped.</Serif>
              </>
            }
          >
            <ol data-progress className="relative border-l border-line">
              <span
                aria-hidden
                className="timeline-fill absolute -left-px top-0 h-full w-px bg-accent"
              />
              {experiences.map((exp) => (
                <li
                  key={exp.company + exp.period}
                  data-reveal="up"
                  className="relative pb-12 pl-8 last:pb-0 sm:pl-10"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent"
                  />
                  <p className="text-sm text-faint">
                    {exp.period} · {exp.location}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold">
                    {exp.role}{" "}
                    <span className="font-normal text-muted">at {exp.company}</span>
                  </h3>
                  <ul className="mt-3 max-w-3xl space-y-2 text-[15px] leading-relaxed text-muted">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-faint" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          {/* MORE WORK */}
          <Section
            id="more-work"
            title={
              <>
                Client builds and <Serif>side projects.</Serif>
              </>
            }
          >
            <div className="grid gap-5 md:grid-cols-2">
              {moreWork.map((project, i) => (
                <article
                  key={project.title}
                  data-reveal={i % 2 === 0 ? "left" : "right"}
                  style={d(Math.floor(i / 2) * 0.08)}
                  className="spot flex flex-col rounded-2xl border border-line bg-card p-6"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-semibold">{project.title}</h3>
                    <span className="text-sm text-faint">{project.year}</span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-4 text-sm text-faint">{project.stack}</p>
                  {(project.link || project.repo) && (
                    <div className="mt-4 flex gap-5 text-sm font-medium">
                      {project.link && (
                        <ExternalLink href={project.link}>Live site ↗</ExternalLink>
                      )}
                      {project.repo && (
                        <ExternalLink href={project.repo}>Source code ↗</ExternalLink>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <h3 className="mt-14 text-lg font-semibold">
              Smaller experiments
            </h3>
            <ul className="mt-4 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, i) => (
                <li
                  key={project.title}
                  data-reveal="up"
                  style={d(i * 0.05)}
                  className="border-b border-line py-4 sm:pr-6">
                  <ExternalLink href={project.link} className="text-sm font-medium">
                    {project.title} ↗
                  </ExternalLink>
                  <p className="mt-1 text-sm text-muted">{project.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* PUBLIC CODE */}
          <Section
            id="code"
            title={
              <>
                Read the <Serif>code.</Serif>
              </>
            }
            sub="My startup and client work is closed-source. These repositories are public, each with a README on what the project does, who it's for, and why I built it."
          >
            <ul className="grid gap-5 md:grid-cols-2">
              {repos.map((repo, i) => (
                <li key={repo.name} data-reveal="up" style={d(i * 0.08)}>
                  <a
                    href={`${GITHUB}/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="spot group flex h-full flex-col rounded-2xl border border-line bg-card p-6"
                  >
                    <p className="text-sm">
                      <span className="text-faint">fwara07/</span>
                      <span className="font-semibold">{repo.name}</span>
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {repo.blurb}
                    </p>
                    <p className="mt-4 flex items-center justify-between text-sm text-faint">
                      <span>{repo.detail}</span>
                      <span className="text-accent transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </p>
                  </a>
                </li>
              ))}
            </ul>
            <ExternalLink
              href={`${GITHUB}?tab=repositories`}
              className="mt-6 inline-block text-sm font-medium"
            >
              All repositories on GitHub ↗
            </ExternalLink>
          </Section>

          {/* ABOUT: skills, education, beyond code */}
          <Section
            id="about"
            title={
              <>
                Skills, school, and <Serif>everything else.</Serif>
              </>
            }
          >
            <div className="grid gap-14 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold">
                  Skills
                </h3>
                <dl className="mt-4 divide-y divide-line border-y border-line">
                  {skills.map(({ category, items }, i) => (
                    <div
                      key={category}
                      data-reveal="up"
                      style={d(i * 0.04)}
                      className="grid gap-2 py-3.5 sm:grid-cols-[130px_1fr]">
                      <dt className="text-sm font-medium">{category}</dt>
                      <dd>
                        <Chips items={items} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h3 className="text-lg font-semibold">
                  Education
                </h3>
                <ol className="mt-4 space-y-6 border-t border-line pt-5">
                  {education.map((entry, i) => (
                    <li key={entry.school} data-reveal="up" style={d(i * 0.08)}>
                      <p className="text-sm text-faint">{entry.period}</p>
                      <h4 className="mt-1 font-semibold">{entry.school}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">
                        {entry.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <h3 className="mt-16 text-lg font-semibold">
              Beyond code
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {beyondCode.map((item, i) => (
                <div
                  key={item.kind + item.title}
                  data-reveal="up"
                  style={d(i * 0.1)}
                  className="spot rounded-2xl border border-line bg-card p-6"
                >
                  <p className="text-sm font-medium text-accent">
                    {item.kind}
                  </p>
                  <h4 className="mt-2 font-semibold">{item.title}</h4>
                  <p className="mt-0.5 text-sm text-faint">{item.when}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* CONTACT */}
        <section id="contact" className="spot scroll-mt-20 bg-ink text-surface">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
            <h2 data-reveal="up" className="max-w-3xl text-5xl font-semibold leading-[1] tracking-tight sm:text-6xl">
              Let&apos;s build <Serif>something.</Serif>
            </h2>
            <p data-reveal="up" style={d(0.1)} className="mt-6 max-w-xl text-lg leading-relaxed opacity-70">
              I&apos;m looking for internships, co-ops, and full-time roles. If
              you want someone who has already taken products from zero to
              paying users, I&apos;d love to talk.
            </p>
            <div data-reveal="up" style={d(0.2)} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="mailto:fanuelwara05@gmail.com"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                fanuelwara05@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/fwara"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-surface/25 px-6 py-3 text-sm font-medium transition-colors hover:border-surface"
              >
                LinkedIn ↗
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-surface/25 px-6 py-3 text-sm font-medium transition-colors hover:border-surface"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-surface/10 px-6 py-8 text-sm opacity-60">
          <p>© 2026 Fanuel Wara</p>
          <p className="text-sm">
            Montreal, QC · English (native) · French (fluent)
          </p>
        </div>
      </footer>
    </div>
  );
}
