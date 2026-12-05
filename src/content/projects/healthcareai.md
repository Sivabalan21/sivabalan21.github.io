---
title: HealthcareAI
short: HealthcareAI
kind: "Applied AI · Full-stack product"
highlight: "Finalist among 40 teams at Columbia’s AI for Good Hackathon"
summary: An AI clinical platform with 12 AI features across 5 microservices, where one routing layer runs every model call on Groq, Gemini, Claude, MedGemma or local Ollama models.
context: Columbia AI for Good Hackathon, finalist among 40 teams
start: "2026-02"
end: "2026-02"
period: Feb 2026
stack: [React, Node.js, Express, Python, FastAPI, PostgreSQL, pgvector, Redis, Groq, Gemini, Claude, MedGemma, Ollama, RAG]
results:
  - Finalist among 40 teams at Columbia's AI for Good Hackathon
  - 12 AI features, from voice-to-SOAP notes and ICD-10 coding to medical image analysis
  - React app over 5 microservices with 140+ REST endpoints
  - 5 LLM providers behind one routing layer, with a fully offline mode on local models
order: 1
links:
  - { label: "GitHub", href: "https://github.com/Sivabalan21/HealthCare-AI" }
  - { label: "Demo", href: "https://drive.google.com/file/d/1OiIDwSPLL_ERhFLOwCrS6dDnd58co5BT/view?usp=sharing" }
---

## Problem

Clinics deal with a lot of manual documentation: notes from patient visits, values copied out of lab reports, diagnosis codes, and images that need a first read. AI can help with each of these, but patient data makes it hard to just send everything to a cloud API, and running large models on cloud GPUs gets expensive fast.

## What I built

A React app over **5 microservices** (auth, healthcare, approvals, notifications, AI) with **140+ REST endpoints**. It has **12 AI features** across the clinical workflow:

- **Documentation:** voice-to-note transcription, SOAP note generation, and ICD-10 code suggestions with confidence scores
- **Patient overview:** a pre-visit summary, patient risk scoring (0–100, with rule-based fallback), and no-show prediction
- **Documents and images:** lab report and radiology report extraction, and medical image analysis (X-ray, CT, MRI, ultrasound, mammography) that flags suspicious findings
- **Guidelines:** question answering over uploaded clinical guidelines with citations (RAG on PostgreSQL + pgvector)
- **Alerts:** urgent alerts read aloud, with patient identifiers redacted first

All AI output is assistive: doctors confirm SOAP notes and ICD codes, and suspicious imaging findings go to a radiologist through an approval workflow.

**One routing layer for every model call.** Features ask for a capability instead of calling a model API directly, and the layer routes it to **Groq, Gemini, Claude, MedGemma or local Ollama models**. One setting switches provider, and an offline mode runs everything on local models, so features keep working without paid cloud GPUs and patient data can stay on the machine.

**Security and reliability.** JWT authentication with role- and permission-based access control (RBAC), AES-256 encryption of patient health data, audit logs, a Redis-backed notification queue with retries, and approvals for high-risk actions.
