---
title: "KKBox Customer Churn Prediction & Retention ROI Simulator"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "XGBoost", "Streamlit", "Parquet"]
summary: "An XGBoost churn model trained on 970,960 KKBox subscribers hits a 0.9573 test ROC-AUC and points to a targeted retention campaign projected to save $1.8M in ARR — a 178.6x return on a $10,000 budget."
githubUrl: "https://github.com/Saketkachchhi/customer-churn-prediction"
coverImage: "https://images.unsplash.com/photo-1661983228625-f4619e57f66b?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Predicting churn is only half the job. Proving a retention campaign is worth funding is the other half.

- A subscriber base of nearly a million users generates more activity data than standard business hardware can chew through without a scalable pipeline.
- A default classification model throws off thousands of unnecessary false positives against a highly imbalanced subscriber base.
- Without a dollar ROI model, a churn score alone can't justify a specific campaign budget.

## What I Built

- **Engineered** a scalable data pipeline in **DuckDB** to process a 28GB, 29-million-row user activity dataset that would otherwise blow past a standard laptop's memory.
- **Cleaned and standardized** the underlying dataset, resolving invalid engagement records and incomplete user histories so the model could be trusted.
- **Engineered** six custom predictive features capturing subscriber engagement intensity, cancellation propensity, and revenue sensitivity to strengthen the signal beyond raw usage data.
- **Developed** a gradient-boosted classification model in **XGBoost** to predict churn risk, tuning the decision threshold specifically for business-relevant precision instead of a default statistical cutoff.
- **Built** a companion financial model that translates churn probability into a projected ROI for a proposed retention campaign, sized to a specific marketing budget.
- **Delivered** an interactive executive dashboard in **Streamlit** surfacing model performance, feature drivers, and campaign economics for non-technical stakeholders.

## The Impact

- **Hit a 0.9573 ROC-AUC**, correctly ranking at-risk subscribers ahead of low-risk ones 95.7% of the time.
- **Lifted targeting precision from 42% to 72.2%** by tuning the model's decision threshold to business goals instead of a default statistical setting.
- **Surfaced a $4.9M at-risk revenue cohort** hiding in the top 5% highest-risk subscriber segment.
- **Projected a 178.6x return** — roughly $1.8M in retained annual recurring revenue against a $10,000 campaign budget.
- **Identified auto-renewal status as the single biggest churn signal**, giving retention teams a clear, actionable outreach trigger.
