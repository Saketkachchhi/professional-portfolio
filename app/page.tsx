import fs from "fs";
import path from "path";
import Image from "next/image";
import { getAllProjects } from "@/lib/projects";
import About from "./components/About";
import Portfolio from "./components/Portfolio";

function hasAsset(filename: string): boolean {
  try {
    const filePath = path.join(process.cwd(), "public", filename);
    return fs.statSync(filePath).size > 0;
  } catch {
    return false;
  }
}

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

      <section id="about" className="scroll-mt-16 border-b border-border bg-white px-6 py-24">
        <About hasStevensLogo={hasStevensLogo} hasSvitLogo={hasSvitLogo} />
      </section>

      <section id="portfolio" className="scroll-mt-16 border-b border-border px-6 py-24">
        <Portfolio projects={projects} />
      </section>

      <section id="contact" className="scroll-mt-16 px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mt-3 text-slate-600">
            I am currently open to new opportunities in data analytics, operations, and
            business strategy. Reach out via email, connect with me on LinkedIn, or call me
            directly to discuss how we can work together.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="mailto:saketkachchhi@gmail.com"
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-slate-800"
            >
              Email Me
            </a>
            <a
              href="tel:+17326896495"
              className="inline-flex items-center rounded-md border border-border px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-slate-50"
            >
              Call: +1 (732) 689-6495
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
