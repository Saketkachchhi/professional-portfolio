---
title: "KKBox Customer Churn Prediction & Retention ROI Simulator"
track: "FinTech & Retail"
techStack: ["Python", "DuckDB", "XGBoost", "Streamlit", "Parquet"]
summary: "An XGBoost churn model trained on 970,960 KKBox subscribers achieves a 0.9573 test ROC-AUC and identifies a targeted retention campaign projected to save $1.8M in ARR at a 178.6x return on a $10,000 budget."
githubUrl: "https://github.com/Saketkachchhi/customer-churn-prediction"
coverImage: "https://images.unsplash.com/photo-1661983228625-f4619e57f66b?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Predicting which of a music-streaming service's subscribers are about to cancel is only half the problem — the other half is proving whether a retention campaign built on that prediction is actually worth running. This project works against the KKBox WSDM 2018 Kaggle dataset (~970,000 users, roughly 28GB of raw activity logs) to build both the churn model and a defensible dollar ROI case for a specific campaign budget.

## Architectural Solution

A solo project. The raw user activity log alone is 29 million rows (~28GB) — enough to cause out-of-memory failures if processed directly on a 16GB laptop. `build_master_db.py` solves this with a two-pass DuckDB strategy: Pass 1 streams every CSV file straight into a single compressed Parquet file via `COPY (SELECT ... FROM read_csv_auto(...)) TO ... FORMAT PARQUET`, with no aggregation and no hash table, keeping peak RAM around 50MB. Pass 2 runs a `GROUP BY msno` over that Parquet file with column-pruned reads, keeping peak RAM under 4GB. A `ROW_NUMBER() OVER (PARTITION BY msno ORDER BY transaction_date DESC)` window function pulls each user's most recent `is_auto_renew` flag during the transactions aggregation.

`clean_data.py` addresses three concrete data-quality issues found in the raw logs: negative `total_minutes_played` values (15,907 rows), clipped to 0 as recording errors; missing engagement data for 811,330 users who never appeared in the activity logs at all, filled with 0 since these users were genuinely inactive rather than missing at random; and gender strings encoded to a binary 1/0.

`train_xgboost.py` engineers six features beyond the raw aggregates — `cancel_ratio`, `songs_per_active_day`, `minutes_per_active_day`, `revenue_per_month`, `engagement_score`, and `tenure_x_cancel` — then trains XGBoost on a 70/15/15 stratified train/validation/test split. `scale_pos_weight` is set to the actual class-imbalance ratio rather than oversampling, which would leak duplicated labels across the train/test boundary, and training uses 75-round early stopping on validation AUC. Because the default 0.5 threshold is wrong for a roughly 9:1 minority class, the script sweeps the precision-recall curve to find the threshold that maximizes F1 on the test set (0.791) — alone cutting false positives from 21,608 to 3,463 at comparable recall.

`roi_simulator.py` reloads the saved model and scores the same held-out test split the model never saw during training, sorts users by predicted churn probability, and targets the top 5% (7,282 users) as a specific, budget-bounded campaign rather than scoring the full base indiscriminately. `app.py` is an interactive Streamlit dashboard — a profit curve across all targeting percentages, SHAP feature importance, and score distribution — with sidebar sliders for campaign budget, targeting percentage, and assumed retention rate.

## Measurable Business Impact

The model reached a test ROC-AUC of 0.9573 — it correctly ranks a random churner above a random non-churner 95.7% of the time. Tuning the decision threshold to 0.791 (maximizing F1 rather than defaulting to 0.5) lifted precision from 42.0% to 72.2%, cutting false positives by more than 6x (21,608 → 3,463) at effectively the same detection power.

Targeting the top 5% highest-risk users reached 89.6% precision on $4.9M of ARR identified as at-risk in that cohort. The ROI simulator projects that a $10,000 campaign at a 35% assumed retention success rate saves $1.8M in ARR — a 178.6x return — turning an abstract AUC score into a specific, board-defensible budget ask. `is_auto_renew` emerged as the single strongest predictor by a wide margin, a leading indicator directly actionable as a retention team's outreach trigger, since subscribers typically disable auto-renewal before formally cancelling.
