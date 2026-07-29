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

- Reading an Explanation of Benefits requires the same coding expertise a provider's own billing staff uses, expertise no patient has.
- An unexpected claim denial leaves a patient with no way to judge whether the charge is legitimate or worth disputing.
- Billions of dollars in rightful reimbursements go unclaimed every year because the dispute process is too opaque to navigate alone.

## Architectural Solution

- **Architected** a two-tier cloud application (a modern web experience paired with a scalable backend service) to deliver an end-to-end, automated bill-review workflow.
- **Engineered** an AI-powered **Document Intelligence** module using **Claude Vision** to extract billing codes, charges, and provider details directly from a photographed or scanned bill, eliminating manual data entry.
- **Built** a **Rate Benchmarking Engine** using **Pandas** that cross-references every extracted charge against a database of **18,000+ CMS Medicare reference rates**, flagging overcharges, duplicate billing, and coding errors in real time.
- **Developed** a **Legal Compliance Matching** module that pairs each flagged error with the specific federal or state consumer-protection statute that applies, grounding every recommendation in verifiable legal precedent.
- **Automated** the generation of formal dispute correspondence and a step-by-step action roadmap, using generative AI to translate complex billing errors into clear, patient-ready documentation.
- **Implemented** an intelligent caching layer to instantly serve previously analyzed cases, eliminating redundant processing and reducing operating cost.
- **Delivered** the full solution in a 36-hour innovation sprint at HackPrinceton, holding primary ownership of the data sourcing, pricing-benchmark methodology, and overcharge-detection logic within a three-person team.

## Measurable Business Impact

- **Reduced end-to-end bill review time to under 30 seconds**, compressing a process that traditionally takes hours of manual research into a near-instant turnaround.
- **Delivered audit-grade pricing accuracy** by benchmarking against verified government rate data rather than AI estimation, ensuring cost-detection results stay consistent and defensible.
- **Built in a verifiable compliance safeguard**: every cited legal protection is cross-checked against source documentation before it reaches the end user, eliminating the risk of inaccurate guidance.
