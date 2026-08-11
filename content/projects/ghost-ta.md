---
title: "Ghost TA: Real-Time Agentic Lecture-to-Study-Guide Pipeline"
track: "Sports & EdTech"
techStack: ["Next.js", "TypeScript", "Claude Sonnet 4.5", "OpenAI Whisper", "Server-Sent Events"]
summary: "A live agentic system that transcribes lecture audio in parallel and drives a Claude Sonnet 4.5 tool-use loop to build a multilingual, timestamped study guide in real time — cutting the wait for a 43-minute lecture from 14 minutes to under 4."
githubUrl: "https://github.com/Saketkachchhi/ghost-ta"
coverImage: "https://images.unsplash.com/photo-1758270704587-43339a801396?q=80&w=800&auto=format&fit=crop"
---

## The Problem

Graduate students sit through roughly 250 hours of lectures a semester and retain almost none of it.

- Existing transcription and note-taking tools never tell you what's actually going to be on the exam.
- International students face an extra language barrier on top of that, when lectures are delivered in their second language.
- Nothing turns a live lecture into a study guide while the lecture is still happening.

## What I Built

- **Architected** a real-time, cloud-based pipeline that turns raw lecture audio into a structured study guide while the lecture is still being delivered.
- **Engineered** a parallelized transcription layer with **OpenAI Whisper** that processes multiple audio segments at once, cutting transcription time by roughly 75% versus a sequential approach.
- **Designed** an autonomous AI reasoning agent in **Claude Sonnet 4.5** that continuously reads incoming transcripts, spotting high-value concepts, generating practice questions, and flagging assignments in real time — no human in the loop.
- **Built** a live data-streaming architecture that pushes generated insights straight to the interface, so the study guide keeps updating instead of waiting on a final batch output.
- **Developed** a multilingual delivery layer with automatic source-language detection and on-demand translated output, opening the tool up to a global student population.
- **Delivered** the build in a 24-hour innovation sprint at a university hackathon, owning product strategy and the stakeholder presentation for a three-person team.

## The Impact

- **Cut end-to-end processing time from 14 minutes to under 4** for a standard 43-minute lecture, through a parallelized processing architecture.
- **Delivered first insights within 15 seconds** of content upload — close to a real-time experience.
- **Expanded output flexibility** with three export formats plus calendar integration, so the tool slots straight into a student's existing workflow.
- **Introduced an active-recall assessment mode** with integrity safeguards, taking the product from passive summarization to interactive learning.
