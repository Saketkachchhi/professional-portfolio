---
title: "Ghost TA: Real-Time Agentic Lecture-to-Study-Guide Pipeline"
track: "Sports & EdTech"
techStack: ["Next.js", "TypeScript", "Claude Sonnet 4.5", "OpenAI Whisper", "Server-Sent Events"]
summary: "A live agentic system that transcribes lecture audio in parallel and drives a Claude Sonnet 4.5 tool-use loop to generate a multilingual, timestamped study guide in real time, cutting end-to-end wait time for a 43-minute lecture from 14 minutes to under 4."
githubUrl: "https://github.com/Saketkachchhi/ghost-ta"
coverImage: "https://images.unsplash.com/photo-1758270704587-43339a801396?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

The average graduate student attends roughly 250 hours of lectures per semester and retains less than 30 minutes of testable content from each one. Existing tools transcribe (Otter) or summarize (Notion) but neither identifies what's actually exam-relevant, and neither addresses the language barrier many international graduate students face when a lecture is delivered in their second language — a frustration the team had all experienced firsthand as F-1 international students at Stevens Institute of Technology.

## Architectural Solution

Built in 24 hours at Spy-Hacks 2026 (Stevens Institute of Technology) by a three-person team — Aditya Patel (backend/agent), Jeel Patel (frontend/UX), and **Saket Kachchhi** (demo/pitch) — on Next.js 16 (App Router, Turbopack), React 19, and TypeScript.

The pipeline starts at `POST /api/upload`, which persists the uploaded audio and kicks off `runPipeline()` without awaiting it, so the client can immediately open a Server-Sent Events stream rather than blocking on the full pipeline. `ffmpeg` (a system binary, not a browser-side decoder) chunks the audio into 60-second segments. Four parallel Whisper workers each pull the next unclaimed chunk index and transcribe concurrently — roughly 4x faster than transcribing sequentially — while a single sequential agent loop walks the chunks strictly in order, polling every 100ms until each one's transcript is ready. This separation matters: transcription can safely finish out of order, but the running study guide cannot, since concept emphasis and deduplication depend on lecture order.

The agent itself (`lib/agent.ts`) calls Claude Sonnet 4.5 through OpenRouter — chosen specifically to reuse the OpenAI SDK the project already needed for Whisper and to keep the team on a single billing relationship — with five typed tools per chunk: `extract_concepts`, `update_concept`, `flag_assignment`, `flag_unclear`, and `set_topic_summary`, capped at four tool-call iterations per chunk to bound latency. Concepts are deduplicated by name and capped at ten, replacing only the lowest-emphasis concept when a new one clearly outranks it. Assignment detection is deliberately conservative, requiring a clear deliverable plus a due date before flagging anything, and the extracted source quote is preserved verbatim in the lecture's original language even when the rest of the output is translated, so a student can still locate it in the audio.

Session state lives in an in-memory `Map` plus a small event bus (`lib/state.ts`), scoped by `session_id` — a deliberate scope cut with no database, no user accounts, and no persistence across restarts, appropriate for a hackathon demo and explicitly called out as such in the README rather than treated as an oversight. Live updates reach the browser over Server-Sent Events rather than WebSockets, since the data flow is one-directional and SSE works cleanly through Vercel's edge runtime with no protocol negotiation; a polling fallback (`/api/status`) covers proxies that block SSE. Multilingual support runs through Whisper's language auto-detection on the input side and a system prompt that's dynamically rewritten per session with the target-language instruction on the output side.

## Measurable Business Impact

Pipelining transcription and agent processing — instead of running them sequentially — cut end-to-end wall time for a 43-minute lecture from roughly 14 minutes down to 3-4 minutes, with the first concept card appearing on screen within about 15 seconds of upload, since chunk one's transcript completes and reaches the agent well before later chunks finish. Three export formats (Markdown, Anki-compatible CSV flashcards, and a print-ready PDF) plus a per-assignment RFC 5545 `.ics` calendar file with a 24-hour reminder turn the agent's output directly into a student's existing study and calendar workflow rather than creating a new silo to check. A proctored "Quiz me" mode with tab-switch and window-focus anti-cheat detection converts the passive study guide into an active recall tool without the team having to build a separate assessment platform from scratch.
