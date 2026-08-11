---
title: "CareGap: AI-Powered Medical Bill Dispute Navigator"
track: "Healthcare"
techStack: ["FastAPI", "Next.js", "Claude Vision", "Pandas", "Pydantic"]
summary: "A full-stack AI app that reads a medical bill, checks it against 18,000+ CMS Medicare rates, and hands you a ready-to-send dispute package in under 30 seconds."
githubUrl: "https://github.com/Saketkachchhi/CareGap"
coverImage: "https://images.unsplash.com/photo-1702306946700-4cae9f2dfe82?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Medical billing errors affect roughly 1 in 3 Americans every year, and most of us have no way to catch them.

- Reading an Explanation of Benefits takes the same coding expertise a provider's own billing staff uses — expertise no patient has.
- Get hit with an unexpected denial, and you have no way to judge whether the charge is legitimate or worth disputing.
- Billions in rightful reimbursements go unclaimed every year because the dispute process is too opaque to navigate alone.

## What I Built

- **Architected** a two-tier cloud application — a modern web experience paired with a scalable backend service — to deliver an end-to-end, automated bill-review workflow.
- **Engineered** an AI-powered **Document Intelligence** module using **Claude Vision** to pull billing codes, charges, and provider details straight off a photographed or scanned bill, no manual data entry required.
- **Built** a **Rate Benchmarking Engine** in **Pandas** that checks every extracted charge against a database of **18,000+ CMS Medicare reference rates**, flagging overcharges, duplicate billing, and coding errors on the spot.
- **Developed** a **Legal Compliance Matching** module that pairs each flagged error with the exact federal or state consumer-protection statute behind it, so every recommendation is grounded in real legal precedent.
- **Automated** the generation of formal dispute letters and a step-by-step action plan, turning complex billing errors into documentation a patient can actually use.
- **Implemented** an intelligent caching layer to instantly re-serve previously analyzed cases, cutting redundant processing and operating cost.
- **Delivered** the full build in a 36-hour innovation sprint at HackPrinceton, owning the data sourcing, pricing-benchmark methodology, and overcharge-detection logic for a three-person team.

## The Impact

- **Cut bill-review time to under 30 seconds**, turning a process that normally eats hours of manual research into a near-instant answer.
- **Delivered audit-grade pricing accuracy** by benchmarking against verified government rate data instead of AI estimation, keeping results consistent and defensible.
- **Built in a real compliance safeguard**: every cited legal protection is cross-checked against source documentation before it ever reaches the user, so bad guidance never slips through.
