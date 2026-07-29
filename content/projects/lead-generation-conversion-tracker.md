---
title: "AIESEC B2B Lead Generation & Conversion Funnel Tracker"
track: "FinTech & Retail"
techStack: ["SQL", "SQLite", "Python", "Streamlit", "Plotly"]
summary: "A pure-SQL lead-scoring and funnel-analytics platform modeling a real-world Business Development Manager workflow, computing stage-to-stage conversion and a channel-aware lead score entirely in SQL views with zero business logic in the application layer."
githubUrl: "https://github.com/Saketkachchhi/lead-generation-conversion-tracker"
coverImage: "https://images.unsplash.com/photo-1758873268998-2f77c2d38862?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Tracking a B2B lead from first contact to signed partnership outgrows a spreadsheet fast.

- No way to see which leads deserve attention today versus tomorrow once volume rises.
- Spreadsheets can't reliably compute stage-to-stage conversion or a channel-aware lead score at scale.
- This project models a real corporate-partnership pipeline for AIESEC, a global talent and volunteer placement organization, built from direct Business Development Manager experience.

## Architectural Solution

- **Designed** a normalized relational data model to structure the full lead lifecycle, from initial contact through signed partnership, capturing every stage transition as a permanent, auditable record.
- **Engineered** a SQL-native analytics layer, embedding all conversion-rate and lead-scoring logic directly into the database rather than the application code, keeping business rules consistent and independently testable.
- **Developed** a dynamic lead-scoring methodology that weights leads by acquisition channel and pipeline progression, prioritizing high-intent prospects such as referrals and event contacts over cold outreach.
- **Built** an interactive analytics dashboard (**Streamlit**, **Plotly**) visualizing funnel drop-off, conversion velocity, and individual lead status for day-to-day pipeline management.

## Measurable Business Impact

- **Centralized all business logic into a single, auditable analytics layer**, ensuring lead-scoring and conversion metrics stay consistent and independently verifiable.
- **Delivered real-time pipeline visibility**, including total lead volume, overall conversion rate, and daily conversion performance.
- **Enabled full lead-level traceability**, ensuring no prospect is lost or overlooked as it moves through the pipeline.
