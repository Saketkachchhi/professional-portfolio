---
title: "KKBox Customer Churn Prediction & Retention ROI Simulator"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "XGBoost", "Streamlit", "Parquet"]
summary: "An XGBoost churn model trained on 970,960 KKBox subscribers achieves a 0.9573 test ROC-AUC and identifies a targeted retention campaign projected to save $1.8M in ARR at a 178.6x return on a $10,000 budget."
githubUrl: "https://github.com/Saketkachchhi/customer-churn-prediction"
coverImage: "https://images.unsplash.com/photo-1661983228625-f4619e57f66b?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Predicting churn is only half the job. Proving a retention campaign is worth funding is the other half.

- A subscriber base of nearly a million users generates activity data too large to analyze on standard business hardware without a scalable pipeline.
- A default classification model produces thousands of unnecessary false positives against a highly imbalanced subscriber base.
- Without a dollar ROI model, a churn score alone can't justify a specific campaign budget.

## Architectural Solution

- **Engineered** a scalable data pipeline (**DuckDB**) to process a 28GB, 29-million-row user activity dataset that would otherwise exceed standard laptop memory limitations.
- **Cleaned and standardized** the underlying dataset, resolving data quality issues, including invalid engagement records and incomplete user histories, to ensure model reliability.
- **Engineered** six custom predictive features capturing subscriber engagement intensity, cancellation propensity, and revenue sensitivity to strengthen the predictive signal beyond raw usage data.
- **Developed** a gradient-boosted classification model (**XGBoost**) to predict subscriber churn risk, calibrating the decision threshold specifically to optimize for business-relevant precision rather than a default statistical cutoff.
- **Built** a companion financial modeling tool to translate churn probability scores into a projected return on investment for a proposed retention campaign, sized to a specific marketing budget.
- **Delivered** an interactive executive dashboard (**Streamlit**) surfacing model performance, feature drivers, and campaign economics for non-technical business stakeholders.

## Measurable Business Impact

- **Achieved a 0.9573 ROC-AUC**, correctly prioritizing at-risk subscribers ahead of low-risk ones in 95.7% of cases.
- **Improved targeting precision from 42% to 72.2%** by calibrating the model's decision threshold to business objectives rather than a default statistical setting.
- **Identified a $4.9M at-risk revenue cohort** within the top 5% highest-risk subscriber segment.
- **Projected a 178.6x return on investment**, equivalent to an estimated $1.8M in retained annual recurring revenue against a $10,000 campaign budget.
- **Surfaced auto-renewal status as the leading churn indicator**, giving retention teams a clear, actionable outreach trigger.
