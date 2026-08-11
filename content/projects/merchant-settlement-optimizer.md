---
title: "Intelligent Merchant Settlement & Liquidity Optimizer"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "SQL", "Streamlit", "Parquet"]
summary: "A DuckDB-native risk-scoring engine that sorts a $147.95M, 5,000-merchant acquiring portfolio into tiered T+0/T+2/T+5 settlement windows in under 700ms, projecting $254K-$509K in new instant-payout fee revenue."
githubUrl: "https://github.com/Saketkachchhi/merchant-settlement-optimizer"
coverImage: "https://images.unsplash.com/photo-1742836531256-87aa58fd35a9?q=80&w=800&auto=format&fit=crop"
---

## The Problem

An acquiring bank's settlement-timing policy is a real tradeoff with no easy default.

- Hold funds longer and you protect margin and chargeback reserves, but push low-risk merchants straight into the arms of instant-payout fintech competitors.
- Release funds instantly to everyone and the bank is exposed to chargeback liability before disputes even close.
- A one-size-fits-all policy leaves real risk concentrated in a small pocket of high-risk merchants, hidden inside a much larger, low-risk portfolio.

## What I Built

- **Engineered** a high-performance analytics database in **DuckDB** to process a five-thousand-merchant, one-million-transaction portfolio, enabling fast risk analysis without enterprise data-warehouse infrastructure.
- **Designed** a multi-factor risk-scoring methodology analyzing chargeback history, fraud incidence, and transaction volume stability to produce one standardized risk score per merchant.
- **Developed** a dynamic settlement-tiering framework that automatically sorts merchants into differentiated payout timelines based on that risk score, retiring the one-size-fits-all policy.
- **Built** a real-time scenario-planning dashboard in **Streamlit**, letting a risk strategy team adjust the underlying risk weightings and instantly see the capital and revenue impact of any policy change.
- **Benchmarked** the solution's scalability, proving portfolio-wide risk analysis could run in under one second — a real path to enterprise-scale deployment.

## The Impact

- **Qualified 77.8% of the merchant portfolio ($101.76M in volume) for instant settlement**, unlocking a competitive, fee-generating product offering.
- **Concentrated 81.4% of total chargeback risk within just 2.5% of merchants**, confirming the model can precisely isolate exposure instead of applying blanket restrictions.
- **Projected $254,000 to $509,000 in new annual revenue** by monetizing a premium instant-settlement offering for qualified merchants.
- **Delivered enterprise-scale analytics on commodity hardware**, proving out a capital-efficient path to production.
