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
- **J2250** and its intended target, **J1885**, aren't even in the same drug class (benzodiazepine vs. NSAID), so the cannibalization thesis was never clinically valid.
- **58% of J2250 patients** were also being treated with **J3010**, meaning the competitor wasn't just winning new patients. It was already treating the existing base.

## Architectural Solution

- Built a single, reproducible **Python notebook** (22 code cells, 48 markdown cells) using **pandas** and **matplotlib**.
- Verified data integrity with inline assertions: a row-count check (**28,368 rows**) and an out-of-window exclusion check (**17 records** dropped).
- Attributed brands at the claim-line level (`clm_line_hcpcs_cd`), not claim-ID level, to avoid double-counting multi-product encounters.
- Standardized HCP identity on the 10-digit NPI and zero-padded ZIP codes to preserve leading zeros.
- Built three custom analytical frameworks beyond the required charts:
  - **Cohort switcher transition matrices**: tracked patient-level brand switching from 2016 to 2018.
  - **HCP behavioral segmentation**: bucketed prescribers into Disease-Aware, Trialist, Rising Star, and High-Volume tiers by claim volume.
  - **Territory-level displacement matrix**: plotted year-over-year claim change across **22 territories** to isolate critical-decline markets.
- Completed as a BIA-810 course project at Stevens Institute of Technology. **Saket Kachchhi** served as Project Lead, with **Aneesh Vishnu** (Strategy Lead), **Nikhil Sonawane** (Execution Lead), **William Reccoppa** (Lead Analyst), and **Aditya Patel** (Market Research Lead).

## Measurable Business Impact

- **Writer retention crisis identified**: only **46.4%** of J2250 prescribers stayed active year over year, versus 94.5%+ for the leading competitor.
- **Sized recovery playbook**: re-engaging lapsed writers and converting Trialists to Rising Stars projected **+290 to +370 incremental claims per year**.
- **Zero-cost revenue lift**: converting 20% of Trialists alone was sized at **+170 claims** and roughly **$7K** in direct revenue uplift, at zero acquisition spend.
- **4 emergency territories flagged**: St. Louis, Phoenix, LA-San Diego, and New York each lost over half their volume in a single year.
- **Reframed the leadership narrative**: J3010 had already overtaken J1885 in Medicare-paid revenue share (**44.4% vs. 41.6%**), even while still trailing in claim count.
