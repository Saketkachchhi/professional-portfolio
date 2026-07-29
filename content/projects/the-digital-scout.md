---
title: "The Digital Scout: AI-Powered Football Player Valuation"
track: "Sports & EdTech"
techStack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Gradio"]
summary: "A machine learning scouting system that predicts football player market-value tier from on-pitch performance stats alone, achieving a 0.7988 test ROC-AUC with LightGBM across four competing model architectures."
githubUrl: "https://github.com/Saketkachchhi/the-digital-scout"
coverImage: "https://images.unsplash.com/photo-1714213450890-3f465d40ed46?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Football clubs spend hundreds of millions of euros on transfers every year, and traditional scouting doesn't scale.

- Scouting judgments are subjective. Different scouts hold different standards for the same player.
- Human scouts can only watch a limited number of games, capping how many players get evaluated.
- The core question was untested: can on-pitch stats alone, with no agent fees and no rumors, predict market value?

## Architectural Solution

- Solo project for **BIA 652 Multivariate Analysis** at Stevens Institute of Technology.
- Merged **FBref** season-level performance stats with **Transfermarkt** market values across the Big 5 European leagues, four seasons (2022-23 through 2025-26).
- **Unsupervised task**: **K-Means clustering** (k=9) on performance features to discover player archetypes with no position labels, validated with an elbow plot and silhouette score, then projected to 2D via **PCA**.
- **Supervised task**: binary classification on `High_Value` (above vs. below median market value), chosen over regression because market values are extremely right-skewed.
- Leakage prevention: dropped `market_value_eur`, its log-transformed twin, Transfermarkt's own position labels, and `height_cm`.
- Trained and tuned four classifiers via `RandomizedSearchCV` with 5-fold `StratifiedKFold`: Decision Tree, Random Forest, **XGBoost**, and **LightGBM**.
- Deployed as a **Gradio** app for real-time interactive player evaluation.

## Measurable Business Impact

- **LightGBM won on every metric**: **0.7922** CV ROC-AUC, **0.7988** test ROC-AUC, **0.8096** test PR-AUC, all well above the 0.50 random baseline.
- **Top value drivers identified**: age, goals plus assists per 90, minutes played, league, and K-Means archetype, directly usable for scouting prioritization.
- **Precision-recall tradeoff evaluated explicitly**: high precision cuts wasted scouting trips, high recall cuts missed transfer opportunities.
