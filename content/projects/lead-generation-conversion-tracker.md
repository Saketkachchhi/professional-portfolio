---
title: "AIESEC B2B Lead Generation & Conversion Funnel Tracker"
track: "FinTech & Retail"
techStack: ["SQL", "SQLite", "Python", "Streamlit", "Plotly"]
summary: "A pure-SQL lead-scoring and funnel-analytics platform modeling Saket's own AIESEC Business Development Manager workflow, computing stage-to-stage conversion and a channel-aware lead score entirely in SQL views with zero business logic in the application layer."
githubUrl: "https://github.com/Saketkachchhi/lead-generation-conversion-tracker"
coverImage: "https://images.unsplash.com/photo-1758873268998-2f77c2d38862?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Tracking a B2B lead from first contact through a signed partnership — and knowing which leads actually deserve attention today rather than tomorrow — outgrows a spreadsheet quickly once volume rises. This project directly models the corporate-partnership pipeline Saket managed as a Business Development Manager sourcing companies for AIESEC's Global Talent and Global Volunteer programs.

## Architectural Solution

A solo project, built deliberately SQL-first: `app.py` never computes a conversion rate or a lead score in Python. It only queries views and renders the results, which keeps the analytics engine testable and portable independent of whatever frontend sits on top of it.

The schema (`schema.sql`) is normalized around three tables — `leads` (one row per B2B lead: company, industry, source, base score), `funnel_stages` (the four ordered stages: Contacted → Meeting → Proposal → Converted), and `lead_interactions`, an append-only event log recording one row per lead per stage reached, timestamped. Both downstream analytical views are built entirely from that event log.

`analysis.sql` carries all of the business logic as two views. `vw_funnel_dropoff` uses the `LAG()` and `FIRST_VALUE()` window functions over stage-ordered counts to compute stage-to-stage conversion and conversion relative to the very first stage in a single pass, rather than a chain of self-joins. `vw_lead_scoring` applies a 1.5x score multiplier, capped at 100, specifically to leads sourced from Referral or Event channels that have already progressed past the initial Contacted stage — encoding the real-world judgment that a warm, already-engaged lead converts differently than a cold one, rather than scoring channel and pipeline stage as independent signals.

`data_gen.py` generates 1,000 realistic leads with a funnel-shaped interaction history using only the Python standard library, deliberately with no pandas in the data-generation layer, keeping the generator a dependency-free script. The Streamlit + Plotly dashboard reproduces the two views' CTE logic locally, parameterized by sidebar industry and source filters — SQLite views can't natively accept runtime parameters, so the same window-function logic is re-expressed inline whenever a filter is active, keeping the funnel chart, the daily-conversions line chart, and the lead table consistent under any filter combination rather than only matching the unfiltered view.

## Measurable Business Impact

Keeping the funnel and scoring logic entirely in versioned SQL views, rather than scattered across application code, means the actual business rule — what counts as a "warm" lead, exactly how conversion is computed — is auditable and independently testable without touching the Streamlit layer at all; a BDM or analyst can validate the SQL directly. Real-time KPI tracking (total pipeline leads, overall conversion rate, single-day conversion record) is paired with full lead-level traceability — a searchable table with converted leads highlighted and scores rendered as a heatmap — so no individual lead in the pipeline is ever a black box, which is the exact problem the project set out to solve for a BDM working the pipeline day to day.
