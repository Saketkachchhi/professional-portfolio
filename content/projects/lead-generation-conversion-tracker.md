---
title: "AIESEC B2B Lead Generation & Conversion Funnel Tracker"
track: "FinTech & Retail"
techStack: ["SQL", "SQLite", "Python", "Streamlit", "Plotly"]
summary: "A pure-SQL lead-scoring and funnel-analytics platform modeling Saket's own AIESEC Business Development Manager workflow, computing stage-to-stage conversion and a channel-aware lead score entirely in SQL views with zero business logic in the application layer."
githubUrl: "https://github.com/Saketkachchhi/lead-generation-conversion-tracker"
coverImage: "https://images.unsplash.com/photo-1758873268998-2f77c2d38862?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Tracking a B2B lead from first contact to signed partnership outgrows a spreadsheet fast.

- No way to see which leads deserve attention today versus tomorrow once volume rises.
- Spreadsheets can't reliably compute stage-to-stage conversion or a channel-aware lead score at scale.
- This project models the real pipeline **Saket** managed as a Business Development Manager sourcing companies for **AIESEC**'s Global Talent and Global Volunteer programs.

## Architectural Solution

- Solo project, built SQL-first: `app.py` never computes a conversion rate or lead score in Python. It only queries views.
- **`schema.sql`**: normalized around 3 tables: `leads`, `funnel_stages` (Contacted, Meeting, Proposal, Converted), and `lead_interactions` as an append-only event log.
- **`analysis.sql`** defines two views carrying all business logic:
  - `vw_funnel_dropoff`: uses `LAG()` and `FIRST_VALUE()` window functions to compute stage-to-stage and overall conversion in one pass.
  - `vw_lead_scoring`: applies a **1.5x score multiplier**, capped at 100, to Referral or Event leads that have progressed past initial contact.
- **`data_gen.py`**: generates 1,000 realistic leads using only the Python standard library, no pandas.
- **Streamlit + Plotly** dashboard reproduces the view logic locally so sidebar filters stay consistent across the funnel chart, conversion line chart, and lead table.

## Measurable Business Impact

- **Business logic lives entirely in versioned SQL**, auditable and testable independent of the dashboard code.
- **Real-time KPI tracking**: total pipeline leads, overall conversion rate, single-day conversion record.
- **Full lead-level traceability**: every lead is searchable, with converted leads highlighted and scores rendered as a heatmap. No lead is ever a black box.
