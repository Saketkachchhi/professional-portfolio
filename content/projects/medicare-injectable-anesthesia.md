---
title: "Medicare Claims Analytics: Competitive Displacement & Brand Strategy"
track: "Healthcare"
techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"]
summary: "Analyzed three years of Medicare claims data to prove a pharmaceutical brand's cannibalization strategy had failed, identifying a 46.4% writer-retention crisis and quantifying a sized four-priority recovery playbook."
githubUrl: "https://github.com/Saketkachchhi/medicare-injectable-anesthesia-competitive-displacement"
coverImage: "https://images.unsplash.com/photo-1611690827904-0ebe4fe34bd8?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

A pharmaceutical brand launched a variant product to absorb a competitor's declining market share. Three years of Medicare claims data proved the strategy had failed.

- **J2250** (the variant brand) fell from **10.0% to 5.4%** claims share while the actual winner, **J3010**, grew from **14.3% to 28.8%**.
- **J2250** and its intended target, **J1885**, aren't even in the same drug class, so the underlying growth strategy was never clinically valid.
- **58% of J2250's patients** were already being treated with **J3010**, showing the competitor wasn't just winning new business. It was displacing the existing base.

## Architectural Solution

- **Engineered** a reproducible analytics workflow in **Python** (pandas, matplotlib) to transform three years of raw Medicare claims into a decision-ready market intelligence model.
- **Validated** data integrity end-to-end through automated quality checks, ensuring the underlying dataset (**28,368 records**) was audit-ready before any strategic conclusion was drawn.
- **Designed** a claims-attribution methodology at the individual prescription level to prevent overstating brand performance, standardizing prescriber and geographic identifiers for accurate territory-level analysis.
- **Developed** three proprietary analytical frameworks to move beyond surface-level market share reporting:
  - **Patient Migration Analysis**: traced individual treatment histories to reveal true competitive switching behavior.
  - **Prescriber Segmentation Model**: tiered the physician base by engagement depth to separate an acquisition problem from a retention problem.
  - **Territory Performance Matrix**: benchmarked regional results to isolate the highest-priority markets for intervention.
- **Led** the analysis as Project Lead, directing a five-person team including a Strategy Lead, an Execution Lead, a Lead Analyst, and a Market Research Lead, as part of a graduate Healthcare Data & Analytics program at Stevens Institute of Technology.

## Measurable Business Impact

- **Identified a writer-retention crisis**: only **46.4%** of prescribers stayed active year over year, versus 94.5%+ for the leading competitor.
- **Quantified a recovery playbook** projecting **+290 to +370 incremental claims per year** by re-engaging lapsed prescribers and deepening engagement among existing ones.
- **Sized a zero-cost revenue lever**: converting a subset of low-engagement prescribers to moderate engagement alone was valued at **+170 claims** and roughly **$7K** in direct revenue uplift, with no new acquisition spend.
- **Flagged four emergency markets** (St. Louis, Phoenix, LA-San Diego, and New York) that each lost more than half their volume in a single year, prioritizing them for immediate commercial intervention.
- **Reframed the leadership narrative** by revealing the competitor had already overtaken the incumbent brand in Medicare-paid revenue share (**44.4% vs. 41.6%**), even while trailing in claim count.
