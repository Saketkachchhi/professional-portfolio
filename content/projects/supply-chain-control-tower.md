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
- No way to price the cost of failing to deliver. In this project's cost model, a single day of unmet demand generates **$5,000** in SLA penalties on top of full production spend.

## Architectural Solution

- Solo project: 6 independent OS processes coupled only through Kafka topics or a shared DuckDB file. No shared in-memory state.
- **`pos_simulator.py`**: generates synthetic POS orders across 3 products and 6 store locations using **Faker**, publishing to Kafka at randomized 0.2 to 1.5 second intervals.
- **Redpanda** (`docker-compose.yml`): pinned to `platform: linux/arm64` to run natively on Apple Silicon instead of under QEMU emulation.
- **`demand_forecaster.py`**: triggers a forecast every 75 orders, bucketed by minute. Each product gets its own **Prophet** model, deliberately fit with `growth="flat"` since a linear trend on minutes of history blew up into five-figure forecasts during testing.
- **`inventory_optimizer.py`**: re-solves a linear program via **Google OR-Tools**' GLOP solver on every message. Defines production `P_t`, inventory `I_t`, and a stockout slack variable `S_t`, minimizing `10.00·P_t + 1.50·I_t + 100.00·S_t`.
- The stockout variable `S_t` is the key design decision: without it, a large demand spike returns `INFEASIBLE` with no plan at all.
- Results write to **DuckDB** (`supply_chain.db`) via delete-then-insert, not upsert, since each forecast's 7-day window shifts.
- **`dashboard.py`**: **Streamlit** "Control Tower" polling DuckDB every 3 seconds, opening a fresh read-only connection each time to guarantee it never displays stale data.

## Measurable Business Impact

- **Validated scenario**: a reactive system eats a 150-unit stockout at **$16,600** total cost. The LP plans ahead of the spike and cuts the stockout to **10 units** (a **93.3% reduction**) at **$4,210** total cost (a **74.6% reduction**).
- **2 real upstream library defects caught and patched**: a broken `kafka-python` JSON serializer and a missing exception type, both fixed with targeted 4-line patches.
- **Entire 6-stage architecture runs as 5 Python processes and 1 Docker container** on a single machine, with zero managed cluster or warehouse cost.
