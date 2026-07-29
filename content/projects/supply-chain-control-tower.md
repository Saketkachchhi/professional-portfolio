---
title: "Supply Chain Control Tower: Event-Driven Forecasting & LP Optimization"
track: "Supply Chain & Logistics"
techStack: ["Python", "Docker", "Kafka (Redpanda)", "Prophet", "Google OR-Tools", "DuckDB", "Streamlit"]
summary: "A six-stage event-driven pipeline that forecasts per-product demand with Prophet and re-solves a cost-minimizing linear program on every update, cutting a validated stockout scenario's total cost by 74.6% versus a reactive baseline."
githubUrl: "https://github.com/Saketkachchhi/supply-chain-control-tower"
coverImage: "https://images.unsplash.com/photo-1773126378915-793b5c48fb38?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Most inventory systems still run on static reorder points, and they fail in predictable ways.

- No mechanism to detect a demand ramp before it causes a shortfall.
- No concept of whether a factory can actually produce more on a given day.
- No way to price the cost of failing to deliver, leaving service-level risk invisible until the penalty invoice arrives.

## Architectural Solution

- **Architected** a six-stage, event-driven data pipeline that continuously ingests, forecasts, and optimizes inventory decisions in real time, replacing static, manually-updated planning cycles.
- **Simulated** a live retail data stream, generating realistic transaction events to model real-world demand patterns across multiple products and store locations.
- **Deployed** a distributed streaming infrastructure (**Kafka**, via Redpanda) as the central nervous system of the pipeline, ensuring every stage operates independently and recovers automatically from failure.
- **Developed** an automated demand-forecasting model (**Prophet**) that recalculates a rolling seven-day outlook per product as new sales data arrives, adapting the forecasting methodology to the available data volume to keep projections statistically sound.
- **Engineered** a prescriptive optimization engine (**Google OR-Tools**) that solves a cost-minimization model to recommend the optimal daily production plan, explicitly balancing production cost, holding cost, and service-level risk.
- **Built** a persistent analytics data store (**DuckDB**) to maintain an always-current view of the optimized production plan for every product.
- **Delivered** a live executive dashboard (**Streamlit**) surfacing real-time cost exposure, service-level risk, and production recommendations for supply chain decision-makers.

## Measurable Business Impact

- **Reduced total operating cost by 74.6%** in a validated high-demand scenario by shifting from a reactive to a predictive production strategy.
- **Cut unmet demand by 93.3%**, approaching the mathematically optimal minimum achievable given fixed production capacity.
- **Identified and resolved two critical data-integrity defects** during development, preventing silent forecasting errors and preserving dashboard reliability.
- **Delivered enterprise-grade supply chain architecture on a single machine**, demonstrating a capital-efficient alternative to costly managed cloud infrastructure.
