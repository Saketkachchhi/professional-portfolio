---
title: "Intelligent Merchant Settlement & Liquidity Optimizer"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "SQL", "Streamlit", "Parquet"]
summary: "A DuckDB-native risk-scoring engine that segments a $147.95M, 5,000-merchant acquiring portfolio into tiered T+0/T+2/T+5 settlement windows in under 700ms, projecting $254K-$509K in new instant-payout fee revenue."
githubUrl: "https://github.com/Saketkachchhi/merchant-settlement-optimizer"
coverImage: "https://images.unsplash.com/photo-1742836531256-87aa58fd35a9?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

An acquiring bank's settlement-timing policy is a real tradeoff with no easy default.

- Holding funds longer protects margin and chargeback reserves, but pushes low-risk merchants toward instant-payout fintech competitors.
- Releasing funds instantly to everyone exposes the bank to chargeback liability before disputes close.
- In this portfolio, high-risk gaming merchants, just **22.7%** of the base, generated **$6.7M** in chargeback exposure at a **14.8%** chargeback rate, versus **1.1%** for retail.

## Architectural Solution

- Solo project. **`init_db.py`** loads 2 Parquet tables (**5,000 merchants**, **1,000,000 transactions**) into **DuckDB**, runs a 10-check validation suite, and completes bootstrap in roughly **2.6 seconds**.
- **`fraud_analysis.sql`**: a 4-stage CTE pipeline computes chargeback rate, fraud rate, and a volume-volatility index directly in DuckDB's columnar engine, keeping a 12-month, 1M-row aggregation under **700ms**.
- Volatility is computed in two CTE stages, daily buckets first, then `STDDEV_POP` across buckets, to avoid inflating variance with within-day noise.
- **`src/app.py`**'s `compute_scores()` min-max normalizes the three signals and combines them into a **0-100 composite risk score** using runtime-normalized weights (default 60% chargeback, 30% fraud, 10% volatility).
- Assigns each merchant to a settlement tier: **T+0** (score under 20), **T+2** (20 to 60), **T+5** (over 60).
- **Streamlit** dashboard exposes the risk weights as live sidebar sliders for real-time scenario testing.

## Measurable Business Impact

- **77.8% of merchants** (**$101.76M**, 69.6% of volume) qualify for **T+0 instant settlement** under default weights.
- **Just 2.5% of merchants** absorb **81.4%** of all chargeback liability, confirming risk is concentrated, not evenly spread.
- **Projected $254K to $509K** in new annual fee revenue from monetizing the T+0 tranche at a 0.25% to 0.50% premium.
- Entire pipeline runs on a single laptop at **zero infrastructure cost**.
