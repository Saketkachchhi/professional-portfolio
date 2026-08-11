---
title: "The Digital Scout: AI-Powered Football Player Valuation"
track: "Sports & EdTech"
techStack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Gradio"]
summary: "A machine learning scouting system that predicts a football player's market-value tier from on-pitch performance stats alone, hitting a 0.7988 test ROC-AUC with LightGBM across four competing model architectures."
githubUrl: "https://github.com/Saketkachchhi/the-digital-scout"
coverImage: "https://images.unsplash.com/photo-1714213450890-3f465d40ed46?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Football clubs spend hundreds of millions of euros on transfers every year, and traditional scouting doesn't scale.

- Scouting judgment is subjective — different scouts hold different standards for the same player.
- Human scouts can only watch so many games, which caps how many players ever get evaluated.
- The core question was untested: can on-pitch performance alone, with no agent influence and no market rumors, predict player value?

## What I Built

- **Consolidated** two disparate industry data sources — on-pitch performance statistics and market valuation benchmarks — into a single analytical dataset spanning five major professional leagues and four competitive seasons.
- **Applied** unsupervised segmentation (**K-Means clustering**) to independently discover natural player archetypes from performance data alone, confirming that data-driven positioning lines up with traditional scouting classifications while surfacing hidden sub-roles.
- **Designed** a predictive valuation model to sort players into high- and low-value tiers based purely on performance output, deliberately excluding market-driven bias to isolate true on-field impact.
- **Benchmarked** four competing machine learning architectures, including **XGBoost** and **LightGBM**, using rigorous cross-validation to find the highest-performing valuation model.
- **Deployed** the final model as an interactive web app in **Gradio**, enabling real-time, self-service player evaluation for non-technical stakeholders.

## The Impact

- **Hit a 0.7988 ROC-AUC** on unseen data, confirming that performance stats alone give a statistically reliable signal for market valuation.
- **Identified the top value drivers** — age, per-90 output, league, and playing archetype — giving a recruitment team a data-backed framework to prioritize scouting targets.
- **Sharpened recruitment precision**, cutting wasted scouting resources on overvalued players while lowering the risk of overlooking undervalued talent.
