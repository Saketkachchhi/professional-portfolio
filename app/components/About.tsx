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
      "Engineered predictive machine learning models, out-of-core ETL pipelines, and automated CRM analytics to identify high-risk cohorts and optimize supply chains.",
  },
  {
    tool: "SQL",
    application:
      "Built robust data management frameworks for B2B lead-scoring algorithms, tracking funnel metrics, and conducting complex window-function queries to isolate conversion drop-offs.",
  },
  {
    tool: "Microsoft Excel",
    application:
      "Modeled complex financial scenarios and built pivot-table-driven KPI trackers to support ERP process audits and B2B revenue forecasting.",
  },
  {
    tool: "DuckDB & Parquet",
    application:
      "Architected a memory-efficient, columnar ETL pipeline to process 28 GB of subscription data (~970k users), overcoming strict hardware constraints for high-volume analytics.",
  },
  {
    tool: "XGBoost",
    application:
      "Developed a highly precise (0.9573 ROC-AUC) gradient-boosted classifier to predict customer churn, employing advanced class-balancing and SHAP values for behavioral driver interpretation.",
  },
  {
    tool: "Streamlit",
    application:
      "Deployed live, interactive dashboards to monitor KPI performance in real-time, visualizing retention ROI simulators and B2B conversion funnels for strategic planning.",
  },
  {
    tool: "Odoo ERP",
    application:
      "Analyzed operational workflows for manufacturing and retail clients, integrating full-lifecycle ERP systems and driving actionable process optimizations.",
  },
  {
    tool: "Tableau",
    application:
      "Leveraged advanced data visualization techniques to distill complex Medicare claims data into executive-ready dashboards, enhancing stakeholder management.",
  },
  {
    tool: "Power BI",
    application:
      "Built interactive Power BI dashboards to track KPI performance and surface real-time insights, enabling self-service reporting for non-technical business stakeholders.",
  },
  {
    tool: "PowerPoint",
    application:
      "Designed executive-ready presentations and stakeholder decks, translating dense technical findings into clear, persuasive business narratives for leadership audiences.",
  },
  {
    tool: "FastAPI & Next.js",
    application:
      "Architected real-time, agentic web applications bridging complex machine learning backends with clean, responsive frontend interfaces.",
  },
  {
    tool: "Docker & Redpanda",
    application:
      "Containerized event-driven architectures and streaming data pipelines to simulate live point-of-sale orders for end-to-end supply chain control towers.",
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

  const timeline = [
    {
      period: "2025 – Present · MS in Business Analytics & AI",
      title: "Graduate Student & BI&A Club Secretary @ Stevens Institute of Technology",
      summary:
        "Pairing rigorous statistical modeling with hands-on club leadership, while keeping a 3.904 GPA along the way.",
      details: [
        "Serving as Secretary for the BI&A Club, helping drive student-led analytics initiatives.",
        "Mastered healthcare analytics frameworks, serving as Project Lead for a 5-person team to build a predictive commercial strategy model recognized as the best project of the semester.",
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
      period: "May 2026 – Present",
      title: "Graduate Assistant @ International Student and Scholar Services (ISSS)",
      summary:
        "Streamlining department operations and managing complex student data workflows at Stevens Institute of Technology.",
      details: [
        "Driving operational efficiency by analyzing, organizing, and reporting on large volumes of international student compliance data.",
        "Collaborating cross-functionally to improve stakeholder communication and streamline administrative onboarding pipelines.",
      ],
      icon: (
        <Image
          src="/isss-logo.png"
          alt="International Student and Scholar Services"
          width={48}
          height={48}
          className="h-7 w-7 rounded-full object-contain sm:h-9 sm:w-9"
        />
      ),
    },
    {
      period: "2024 – 2025 · Business Strategy Analyst Intern",
      title: "Strategy Analyst @ Uncanny Consulting Services LLP",
      summary:
        "Dug into Odoo ERP data and ran agile testing cycles to untangle cross-functional inefficiencies and keep processes moving smoothly.",
      details: [
        "Partnered with manufacturing, retail, and education clients to integrate ERP systems, supporting the full deployment lifecycle from requirements gathering through optimization.",
        "Ran unit testing and bug tracking inside agile, cross-functional teams to keep every software release high quality.",
      ],
      icon: <BriefcaseIcon />,
    },
    {
      period: "2022 – 2024 · Senior Manager (Business Development & Global Volunteer)",
      title: "Senior Manager @ AIESEC India",
      summary:
        "Led international sales and analytics initiatives that grew revenue by 40% and reshaped our recruitment pipeline to boost team productivity by 65%.",
      details: [
        "Rolled out analytics-driven CRM and lead-tracking tools that sharpened KPI monitoring and reporting accuracy.",
        "Managed the organization's largest event in five years, bringing together 500+ participants.",
      ],
      icon: <GlobeIcon />,
    },
    {
      period: "2021 – 2025 · B.E. in Computer Engineering",
      title: "Computer Engineering @ SVIT",
      summary:
        "Built a solid technical foundation in software architecture, ETL pipelines, and systems design, graduating with a 3.68 GPA.",
      details: [
        "Built a hands-on foundation in software architecture, relational databases, and core computing systems.",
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

  return (
    <div className="mx-auto max-w-4xl">
      {/* Section 1: The Creative Hook */}
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
          Hi, I&apos;m Saket.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">
          I&apos;m a Data and Business Strategy Analyst based in Hoboken, NJ. My path started in
          computer engineering, where I learned to build robust systems from the ground up. But I
          quickly discovered that writing the code is only half the story—the part I love most is
          connecting that system to a real business outcome.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          These days that means optimizing ERP workflows, helping global non-profits grow revenue
          by 40%, or building machine learning pipelines—different problems, same instinct: turn
          a messy operational bottleneck into measurable ROI. I&apos;m currently pursuing my MS in
          Business Analytics and AI at Stevens Institute of Technology, and I&apos;m most at home
          right at the intersection of hands-on technical work and executive-level strategy.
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

      {/* Section 3: The Arsenal — hover-reveal card grid */}
      <div className="mt-20">
        <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
          The Arsenal
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARSENAL.map((item) => (
            <div
              key={item.tool}
              className="group rounded-xl border border-slate-200 bg-white p-6 text-center transition-all duration-300 hover:border-accent hover:shadow-md"
            >
              <h4 className="text-base font-semibold tracking-tight text-foreground">
                {item.tool}
              </h4>
              <div className="mt-3 max-h-40 overflow-hidden opacity-100 transition-all duration-300 ease-in-out md:mt-0 md:max-h-0 md:opacity-0 md:group-hover:mt-3 md:group-hover:max-h-40 md:group-hover:opacity-100">
                <p className="text-sm leading-relaxed text-slate-600">{item.application}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
