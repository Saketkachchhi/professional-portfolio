"use client";

import { useState } from "react";
import Image from "next/image";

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

const ARSENAL = [
  {
    tool: "Python",
    application:
      "Engineered end-to-end supply chain optimization pipelines and predictive machine learning models.",
  },
  {
    tool: "SQL",
    application:
      "Built a robust SQL data management framework to track leads from initial contact to final conversion.",
  },
  {
    tool: "DuckDB",
    application:
      "Architected an out-of-core ETL pipeline to process 28 GB of subscription data, successfully overcoming hardware memory constraints.",
  },
  {
    tool: "XGBoost",
    application:
      "Developed a classifier achieving 0.9573 ROC-AUC to predict customer churn, employing advanced class-balancing techniques.",
  },
  {
    tool: "Streamlit",
    application:
      "Deployed live, interactive dashboards for retention ROI simulation and real-time lead tracking.",
  },
  {
    tool: "Odoo ERP",
    application:
      "Analyzed operational data to resolve inefficiencies and drive actionable process improvements.",
  },
  {
    tool: "Tableau",
    application:
      "Leveraged data visualization to enhance stakeholder management and monitor KPI performance.",
  },
  {
    tool: "Parquet",
    application:
      "Utilized columnar storage formats for high-speed, memory-efficient data querying in risk-scoring engines.",
  },
  {
    tool: "FastAPI & Next.js",
    application:
      "Architected real-time, agentic web applications bridging complex backend models with clean frontend interfaces.",
  },
  {
    tool: "Docker & Redpanda",
    application:
      "Containerized event-driven supply chain control towers streaming synthetic POS orders.",
  },
];

export default function About({
  hasStevensLogo,
  hasSvitLogo,
}: {
  hasStevensLogo: boolean;
  hasSvitLogo: boolean;
}) {
  const [expandedNode, setExpandedNode] = useState<number | null>(null);
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const timeline = [
    {
      period: "2025 – Present · MS in Business Analytics & AI",
      title: "Graduate Student & BI&A Club Secretary @ Stevens Institute of Technology",
      summary:
        "Combining advanced statistical modeling with executive leadership to drive student-led analytics initiatives, maintaining a 3.904 GPA.",
      details: [
        "Serving as Secretary for the BI&A Club, driving student-led analytics initiatives.",
        "Completing advanced coursework in experimental design and machine learning.",
      ],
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
      details: [
        "Integrated ERP systems for manufacturing, retail, and education clients, supporting the full deployment lifecycle from requirements gathering to optimization.",
        "Conducted unit testing and bug tracking within agile, cross-functional teams to ensure high-quality software releases.",
      ],
      icon: <BriefcaseIcon />,
    },
    {
      period: "2022 – 2024 · Senior Manager (Business Development & Global Volunteer)",
      title: "Senior Manager @ AIESEC India",
      summary:
        "Led international sales and analytics initiatives, securing a 40% revenue increase and streamlining recruitment pipelines to boost team productivity by 65%.",
      details: [
        "Implemented analytics-driven CRM and lead-tracking solutions to improve KPI monitoring and reporting accuracy.",
        "Managed the organization's largest event in the last 5 years with 500+ participants.",
      ],
      icon: <GlobeIcon />,
    },
    {
      period: "2021 – 2025 · B.E. in Computer Engineering",
      title: "Computer Engineering @ SVIT",
      summary:
        "Engineered a rigorous technical foundation in software architecture, ETL pipelines, and robust systems design, graduating with a 3.68 GPA.",
      details: [
        "Built foundational understanding of software architecture, relational databases, and core computing systems.",
      ],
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

  const activeApplication = ARSENAL.find((item) => item.tool === activeTech)?.application;

  return (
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
          {timeline.map((item, index) => {
            const isExpanded = expandedNode === index;
            return (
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

                <button
                  type="button"
                  onClick={() => setExpandedNode(isExpanded ? null : index)}
                  aria-expanded={isExpanded}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-slate-800"
                >
                  Read More
                  <span
                    aria-hidden="true"
                    className={`inline-block transition-transform duration-300 ${
                      isExpanded ? "-rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="max-w-xl overflow-hidden">
                    <ul className="space-y-2 border-l-2 border-slate-100 pl-4 text-sm leading-relaxed text-slate-600">
                      {item.details.map((detail) => (
                        <li key={detail} className="list-disc marker:text-slate-300">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Section 3: The Command Center Arsenal */}
      <div className="mt-20">
        <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
          The Arsenal
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {ARSENAL.map((item) => {
            const isActive = activeTech === item.tool;
            return (
              <button
                key={item.tool}
                type="button"
                onClick={() => setActiveTech(item.tool)}
                aria-pressed={isActive}
                className={`rounded-full border px-3 py-2 text-center text-xs font-semibold transition-all ${
                  isActive
                    ? "border-accent bg-accent text-white shadow-sm"
                    : "border-border bg-white text-slate-600 hover:bg-slate-100 hover:text-accent"
                }`}
              >
                {item.tool}
              </button>
            );
          })}
        </div>

        <div className="mt-6 min-h-[6.5rem] rounded-xl border border-border border-l-4 border-l-accent bg-slate-50 p-6">
          <p
            key={activeTech ?? "empty"}
            className="animate-[fade-in_0.35s_ease-out] text-sm leading-relaxed text-slate-600"
          >
            {activeApplication ??
              "Select a technology from the arsenal to view its strategic business application."}
          </p>
        </div>
      </div>
    </div>
  );
}
