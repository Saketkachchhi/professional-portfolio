---
title: "The Digital Scout: AI-Powered Football Player Valuation"
track: "Sports & EdTech"
techStack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Gradio"]
summary: "A machine learning scouting system that predicts football player market-value tier from on-pitch performance stats alone, achieving a 0.7988 test ROC-AUC with LightGBM across four competing model architectures."
githubUrl: "https://github.com/Saketkachchhi/the-digital-scout"
coverImage: "https://images.unsplash.com/photo-1714213450890-3f465d40ed46?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Football clubs spend hundreds of millions of euros on player transfers every year, and traditional scouting is subjective, slow, and inconsistent — a scout can only watch so many games, and different scouts hold different standards. The research question this project set out to answer directly: can a professional player's market value tier be predicted using only their on-pitch performance statistics — goals, assists, minutes, position, league — with no agent fees or transfer rumors involved?

## Architectural Solution

A solo BIA 652 Multivariate Analysis project at Stevens Institute of Technology, merging FBref season-level performance stats with Transfermarkt market values and positions (joined on player name + season) across the Big 5 European leagues and four seasons (2022-23 through 2025-26).

The project runs two parallel analytical tasks. The first is **unsupervised**: K-Means clustering with k=9 (chosen to match the 9 traditional outfield archetypes, and validated against both an elbow plot and silhouette score) run on performance features — goals and assists per 90, non-penalty goal contributions per 90, yellow cards, minutes played, age, and position — to discover player archetypes without being told any position labels up front. The resulting clusters were projected to 2D via PCA and cross-tabbed against Transfermarkt's traditional sub-position labels, producing a heatmap with diagonal dominance — confirming the unsupervised grouping largely validates traditional scouting positions while surfacing sub-role nuance a fixed label alone misses.

The second task is **supervised binary classification**: the target `High_Value` is defined as above vs. below the median market value, a deliberate choice over regression, since market values are extremely right-skewed (a €500M player and a €50M player would otherwise both just be "expensive") and a median split produces a naturally balanced 50/50 class distribution with no oversampling needed. Feature engineering explicitly guards against leakage — `market_value_eur` and its log-transformed counterpart are dropped (they are the target), as are Transfermarkt's own position labels and `height_cm` (both correlate with value independent of on-pitch performance). `StandardScaler` is fit only on the training split and then applied to both train and test.

Four classifiers — Decision Tree (baseline), Random Forest, XGBoost, and LightGBM — are each tuned via `RandomizedSearchCV` with 5-fold `StratifiedKFold` cross-validation, with the K-Means cluster assignment merged back in as an additional "playing style" feature. The final deployment is a Gradio web app for real-time interactive player evaluation.

## Measurable Business Impact

LightGBM was the best of the four models on every metric evaluated on a held-out test set the models never saw during training or cross-validation: CV ROC-AUC 0.7922, test ROC-AUC 0.7988, test PR-AUC 0.8096 — well above the 0.50 random baseline, confirming that on-pitch stats alone carry real, usable predictive signal for market value tier.

Feature importance analysis surfaced age, goals + assists per 90, minutes played, league, and K-Means archetype as the strongest value drivers — a directly actionable signal for scouting prioritization, such as quantifying the "potential premium" clubs pay for young players with strong per-90 output. From a scouting-tool perspective, the precision-recall tradeoff was evaluated explicitly rather than defaulting to accuracy alone: high precision means fewer wasted scouting trips on players who aren't actually undervalued, while high recall means fewer missed transfer opportunities — the two failure modes that matter most to a club's recruitment budget.
