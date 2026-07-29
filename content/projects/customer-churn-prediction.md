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

- The raw KKBox activity log is **29 million rows (~28GB)**, too large to process on a 16GB laptop without failing.
- The default 0.5 classification threshold is wrong for a roughly 9:1 class imbalance, producing thousands of unnecessary false positives.
- Without a dollar ROI model, a churn score alone can't justify a specific campaign budget.

## Architectural Solution

- Solo project against the **KKBox WSDM 2018** Kaggle dataset (~970,000 users).
- **`build_master_db.py`**: two-pass **DuckDB** strategy. Pass 1 streams CSVs into a compressed Parquet file with no aggregation (~50MB peak RAM). Pass 2 runs `GROUP BY msno` over that Parquet file with column-pruned reads (under 4GB peak RAM).
- **`clean_data.py`**: fixes negative `total_minutes_played` values (**15,907 rows**, clipped to 0) and fills missing engagement data for **811,330 inactive users** with 0.
- **`train_xgboost.py`**: engineers 6 features (`cancel_ratio`, `songs_per_active_day`, `engagement_score`, and others), trains **XGBoost** on a 70/15/15 stratified split, and sweeps the precision-recall curve to find the F1-optimal threshold (**0.791**).
- **`roi_simulator.py`**: scores the held-out test set, targets the top 5% highest-risk users, and models a specific campaign budget.
- **`app.py`**: interactive **Streamlit** dashboard with a profit curve, SHAP feature importance, and score distribution.

## Measurable Business Impact

- **Test ROC-AUC of 0.9573**, correctly ranking a random churner above a random non-churner **95.7%** of the time.
- **Threshold tuning lifted precision from 42.0% to 72.2%**, cutting false positives from **21,608 to 3,463**.
- **Top 5% targeting hit 89.6% precision** on **$4.9M** of at-risk ARR.
- **Projected $1.8M in ARR saved** at a **178.6x ROI** on a $10,000 campaign budget.
- `is_auto_renew` emerged as the single strongest predictor, a direct trigger for retention outreach.
