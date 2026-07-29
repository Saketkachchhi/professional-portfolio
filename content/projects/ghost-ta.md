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

- Existing transcription and note-taking tools never identify what's actually exam-relevant.
- International students face an added language barrier when lectures are delivered in their second language.
- No tool converts a live lecture into a study guide while the lecture is still happening.

## Architectural Solution

- **Architected** a real-time, cloud-based content pipeline that transforms raw lecture audio into a structured study guide as the lecture is still being delivered.
- **Engineered** a parallelized transcription layer (**OpenAI Whisper**) that processes multiple audio segments simultaneously, cutting transcription time by roughly 75% compared to a sequential approach.
- **Designed** an autonomous AI reasoning agent (**Claude Sonnet 4.5**) to continuously analyze incoming transcripts, identifying high-value concepts, generating practice questions, and flagging assignments in real time without human intervention.
- **Built** a live data-streaming architecture to push generated insights to the user interface instantly, so the study guide updates continuously instead of waiting for a final batch output.
- **Developed** a multilingual delivery layer, enabling automatic source-language detection and on-demand translated output, expanding accessibility for a global student population.
- **Delivered** the solution in a 24-hour innovation sprint at a university hackathon, contributing primary ownership of product strategy and stakeholder presentation within a three-person team.

## Measurable Business Impact

- **Reduced end-to-end processing time from 14 minutes to under 4 minutes** for a standard 43-minute lecture, through a parallelized processing architecture.
- **Delivered initial insights within 15 seconds** of content upload, enabling a near-real-time user experience.
- **Expanded output flexibility** with three distinct export formats and calendar integration, embedding the tool directly into a student's existing academic workflow.
- **Introduced an active-recall assessment mode** with integrity safeguards, extending the product from passive content summarization into an interactive learning tool.
