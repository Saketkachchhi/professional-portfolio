---
title: "CareGap: AI-Powered Medical Bill Dispute Navigator"
track: "Healthcare"
techStack: ["FastAPI", "Next.js", "Claude Vision", "Pandas", "Pydantic"]
summary: "A full-stack AI application that extracts, benchmarks, and disputes medical bill overcharges against 18,000+ CMS Medicare rates, generating a complete evidence-backed dispute package in under 30 seconds."
githubUrl: "https://github.com/Saketkachchhi/CareGap"
coverImage: "https://images.unsplash.com/photo-1702306946700-4cae9f2dfe82?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Medical billing errors affect roughly 1 in 3 Americans annually, and most patients have no way to catch them.

- Reading an Explanation of Benefits requires the same CPT/HCPCS coding expertise the provider's own billing staff uses, expertise no patient has.
- An unexpected claim denial leaves a patient with no way to judge whether the charge is legitimate or worth disputing.
- Billions of dollars in rightful reimbursements go unclaimed every year because the dispute process is too opaque to navigate alone.

## Architectural Solution

- Two-tier app: **Next.js 16 / React 19 / TypeScript** frontend on Vercel, **FastAPI** backend on DigitalOcean, connected through a single `/api/run` endpoint.
- **Stage 1, OCR (`ocr.py`)**: sends bill images (JPEG, PNG, WebP, PDF) to **Claude Vision** (`claude-sonnet-4-6`), parses the response into a Pydantic `BillExtract` model, with a retry pass for malformed JSON.
- **Stage 2, CMS analysis (`cms.py`)**: loads **18,000+ CMS Physician Fee Schedule codes** into an in-memory pandas DataFrame at startup. Flags `overcharge` (2x+ multiplier), `duplicate`, `missing_code`, and `unknown_code`. Runs zero LLM calls, pure pandas.
- **Stage 3, legal matching (`legal.py`)**: one Claude call per flagged anomaly against a curated legal knowledge base (No Surprises Act, ACA §2719, HIPAA §164.524). Every citation is cross-checked verbatim against the KB text and dropped if it doesn't match exactly.
- **Stage 4, letter generation (`letter.py`)**: `claude-sonnet-4-6` drafts the dispute letter and action roadmap. `claude-haiku-4-5-20251001` generates a fast plain-language summary.
- **Caching (`pipeline.py`)**: SHA-256 hash of the uploaded file checked against a manifest. A cache hit skips every LLM call, powering three pre-cached demo bills.
- Built in **36 hours at HackPrinceton Spring 2026**. **Saket Kachchhi** led data and pricing analytics, sourcing the CMS pricing dataset and building the `cms.py` overcharge-detection engine, alongside **Aditya Patel** and **Jeel Patel**.

## Measurable Business Impact

- **Full pipeline runs in under 30 seconds** per bill: OCR, CMS benchmarking, legal matching, and letter generation combined.
- **Sub-millisecond CMS lookups** since Stage 2 is deterministic pandas, not an LLM call, so accuracy never depends on a model recalling Medicare rates from memory.
- **Zero hallucinated citations by design**: the verbatim-match honesty gate mechanically verifies every legal citation before a patient sees it.
