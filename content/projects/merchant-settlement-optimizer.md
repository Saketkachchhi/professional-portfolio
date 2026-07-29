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
- A one-size-fits-all policy leaves risk concentrated in a small segment of high-risk merchants hidden inside a much larger, low-risk portfolio.

## Architectural Solution

- **Engineered** a high-performance analytics database (**DuckDB**) to process a five-thousand-merchant, one-million-transaction portfolio, enabling rapid risk analysis without enterprise data-warehouse infrastructure.
- **Designed** a multi-factor risk-scoring methodology, analyzing chargeback history, fraud incidence, and transaction volume stability to produce a single, standardized risk score per merchant.
- **Developed** a dynamic settlement-tiering framework that automatically classifies merchants into differentiated payout timelines based on calculated risk, replacing the one-size-fits-all policy.
- **Built** a real-time scenario-planning dashboard (**Streamlit**) allowing a risk strategy team to adjust underlying risk weightings and instantly visualize the capital and revenue impact of policy changes.
- **Benchmarked** the solution's scalability, demonstrating that portfolio-wide risk analysis could run in under one second, validating a path to enterprise-scale deployment.

## Measurable Business Impact

- **Qualified 77.8% of the merchant portfolio ($101.76M in volume) for instant settlement**, unlocking a competitive, fee-generating product offering.
- **Concentrated 81.4% of total chargeback risk within just 2.5% of merchants**, confirming the model's ability to precisely isolate exposure rather than applying blanket restrictions.
- **Projected $254,000 to $509,000 in new annual revenue** by monetizing a premium instant-settlement offering for qualified merchants.
- **Delivered enterprise-scale analytics on commodity hardware**, demonstrating a capital-efficient path to production deployment.
