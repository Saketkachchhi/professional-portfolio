import fs from "fs";
import path from "path";
import Image from "next/image";
import { getAllProjects } from "@/lib/projects";
import Portfolio from "./components/Portfolio";

const TECH_STACK = [
  "Python",
  "SQL",
  "DuckDB",
  "XGBoost",
  "Streamlit",
  "Parquet",
  "FastAPI",
  "Next.js",
  "Docker",
  "Redpanda",
  "OR-Tools",
  "Odoo ERP",
  "Tableau",
];

function hasAsset(filename: string): boolean {
  try {
    const filePath = path.join(process.cwd(), "public", filename);
    return fs.statSync(filePath).size > 0;
  } catch {
    return false;
  }
}

function AcademicCapIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-accent">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.5 9.75v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-accent">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-accent">
      <rect x="3" y="7" width="18" height="13" rx="2" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-accent">
      <circle cx="12" cy="12" r="9" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12h18M12 3c2.5 2.5 3.75 6 3.75 9s-1.25 6.5-3.75 9c-2.5-2.5-3.75-6-3.75-9S9.5 5.5 12 3z"
      />
    </svg>
  );
}

const TIMELINE_NODE_CLASS =
  "absolute left-5 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 bg-white shadow-sm sm:left-6 sm:h-12 sm:w-12";

export default function Home() {
  const projects = getAllProjects();
  const hasHeadshot = hasAsset("headshot.jpg");
  const hasStevensLogo = hasAsset("stevens-logo.png");
  const hasSvitLogo = hasAsset("svit-logo.png");

  const timeline = [
    {
      period: "2025 – Present · MS in Business Analytics & AI",
      title: "Graduate Student & BI&A Club Secretary @ Stevens Institute of Technology",
      summary:
        "Combining advanced statistical modeling with executive leadership to drive student-led analytics initiatives, maintaining a 3.904 GPA.",
      icon: hasStevensLogo ? (
        <Image
          src="/stevens-logo.png"
          alt="Stevens Institute of Technology"
          width={48}
          height={48}
          className="h-7 w-7 object-contain sm:h-9 sm:w-9"
        />
      ) : (
        <AcademicCapIcon />
      ),
    },
    {
      period: "2024 – 2025 · Business Strategy Analyst Intern",
      title: "Strategy Analyst @ Uncanny Consulting Services LLP",
      summary:
        "Analyzed Odoo ERP operational data and executed agile unit testing to resolve cross-functional inefficiencies and drive process optimization.",
      icon: <BriefcaseIcon />,
    },
    {
      period: "2022 – 2024 · Senior Manager (Business Development & Global Volunteer)",
      title: "Senior Manager @ AIESEC India",
      summary:
        "Led international sales and analytics initiatives, securing a 40% revenue increase and streamlining recruitment pipelines to boost team productivity by 65%.",
      icon: <GlobeIcon />,
    },
    {
      period: "2021 – 2025 · B.E. in Computer Engineering",
      title: "Computer Engineering @ SVIT",
      summary:
        "Engineered a rigorous technical foundation in software architecture, ETL pipelines, and robust systems design, graduating with a 3.68 GPA.",
      icon: hasSvitLogo ? (
        <Image
          src="/svit-logo.png"
          alt="SVIT"
          width={48}
          height={48}
          className="h-7 w-7 object-contain sm:h-9 sm:w-9"
        />
      ) : (
        <CodeIcon />
      ),
    },
  ];

  return (
    <>
      <section id="hero" className="scroll-mt-16 border-b border-border px-6 py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-6 text-left">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Saket Kachchhi
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Bridging{" "}
              <span className="bg-gradient-to-r from-accent to-slate-600 bg-clip-text text-transparent">
                Technical Engineering
              </span>{" "}
              and{" "}
              <span className="bg-gradient-to-r from-accent to-slate-600 bg-clip-text text-transparent">
                Business Strategy
              </span>
            </h1>
            <p className="max-w-xl text-lg text-slate-600">
              I architect data-driven systems that solve concrete operational bottlenecks.
            </p>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href="#portfolio"
                className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-slate-800"
              >
                View My Work
              </a>
              <a
                href="/resume.pdf"
                download="Saket_Kachchhi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-slate-800"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            {hasHeadshot ? (
              <div className="relative h-72 w-72 overflow-hidden rounded-[3rem] border border-border shadow-xl sm:h-80 sm:w-80">
                <Image
                  src="/headshot.jpg"
                  alt="Saket Kachchhi"
                  fill
                  priority
                  sizes="(min-width: 640px) 320px, 288px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-72 w-72 items-center justify-center rounded-[3rem] border border-border bg-gradient-to-br from-accent to-slate-600 shadow-xl sm:h-80 sm:w-80">
                <span className="text-6xl font-bold text-white/90">SK</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-16 border-b border-border bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl">
          {/* Section 1: The Creative Hook */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-accent to-slate-500 bg-clip-text text-transparent">
                From Code to Strategy
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Engineering dictates <em className="font-semibold not-italic text-foreground">how</em> a
              system is built; strategy dictates{" "}
              <em className="font-semibold not-italic text-foreground">why</em>. My career has been
              defined by executing both simultaneously. From managing 500-person events and driving
              40% revenue growth at AIESEC while completing my Computer Engineering degree, to
              currently pursuing my MS in Business Analytics alongside executive club
              leadership—I thrive at the intersection of technical execution and operational
              leadership.
            </p>
          </div>

          {/* Section 2: The Unified Vertical Timeline */}
          <div className="relative mt-20">
            <div
              aria-hidden="true"
              className="absolute left-5 top-1 bottom-1 w-0.5 bg-slate-200 sm:left-6"
            />
            <ol className="space-y-12">
              {timeline.map((item) => (
                <li key={item.title} className="relative pl-14 sm:pl-16">
                  <span className={TIMELINE_NODE_CLASS}>{item.icon}</span>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Section 3: The Compact Toolkit */}
          <div className="mt-20 text-center">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              The Arsenal
            </h3>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border px-3 py-1 text-xs font-medium text-slate-600 transition-all hover:bg-slate-100 hover:text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="scroll-mt-16 border-b border-border px-6 py-24">
        <Portfolio projects={projects} />
      </section>

      <section id="contact" className="scroll-mt-16 px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mt-3 text-slate-600">
            I am currently open to new opportunities in data analytics, operations, and
            business strategy. Reach out via email or connect with me on LinkedIn to discuss
            how we can work together.
          </p>
          <a
            href="mailto:saketkachchhi@gmail.com"
            className="mt-6 inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-slate-800"
          >
            Email Me
          </a>
        </div>
      </section>
    </>
  );
}
