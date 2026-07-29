---
title: "CareGap: AI-Powered Medical Bill Dispute Navigator"
track: "Healthcare"
techStack: ["FastAPI", "Next.js", "Claude Vision", "Pandas", "Pydantic"]
summary: "A full-stack AI application that extracts, benchmarks, and disputes medical bill overcharges against 18,000+ CMS Medicare rates, generating a complete evidence-backed dispute package in under 30 seconds."
githubUrl: "https://github.com/Saketkachchhi/CareGap"
coverImage: "https://images.unsplash.com/photo-1702306946700-4cae9f2dfe82?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Medical billing errors affect an estimated 1 in 3 Americans annually. A patient facing a confusing Explanation of Benefits document or an unexpected claim denial has no practical way to know which line items are legitimate and which are worth disputing — that judgment normally requires the same CPT/HCPCS coding expertise the provider's own billing staff used to generate the bill in the first place. Most people give up, and billions of dollars in rightful reimbursements go unclaimed every year.

## Architectural Solution

CareGap is a two-tier application: a Next.js 16 / React 19 / TypeScript frontend on Vercel, and a FastAPI backend on DigitalOcean App Platform (Gunicorn + Uvicorn), orchestrating a four-stage pipeline through a single `/api/run` endpoint.

- **Stage 1 — OCR extraction (`ocr.py`)**: accepts JPEG, PNG, WebP, or PDF bills up to 10MB, sends them to Claude Vision (`claude-sonnet-4-6`) with a structured extraction prompt, and parses the response into a Pydantic `BillExtract` model (provider, patient, CPT/HCPCS codes, charges, units), with a retry pass to correct malformed JSON.
- **Stage 2 — CMS rate analysis (`cms.py`)**: loads the ~18,000-code CMS Physician Fee Schedule into an in-memory pandas DataFrame once at startup, so every subsequent bill lookup avoids per-request file I/O and stays sub-millisecond regardless of bill complexity. For each line item it looks up the facility or non-facility Medicare rate, computes `charged / (rate × units)`, and flags `overcharge` (≥2x multiplier), `duplicate` (same code billed twice), `missing_code`, and `unknown_code`. This stage runs zero LLM calls — it's pure, deterministic pandas, which is faster, cheaper, and more accurate than asking a model to recall Medicare rates from training data.
- **Stage 3 — Legal protection matching (`legal.py`)**: one Claude call per flagged anomaly, with a curated ~12,000-character legal knowledge base (No Surprises Act, ACA §2719, HIPAA §164.524, state external review rights, 501(r) charity care) injected verbatim into the prompt rather than retrieved via RAG — the KB comfortably fits a single context window, so embedding and retrieval would add latency and a new dependency for no accuracy gain. Every returned statute citation is cross-checked verbatim against the KB text; citations that don't match exactly are dropped before the response ever reaches a client, an explicit hallucination gate for a legal-adjacent AI output.
- **Stage 4 — Letter and roadmap generation (`letter.py`)**: `claude-sonnet-4-6` drafts a formal dispute letter (specific CPT codes, billed vs. Medicare amounts, statute citations, 30-day response demand) and a 4-6 step action roadmap tailored to the bill type; `claude-haiku-4-5-20251001` generates a fast, cheap plain-language 2-3 sentence summary for the patient.
- **Caching (`pipeline.py`)**: a SHA-256 hash of the uploaded file bytes is checked against a manifest before running any pipeline stage — a cache hit returns pre-computed JSON with zero LLM calls, which is what powers the three pre-cached demo bills for instant, API-key-free exploration.

Four additional endpoints (`/api/extract`, `/api/analyze`, `/api/legal`, `/api/generate`) expose each stage independently for the manual-entry flow and isolated testing, separate from the single-call `/api/run` the file-upload UI uses.

CareGap was built in **36 hours at HackPrinceton Spring 2026**. **Saket Kachchhi** led the data and pricing analytics work — sourcing, cleaning, and merging the CMS Physician Fee Schedule into the pricing dataset and building the full `cms.py` overcharge-detection engine — alongside teammates **Aditya Patel** and **Jeel Patel**.

## Measurable Business Impact

The full pipeline — OCR, CMS benchmarking, legal matching, and letter generation — completes in under 30 seconds per bill. Keeping Stage 2 as a deterministic in-memory pandas lookup rather than an LLM call means the system's core cost-detection accuracy doesn't depend on a model's recall of Medicare pricing data, and its latency scales with line-item count, not API round-trips — the LLM budget is reserved for the three tasks a model is actually suited for: reading an unstructured image, reasoning over legal text, and drafting natural-language output. The verbatim-citation honesty gate directly addresses the single highest-risk failure mode in an AI-generated dispute letter — a hallucinated statute — by mechanically verifying every citation against source text before a patient ever sees it.
