---
title: "Intelligent Merchant Settlement & Liquidity Optimizer"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "SQL", "Streamlit", "Parquet"]
summary: "A DuckDB-native risk-scoring engine that segments a $147.95M, 5,000-merchant acquiring portfolio into tiered T+0/T+2/T+5 settlement windows in under 700ms, projecting $254K-$509K in new instant-payout fee revenue."
githubUrl: "https://github.com/Saketkachchhi/merchant-settlement-optimizer"
coverImage: "https://images.unsplash.com/photo-1742836531256-87aa58fd35a9?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

An acquiring bank's settlement-timing policy is a genuine tradeoff, not a solved problem: hold merchant funds longer to protect Net Interest Margin and chargeback reserves, or release funds faster to match fintech challengers like Square, Stripe, and Adyen that offer instant payouts over RTP and FedNow rails. Neither extreme works at portfolio scale. A blanket delay pushes low-risk merchants toward competitors; blanket instant settlement means the bank absorbs chargeback liability before the dispute window closes. In this project's statistically-grounded synthetic portfolio, high-risk gaming merchants — just 22.7% of the merchant base — generated $6.7M in chargeback exposure and $7.5M in fraudulent volume at a 14.8% average chargeback rate, against 1.1% for retail.

## Architectural Solution

A solo project. Two Parquet tables — 5,000 merchants and 1,000,000 transactions spanning a full 12-month window — are loaded into DuckDB by `init_db.py`, which runs a 10-check validation suite and prints a full category risk profile, completing bootstrap in roughly 2.6 seconds.

The risk computation is deliberately split across two layers by what each is actually good at. `fraud_analysis.sql`'s four-stage CTE pipeline computes three raw signals — chargeback rate, fraud rate, and a volume-volatility index — directly inside DuckDB's columnar engine with predicate pushdown, keeping a rolling 12-month aggregation over one million rows under 700ms. The volatility index specifically is computed in two CTE stages: first collapsing to one row per merchant per day, then taking the population standard deviation (`STDDEV_POP`) over those daily buckets, which avoids inflating the variance with within-day, row-level noise — the same reason a treasury desk measures daily P&L volatility on daily marks rather than individual ticks.

`src/app.py`'s `compute_scores()` takes those three SQL-computed signals and min-max normalizes each to a dimensionless [0, 1] range — chargeback and fraud rates are percentages while volatility is raw USD, so averaging them unnormalized would let the dollar-scale metric dominate the score. The three normalized signals combine into a single 0-100 composite score using runtime-normalized weights (default 60% chargeback, 30% fraud, 10% volatility, always renormalized to sum to 1 so the score stays valid even if an analyst sets every slider to the same value), which assigns each merchant to a settlement tier: T+0 Instant below a score of 20, T+2 Standard between 20 and 60, and T+5 with an enhanced reserve above 60. This recalculates across all 5,000 merchants in under 10ms using vectorized pandas, without a second database round trip. The Streamlit dashboard exposes the three risk weights as live sidebar sliders, so a risk strategy team can answer "what does loosening the settlement hold policy cost us in capital exposure" interactively rather than waiting on a batch re-run.

## Measurable Business Impact

Under the default weight configuration, 77.8% of merchants — 69.6% of portfolio volume, $101.76M — qualify for T+0 instant settlement, while only 2.5% of merchants (127 of them, $5.25M in volume) land in the T+5 enhanced-reserve tier. That same 2.5% absorbs 81.4% of all chargeback liability ($6.70M of $8.23M total), confirming the risk genuinely concentrates in a small merchant tail rather than spreading evenly across the portfolio. Monetizing the T+0 tranche at a conservative 0.25%-0.50% instant-payout premium projects $254K-$509K in incremental annual fee revenue that didn't exist under a flat settlement policy. The entire pipeline — the 1M-row 12-month aggregation, composite scoring, and live dashboard — runs on a single laptop at zero infrastructure cost, demonstrating the same segmentation logic a production deployment (S3/ADLS, MotherDuck or Redshift, Airflow, dbt) would run at portfolio scale.
