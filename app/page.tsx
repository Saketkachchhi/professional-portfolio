import fs from "fs";
import path from "path";
import Image from "next/image";
import { getAllProjects } from "@/lib/projects";
import Portfolio from "./components/Portfolio";

const TECH_STACK = [
  "DuckDB",
  "Python",
  "SQL",
  "Streamlit",
  "XGBoost",
  "FastAPI",
  "Next.js",
  "Docker",
  "Redpanda",
  "OR-Tools",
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

function MapPinIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="text-accent">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-7.58 7-12a7 7 0 10-14 0c0 4.42 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CARD_CLASS =
  "rounded-xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-slate-800";

export default function Home() {
  const projects = getAllProjects();
  const hasHeadshot = hasAsset("headshot.jpg");
  const hasStevensLogo = hasAsset("stevens-logo.png");
  const hasSvitLogo = hasAsset("svit-logo.png");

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

      <section id="about" className="scroll-mt-16 border-b border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight">About</h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-flow-row-dense">
            <div className={`${CARD_CLASS} md:col-span-2`}>
              <h3 className="text-lg font-semibold tracking-tight">From Code to Strategy</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                My technical foundation started in pure computer engineering, building robust
                systems and writing low-level code. However, I quickly realized that technology
                must be anchored to measurable business outcomes. Today, I combine an
                engineer&apos;s problem-solving precision with a strategist&apos;s focus on
                operational impact.
              </p>
            </div>

            <div className={CARD_CLASS}>
              {hasStevensLogo ? (
                <Image
                  src="/stevens-logo.png"
                  alt="Stevens Institute of Technology"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              ) : (
                <AcademicCapIcon />
              )}
              <h3 className="mt-4 text-base font-semibold">MS, Business Analytics &amp; AI</h3>
              <p className="mt-1 text-sm text-slate-600">Stevens Institute of Technology</p>
              <span className="mt-4 inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-accent">
                4.000 Term GPA
              </span>
            </div>

            <div className={CARD_CLASS}>
              {hasSvitLogo ? (
                <Image
                  src="/svit-logo.png"
                  alt="SVIT"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              ) : (
                <CodeIcon />
              )}
              <h3 className="mt-4 text-base font-semibold">BE, Computer Engineering</h3>
              <p className="mt-1 text-sm text-slate-600">SVIT</p>
              <span className="mt-4 inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-accent">
                3.68 GPA
              </span>
            </div>

            <div className={CARD_CLASS}>
              <h3 className="text-base font-semibold">Leadership &amp; Strategy</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <p className="font-semibold text-foreground">Secretary</p>
                  <p className="text-slate-600">BI&amp;A Club</p>
                </li>
                <li>
                  <p className="font-semibold text-foreground">Senior Manager</p>
                  <p className="text-slate-600">AIESEC India</p>
                </li>
                <li>
                  <p className="font-semibold text-foreground">Business Strategy Analyst</p>
                  <p className="text-slate-600">Uncanny Consulting Services</p>
                </li>
              </ul>
            </div>

            <div className={`${CARD_CLASS} md:col-span-2`}>
              <h3 className="text-base font-semibold">The Arsenal</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className={CARD_CLASS}>
              <MapPinIcon />
              <h3 className="mt-4 text-base font-semibold">Hoboken, NJ</h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Open to new opportunities
              </p>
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
