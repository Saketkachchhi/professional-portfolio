---
title: "AIESEC B2B Lead Generation & Conversion Funnel Tracker"
track: "FinTech & Retail"
techStack: ["SQL", "SQLite", "Python", "Streamlit", "Plotly"]
summary: "A pure-SQL lead-scoring and funnel-analytics platform modeling a real Business Development Manager workflow — computing stage-to-stage conversion and a channel-aware lead score entirely in SQL views, with zero business logic living in the application layer."
githubUrl: "https://github.com/Saketkachchhi/lead-generation-conversion-tracker"
coverImage: "https://images.unsplash.com/photo-1758873268998-2f77c2d38862?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Tracking a B2B lead from first contact to signed partnership outgrows a spreadsheet fast.

- No way to tell which leads deserve attention today versus tomorrow once volume climbs.
- Spreadsheets can't reliably compute stage-to-stage conversion or a channel-aware lead score at scale.
- Built to model a real corporate-partnership pipeline for AIESEC, a global talent and volunteer placement organization, drawn directly from my own experience as a Business Development Manager.

## What I Built

- **Designed** a normalized relational data model covering the full lead lifecycle, from first contact to signed partnership, capturing every stage transition as a permanent, auditable record.
- **Engineered** a SQL-native analytics layer, putting all conversion-rate and lead-scoring logic directly into the database instead of the application code, so the business rules stay consistent and easy to test on their own.
- **Developed** a dynamic lead-scoring methodology that weights leads by acquisition channel and pipeline progression, pushing high-intent prospects like referrals and event contacts to the top over cold outreach.
- **Built** an interactive analytics dashboard in **Streamlit** and **Plotly** visualizing funnel drop-off, conversion velocity, and individual lead status for day-to-day pipeline management.

## The Impact

- **Centralized all business logic into one auditable analytics layer**, keeping lead-scoring and conversion metrics consistent and independently verifiable.
- **Delivered real-time pipeline visibility** — total lead volume, overall conversion rate, and daily conversion performance, all at a glance.
- **Made every lead fully traceable**, so nothing gets lost or overlooked as it moves through the pipeline.
