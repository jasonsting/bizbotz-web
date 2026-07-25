# BizBotz.ai Lab — Portfolio Build Plan

> Purpose: live, working Gen AI portfolio for job-interview presentation.
> Demo everything real: Azure AI Foundry (RAG/vectorized), Copilot Studio, evaluation.
> Started 2026-07-24 (laptop session). Owner: Jason Ing.

## Positioning (site-wide)

"Proof decides the platform." Working builds, not slide decks. Every project page shows:
architecture → live demo → evaluation scorecard → what breaks / limits.

**PUBLICATION SAFETY RULE (hard):** Site contains BizBotz IP only — POCs on public or
synthetic data. No Capital Group or City of Hope artifacts, screenshots, code, or data,
ever. Employer stories stay verbal in interviews. No PII anywhere.

## Architecture (decided 2026-07-24)

- **Host:** Azure Static Web Apps (Free tier) — the hosting IS interview evidence
  (show the resource group live in the Azure portal).
- **Domain:** `lab.bizbotz.ai` subdomain (single GoDaddy CNAME; main GoDaddy site untouched).
- **Frontend:** this repo — Next.js 16 / React 19 / Tailwind 4, static export where possible.
- **API:** Azure Functions (consumption) for the RAG endpoint. Demo passcode gate +
  rate limit so public traffic can't farm token spend.
- **AI:** Azure AI Foundry (chat + embedding models) + Azure AI Search (free tier,
  50MB / 3 indexes — enough for POC corpora).
- **Fallback:** every live demo gets a ≤60s screen recording embedded on its page.

## Projects (each = page + demo + eval + writeup)

1. **Distribution SOP Assistant** (`/projects/sop-assistant`) — RAG end-to-end.
   Public pharma GDP/distribution guidance docs → chunk → embed → Azure AI Search
   vector index → grounded chat with citations → golden-set eval (groundedness,
   hallucination checks) rendered as a scorecard. PRIMARY interview demo (Amgen).
2. **One Use Case, Three Platforms** (`/projects/three-platforms`) — the same
   assistant as (a) OpenAI Custom GPT, (b) Copilot Studio agent (web-channel embed
   on the page — needs dev tenant, HITL), (c) Foundry build from project 1.
   This page IS the proof-decides-the-platform pitch.
3. **Data Standardization Pipeline** (`/projects/data-standardization`) —
   synthetic messy distribution data → gen-AI-written Python/SQL cleanse with
   validation rules → exception report. Covers "write or adapt code" + data quality.
4. **Agent Evaluation, Shown** (`/projects/evaluation`) — the eval harness pattern
   itself: golden sets, groundedness scoring, drift checks. (Method page; strongest
   differentiator vs other candidates.)

## Phases

- **P1 (now, laptop, no accounts):** scaffold site shell + all project pages with
  architecture writeups; local RAG prototype (local embeddings/store) to prove the
  pipeline before Azure provisioning.
- **P2 (HITL — Jason logins needed):** Azure sub login (note: az login was blocked
  on a prior machine — verify), provision rg-bizbotz-lab: SWA + Functions +
  AI Search free + Foundry project; wire keys as SWA/Functions app settings
  (never in repo); deploy; GoDaddy CNAME lab → SWA.
- **P3 (HITL):** M365 dev tenant / Copilot Studio license → build demo agent →
  publish web channel → embed. OpenAI account → Custom GPT (shareable link).
- **P4:** record fallback videos; interview dry-run with ownability debrief per
  project (Jason walks every build unaided or it comes off the story list).

## Ownability debriefs (gate before any interview use)

For each project Jason can explain: what it does, why each component was chosen,
what the eval measures, where it breaks, what production-hardening would add.

## Cost guard

Target < $15/mo: SWA Free, Functions consumption, AI Search Free, Foundry
pay-per-token (demo passcode + rate limit). No always-on compute.
