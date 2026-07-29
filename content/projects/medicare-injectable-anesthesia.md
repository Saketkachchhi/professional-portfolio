---
title: "Medicare Claims Analytics: Competitive Displacement & Brand Strategy"
track: "Healthcare"
techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"]
summary: "Analyzed three years of Medicare claims data to prove a pharmaceutical brand's cannibalization strategy had failed, identifying a 46.4% writer-retention crisis and quantifying a sized four-priority recovery playbook."
githubUrl: "https://github.com/Saketkachchhi/medicare-injectable-anesthesia-competitive-displacement"
coverImage: "https://images.unsplash.com/photo-1611690827904-0ebe4fe34bd8?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

A pharmaceutical manufacturer launched a variant brand, J2250 (midazolam), with the explicit commercial intent of absorbing share bleeding from its mature market leader, J1885 (ketorolac), to competitors. Three years of Medicare Common Claims Linked File (CCLF) data (2016-2018) were made available to test whether that strategy was working.

It wasn't. Between 2016 and 2018, J1885's claims share fell from 73.8% to 58.9%, but almost none of that vacated share went to J2250 — the brand fell from 10.0% to 5.4% in the same window. The real beneficiary was J3010 (fentanyl), which grew from 14.3% to 28.8% share and tripled its absolute claim volume (609 → 1,613, +165% two-year lift). The pharmacological reframe made the failure structural rather than executional: J2250 (a benzodiazepine sedative) and J1885 (an NSAID analgesic) are not in the same drug class and were never clinically substitutable — J2250's true competitive set is J2704 (propofol) and J3010, not J1885.

## Architectural Solution

The analysis is a single, fully reproducible Python notebook (22 code cells, 48 markdown cells) built on pandas and matplotlib, with deterministic outputs verified by inline assertions — a row-count check (28,368 total dataset rows) and an out-of-window exclusion check (17 records from 2015 dropped) run at the top of the pipeline before any chart is built.

The data pipeline makes several explicit, documented modeling decisions: brand attribution is done at the claim-line level (`clm_line_hcpcs_cd`) rather than claim-ID level, since aggregating to claim ID would double-count administrations of multiple basket products on the same encounter; ZIP codes are cast to zero-padded 5-digit strings to preserve leading zeros before the territory join; and HCP identity is the 10-digit NPI, the standard claims convention.

Beyond the required market-share and market-driver charts, three additional frameworks were built specifically to test the cannibalization claim directly:

- **Cohort switcher transition matrices** — tracking every patient seen on a basket brand in 2016 through to 2018, showing only ~6% of J1885's 2016 patients moved to J2250 by 2018, while ~34% moved to J3010. A second view found 58% of J2250's own patient base (570 of 982) had also been treated with J3010 — the competitor wasn't just winning new patients, it was co-treating the incumbent's.
- **HCP behavioral segmentation** — bucketing every prescriber into Disease-Aware (1 claim/year), Trialist (2-4), Rising Star (5-9), and High-Volume (10+) tiers. J2250 had zero High-Volume writers and 90% of its base at 1-4 claims/year; J3010 had 96 High-Volume writers (19.4%) and 262 Rising Stars (52.9%).
- **Territory-level competitive displacement matrix** — plotting J2250's YoY claim change against J3010's across 22 territories, isolating St. Louis (-72.7%), Phoenix (-70.0%), LA-San Diego (-57.9%), and New York (-57.5%) as critical-decline markets where J3010 grew in the exact same window.

This was a BIA-810 Healthcare Data & Analytics course project at Stevens Institute of Technology, with **Saket Kachchhi as Project Lead**, alongside **Aneesh Vishnu** (Strategy Lead), **Nikhil Sonawane** (Execution Lead), **William Reccoppa** (Lead Analyst, Market Drivers), and **Aditya Patel** (Market Research Lead).

## Measurable Business Impact

The analysis converted the diagnosis into a sized, sequenced four-priority commercial playbook rather than a general recommendation to "invest more":

- **Fix writer retention first** — J2250's 46.4% annual writer retention meant more than half its prescriber base churned every year, an acquisition-proof problem. Re-engaging the ~148 lapsed 2018 writers was sized at +120 to +200 incremental claims/year.
- **Convert Trialists into Rising Stars** — with 90% of writers at 1-4 claims/year, converting 20% of the 284 Trialists to 6 claims/year was sized at +170 incremental claims at zero acquisition cost, roughly $7K in direct Medicare revenue uplift at the 2018 average paid-per-line of $41.68.
- **Declare four emergency territories** — St. Louis, Phoenix, LA-San Diego, and New York each lost more than half their J2250 volume in a single year while J3010 gained 165+ claims in those same markets.
- **Defend the Anesthesiology base** — 228 unique writers, 2.5x the next largest specialty, making it the must-protect segment.

Combined, Priorities 1 and 2 alone were sized at +290 to +370 incremental J2250 claims per year, recoverable within a single fiscal year with zero net-new HCP acquisition spend. The analysis also surfaced a more urgent framing for leadership: by 2018, J3010 had already overtaken J1885 in Medicare-paid revenue share (44.4% vs. 41.6%) even while J1885 still nominally led in claim count — reframing the conversation from "losing share" to "losing the revenue race."
