const stats = [
  { value: "10,000+", label: "users on FacelessVidz, built solo" },
  { value: "$19K+", label: "ARR three months after launch" },
  { value: "3,000+", label: "daily actives on a Web3 game I helped found" },
  { value: "20+", label: "apps shipped for clients and myself" },
];

const experiences = [
  {
    company: "FacelessVidz",
    role: "Founder & Full-Stack Developer",
    period: "Feb 2026 – Present",
    location: "Montreal, QC",
    bullets: [
      "Built and launched FacelessVidz.com, a SaaS for automated viral short-form video. Grew it to 10,000+ users and thousands of weekly active visitors, all product-led.",
      "Took MRR from $36 in February to $1,534 by late April. About 43x in under three months.",
      "Designed the whole architecture: Next.js, TypeScript, Node.js, and Supabase, plus AI pipelines for scripts, content ideation, and automated video production.",
      "Built the unglamorous parts too: Stripe subscriptions, tiers, webhooks, auth, session management, and internal analytics.",
      "Owned the entire lifecycle, from idea to UX to architecture to deployment.",
    ],
  },
  {
    company: "Avivar Inc",
    role: "Software Developer & Consultant",
    period: "Feb 2025 – Present",
    location: "Montreal, QC",
    bullets: [
      "Lead developer on DrivingCourses.com, a Canada-wide driving school directory. Next.js and .NET 8/9 on AWS, server-rendered so search engines actually like it.",
      "Built a multi-tenant driving school platform that ships as a website, a mobile app, and a desktop app from one React + Vite codebase, using TanStack, Capacitor, and Electron.",
      "Wrote AI-assisted crawling and extraction pipelines on the Google Places API. Ingested 2,000+ driving schools with full structured data and cut manual entry by about 80%.",
      "Built the data models, geolocation search, and AWS image processing workflows behind tens of thousands of records.",
      "Also shipped an internal enterprise system for scheduling, reporting, and multi-location operations in .NET and SQL Server.",
    ],
  },
  {
    company: "Eighties (Web3 Gaming)",
    role: "Founding Full-Stack Developer",
    period: "Jun 2022 – Sep 2022",
    location: "Remote",
    bullets: [
      "Joined the founding team and built the core on-chain game systems and real-time UI. The platform hit 3,000+ daily active users within four months.",
      "Implemented Solana wallet integrations, transaction handling, and the entire Next.js/TypeScript frontend.",
    ],
  },
  {
    company: "Pool Party (Web3)",
    role: "Frontend Developer",
    period: "Apr 2023 – Jan 2024",
    location: "Remote",
    bullets: [
      "Built NFT minting, staking, and token-holder dashboards with Next.js, TypeScript, TailwindCSS, and wallet adapters.",
      "Shipped real-time community dashboards that cleaned up the platform's core flows.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Jan 2022 – Present",
    location: "Montreal, QC",
    bullets: [
      "Delivered 20+ production apps for startups and small businesses across SaaS, AI, and the web.",
      "The specialty: rough idea in, working MVP out, fast. Then I stick around for deployment and maintenance.",
    ],
  },
];

const featuredProject = {
  title: "FacelessVidz",
  year: "2026",
  role: "Founder & Full-Stack Developer",
  metrics: ["10,000+ users", "$19K+ ARR", "43x revenue growth in 3 months"],
  description:
    "An AI SaaS that turns out viral short-form videos automatically. Script generation, content ideation, and video production all run as pipelines I built. Stripe handles the subscriptions. Growth loops handle the users. I handle everything else.",
  stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "Stripe", "OpenAI"],
  link: "https://facelessvidz.com",
};

const projects = [
  {
    title: "Multi-Tenant Driving School Platform",
    year: "2025",
    role: "Software Developer · Avivar Inc",
    description:
      "One React + Vite codebase, three products: a website, a mobile app via Capacitor, and a desktop app via Electron. Multi-tenant underneath, so one platform serves many driving schools.",
    stack: ["React", "Vite", "TanStack", "Capacitor", "Electron"],
    link: null,
  },
  {
    title: "DrivingCourses.com",
    year: "2025",
    role: "Lead Engineer · Avivar Inc",
    description:
      "A driving school directory covering Canada, with US and EU expansion on the roadmap. Server-rendered pages built for SEO, geolocation search, and AI-assisted data ingestion that loaded 2,000+ schools with about 80% less manual entry.",
    stack: ["Next.js", ".NET 8/9", "SQL Server", "AWS"],
    link: null,
  },
  {
    title: "BudgetReveal",
    year: "2025",
    role: "Creator & Full-Stack Developer",
    description:
      "Upload a bank statement, get your spending categorized and explained. Recurring-payment detection, automated summaries, and live budget projections in a mobile-first UI that handles big CSV and PDF files without choking.",
    stack: ["Next.js", "TypeScript", "Node.js"],
    link: "https://budgetreveal.com",
  },
  {
    title: "Eighties · justcoinflip.xyz",
    year: "2022",
    role: "Founding Full-Stack Developer",
    description:
      "An on-chain game platform that hit 3,000+ daily active users in four months. I built the UI, wallet flows, and core game logic, plus HILO, an on-chain prediction card game.",
    stack: ["Next.js", "TypeScript", "Solana"],
    link: "https://www.justcoinflip.xyz",
  },
  {
    title: "Pool Party DApp",
    year: "2023",
    role: "Frontend Developer",
    description:
      "A Web3 savings and NFT platform: minting UI, staking, airdrops, and real-time dashboards for 500+ active users.",
    stack: ["Next.js", "TypeScript", "Solana", "Candy Machine v3"],
    link: "https://joinpoolparty.io",
  },
  {
    title: "BuzzDoc",
    year: "2021",
    role: "Founder & Developer",
    description:
      "AI document analysis, built and demoed before ChatGPT existed. Upload a document, get structured insights back. Presented it at school as an applied AI system.",
    stack: ["Next.js", "Early OpenAI APIs"],
    link: "https://buzzdoc.vercel.app",
  },
];

const otherProjects = [
  {
    title: "Merged Casino",
    link: "https://mergedcasino.vercel.app",
    description: "Casino-style interface experiment with multiple game modules.",
  },
  {
    title: "FX Replay",
    link: "https://fxreplay.vercel.app",
    description: "Replay market data and test trading strategies against it.",
  },
  {
    title: "Solpop",
    link: "https://solpop.vercel.app",
    description: "Pop balloons on Solana for a shot at a jackpot.",
  },
  {
    title: "PoolParty Mint UI",
    link: "https://poolparty-pied.vercel.app",
    description: "Mint page for Pool Party's NFT collection.",
  },
  {
    title: "Solty Krakens Mint",
    link: "https://soltymint.vercel.app/",
    description: "Mint site for the Solty Krakens NFT collection.",
  },
  {
    title: "Solteria",
    link: "https://solteria-six.vercel.app",
    description: "Lottery-style Web3 prototype on Solana.",
  },
  {
    title: "VerifiedSwap",
    link: "https://verifiedswap.vercel.app",
    description: "Frontend prototype for a token swap concept.",
  },
  {
    title: "Member App",
    link: "https://memberapp.vercel.app",
    description: "Prototype portal for gated content and subscriptions.",
  },
  {
    title: "Spanish Finals Quiz",
    link: "https://spanish-finals.vercel.app",
    description: "Quiz app I built to study for my Spanish final.",
  },
];

const skills = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "C#", "SQL"] },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TailwindCSS", "TanStack", "Vite", "SSR/SSG"],
  },
  {
    category: "Backend",
    items: ["Node.js", ".NET", "REST APIs", "Webhooks"],
  },
  {
    category: "Mobile & Desktop",
    items: ["Capacitor (iOS/Android)", "Electron"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQL Server", "Supabase"],
  },
  {
    category: "AI & Automation",
    items: [
      "OpenAI APIs",
      "LLM integration",
      "content pipelines",
      "document parsing",
      "automation workflows",
    ],
  },
  {
    category: "SaaS & Systems",
    items: [
      "Stripe billing",
      "auth systems",
      "analytics",
      "distributed workflows",
      "multi-tenant SaaS architecture",
    ],
  },
  {
    category: "Web3",
    items: [
      "Solana",
      "wallet adapters",
      "Candy Machine v3",
      "on-chain transaction flows",
    ],
  },
  {
    category: "DevOps & Tools",
    items: ["Git", "Docker", "Linux", "Vercel", "Railway", "Netlify", "CI/CD"],
  },
];

const education = [
  {
    period: "2024 – 2027",
    school: "John Abbott College",
    detail: "Computer Science Technical Program · Dean's List every semester",
  },
  {
    period: "2025",
    school: "McGill University",
    detail: "Computer Science Summer Program",
  },
  {
    period: "2024",
    school: "Dawson College",
    detail:
      "Artificial Intelligence Certification: AI fundamentals, neural networks, and applied ML, taught by professors from the Dawson Accelerator program",
  },
  {
    period: "2019 – 2024",
    school: "West Island College",
    detail: "High School Diploma, High Sciences",
  },
];

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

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
      className={`text-accent transition-opacity hover:opacity-70 ${className}`}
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
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-16 sm:py-20">
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>
      {sub && <p className="mt-2 max-w-2xl text-sm text-muted">{sub}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-line bg-surface/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-sm font-semibold tracking-tight">
            Fanuel Wara
          </a>
          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-5 sm:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="https://github.com/fwara07"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* HERO */}
        <section className="py-16 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
            Full-Stack Developer & Founder · AI · SaaS · Web3
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Fanuel Wara
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            I like taking an idea, shipping it, and watching real users show up.
            Most recently that was{" "}
            <ExternalLink href="https://facelessvidz.com" className="font-medium">
              FacelessVidz
            </ExternalLink>
            , an AI video SaaS I built solo:{" "}
            <span className="font-medium text-ink">10,000+ users</span> and{" "}
            <span className="font-medium text-ink">$19K+ ARR</span> in its first
            three months.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            I build production platforms across web, AI, and Web3. Right now I
            study Computer Science at John Abbott College, on the Dean&apos;s
            List every semester, and ship the rest of the time.
          </p>
          <p className="mt-4 font-mono text-xs text-faint">
            Montreal, QC · Open to full-time roles, internships, and co-ops ·
            Available Summer 2026
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:fanuelwara05@gmail.com"
              className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-opacity hover:opacity-80"
            >
              Get in touch
            </a>
            <ExternalLink href="https://github.com/fwara07" className="text-sm font-medium">
              GitHub ↗
            </ExternalLink>
            <ExternalLink
              href="https://www.linkedin.com/in/fwara"
              className="text-sm font-medium"
            >
              LinkedIn ↗
            </ExternalLink>
          </div>
        </section>

        {/* STATS */}
        <section aria-label="Highlights" className="border-y border-line">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 py-10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl font-semibold tracking-tight tabular-nums">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-sm leading-snug text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>

        {/* EXPERIENCE */}
        <Section id="experience" title="Experience">
          <div className="space-y-12">
            {experiences.map((exp) => (
              <article
                key={exp.company + exp.period}
                className="grid gap-3 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <p className="pt-0.5 font-mono text-xs text-faint">
                  {exp.period}
                </p>
                <div>
                  <h3 className="font-semibold">{exp.role}</h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted marker:text-faint">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section
          id="projects"
          title="Selected Work"
          sub="Some solo, some for clients. All shipped."
        >
          <article className="rounded-lg border border-line p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight">
                {featuredProject.title}
              </h3>
              <span className="font-mono text-xs text-faint">
                {featuredProject.year}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted">{featuredProject.role}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {featuredProject.metrics.map((metric) => (
                <span key={metric} className="text-sm font-medium">
                  {metric}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
              {featuredProject.description}
            </p>
            <p className="mt-5 font-mono text-xs text-faint">
              {featuredProject.stack.join(" · ")}
            </p>
            <ExternalLink
              href={featuredProject.link}
              className="mt-4 inline-block text-sm font-medium"
            >
              facelessvidz.com ↗
            </ExternalLink>
          </article>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-lg border border-line p-6 transition-colors hover:border-faint"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold">{project.title}</h3>
                  <span className="shrink-0 font-mono text-xs text-faint">
                    {project.year}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted">{project.role}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <p className="mt-4 font-mono text-xs text-faint">
                  {project.stack.join(" · ")}
                </p>
                {project.link && (
                  <ExternalLink
                    href={project.link}
                    className="mt-3 text-sm font-medium"
                  >
                    View project ↗
                  </ExternalLink>
                )}
              </article>
            ))}
          </div>
        </Section>

        {/* MORE PROJECTS */}
        <Section
          id="more-projects"
          title="More Projects"
          sub="Smaller experiments and prototypes. I ship a lot."
        >
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <div key={project.title}>
                <ExternalLink
                  href={project.link}
                  className="text-sm font-medium text-ink hover:opacity-100"
                >
                  {project.title} <span className="text-faint">↗</span>
                </ExternalLink>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="Skills">
          <dl className="divide-y divide-line border-y border-line">
            {skills.map(({ category, items }) => (
              <div
                key={category}
                className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-8"
              >
                <dt className="text-sm font-medium">{category}</dt>
                <dd className="text-sm leading-relaxed text-muted">
                  {items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* EDUCATION */}
        <Section id="education" title="Education & Recognition">
          <div className="space-y-8">
            {education.map((entry) => (
              <div
                key={entry.school}
                className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <p className="pt-0.5 font-mono text-xs text-faint">
                  {entry.period}
                </p>
                <div>
                  <h3 className="text-sm font-semibold">{entry.school}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-sm font-semibold uppercase tracking-wide text-faint">
            Hackathons
          </h3>
          <div className="mt-4 grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-8">
            <p className="pt-0.5 font-mono text-xs text-faint">Jan 2026</p>
            <div>
              <h3 className="text-sm font-semibold">
                ConUHacks X · Concordia University
              </h3>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">
                An AI coding-education app for the problem of learning to code
                when AI does the work for you. GitHub integration tracked what
                learners actually wrote, and the AI coached fundamentals instead
                of handing over answers. Designed, built, and shipped in 24
                hours.
              </p>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section
          id="contact"
          title="Get in touch"
          sub="I'm after full-time roles, internships, and co-ops for Summer 2026. If you want someone who has already taken a product from zero to paying users, let's talk."
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:fanuelwara05@gmail.com"
              className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-opacity hover:opacity-80"
            >
              fanuelwara05@gmail.com
            </a>
            <ExternalLink
              href="https://www.linkedin.com/in/fwara"
              className="text-sm font-medium"
            >
              LinkedIn ↗
            </ExternalLink>
            <ExternalLink
              href="https://github.com/fwara07"
              className="text-sm font-medium"
            >
              GitHub ↗
            </ExternalLink>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-8">
          <p className="text-sm text-muted">© 2026 Fanuel Wara</p>
          <p className="font-mono text-xs text-faint">
            Montreal, QC · English (native) · French (fluent)
          </p>
        </div>
      </footer>
    </div>
  );
}
