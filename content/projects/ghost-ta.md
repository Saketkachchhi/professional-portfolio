---
title: "Ghost TA: Real-Time Agentic Lecture-to-Study-Guide Pipeline"
track: "Sports & EdTech"
techStack: ["Next.js", "TypeScript", "Claude Sonnet 4.5", "OpenAI Whisper", "Server-Sent Events"]
summary: "A live agentic system that transcribes lecture audio in parallel and drives a Claude Sonnet 4.5 tool-use loop to generate a multilingual, timestamped study guide in real time, cutting end-to-end wait time for a 43-minute lecture from 14 minutes to under 4."
githubUrl: "https://github.com/Saketkachchhi/ghost-ta"
coverImage: "https://images.unsplash.com/photo-1758270704587-43339a801396?q=80&w=800&auto=format&fit=crop"
---

## The Core Problem

Graduate students attend roughly 250 hours of lectures per semester and retain almost none of it.

- Existing tools like Otter and Notion transcribe or summarize but never flag what's actually exam-relevant.
- International students face an added language barrier when lectures are delivered in their second language.
- No tool converts a live lecture into a study guide while the lecture is still happening.

## Architectural Solution

- Built in **24 hours at Spy-Hacks 2026** (Stevens Institute of Technology) by a 3-person team: Aditya Patel (backend/agent), Jeel Patel (frontend/UX), and **Saket Kachchhi** (demo/pitch).
- Stack: **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**.
- `POST /api/upload` persists the audio and kicks off `runPipeline()` without awaiting it, so the client opens a **Server-Sent Events** stream immediately.
- `ffmpeg` chunks the audio into 60-second segments.
- **4 parallel Whisper workers** transcribe chunks concurrently, roughly **4x faster** than sequential transcription.
- A single sequential agent loop in `lib/agent.ts` walks chunks strictly in order, polling every 100ms, since concept deduplication depends on lecture order.
- The agent calls **Claude Sonnet 4.5** via OpenRouter with 5 typed tools per chunk: `extract_concepts`, `update_concept`, `flag_assignment`, `flag_unclear`, `set_topic_summary`.
- Session state lives in an in-memory `Map` plus an event bus (`lib/state.ts`), scoped by `session_id`. No database, no accounts, by design for a hackathon demo.
- Updates stream to the browser over **Server-Sent Events**, with a polling fallback (`/api/status`) for proxies that block SSE.

## Measurable Business Impact

- **End-to-end time cut from roughly 14 minutes to 3 to 4 minutes** for a 43-minute lecture, by pipelining transcription and agent processing.
- **First concept visible within about 15 seconds** of upload.
- **3 export formats** (Markdown, Anki CSV, print-ready PDF) plus a per-assignment `.ics` calendar file with a 24-hour reminder.
- **Proctored "Quiz me" mode** with tab-switch and window-focus anti-cheat detection.
