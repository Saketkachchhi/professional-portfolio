---
title: "Supply Chain Control Tower: Event-Driven Forecasting & LP Optimization"
track: "Supply Chain & Logistics"
techStack: ["Python", "Docker", "Kafka (Redpanda)", "Prophet", "Google OR-Tools", "DuckDB", "Streamlit"]
summary: "A six-stage event-driven pipeline that forecasts per-product demand with Prophet and re-solves a cost-minimizing linear program on every update — cutting total cost by 74.6% versus a reactive baseline in a validated stockout scenario."
githubUrl: "https://github.com/Saketkachchhi/supply-chain-control-tower"
coverImage: "https://images.unsplash.com/photo-1773126378915-793b5c48fb38?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Most inventory systems still run on static reorder points, and they fail in predictable ways.

- No mechanism to catch a demand ramp before it turns into a shortfall.
- No sense of whether a factory can actually produce more on a given day.
- No way to price the cost of failing to deliver, so service-level risk stays invisible until the penalty invoice shows up.

## What I Built

- **Architected** a six-stage, event-driven data pipeline that continuously ingests, forecasts, and optimizes inventory decisions in real time, replacing static, manually-updated planning cycles.
- **Simulated** a live retail data stream, generating realistic transaction events to model real-world demand patterns across multiple products and store locations.
- **Deployed** a distributed streaming backbone with **Kafka** (via Redpanda) as the central nervous system of the pipeline, so every stage operates independently and recovers automatically from failure.
- **Developed** an automated demand-forecasting model in **Prophet** that recalculates a rolling seven-day outlook per product as new sales data comes in, adapting the methodology to the available data volume to keep projections statistically sound.
- **Engineered** a prescriptive optimization engine in **Google OR-Tools** that solves a cost-minimization model to recommend the optimal daily production plan, explicitly balancing production cost, holding cost, and service-level risk.
- **Built** a persistent analytics store in **DuckDB** to keep an always-current view of the optimized production plan for every product.
- **Delivered** a live executive dashboard in **Streamlit** surfacing real-time cost exposure, service-level risk, and production recommendations for supply chain decision-makers.

## The Impact

- **Cut total operating cost by 74.6%** in a validated high-demand scenario by shifting from a reactive to a predictive production strategy.
- **Reduced unmet demand by 93.3%**, closing in on the mathematically optimal minimum given fixed production capacity.
- **Caught and fixed two critical data-integrity defects** during development, preventing silent forecasting errors and keeping the dashboard trustworthy.
- **Delivered enterprise-grade supply chain architecture on a single machine**, proving out a capital-efficient alternative to costly managed cloud infrastructure.
