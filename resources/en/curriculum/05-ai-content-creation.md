# Module 05: AI Content Creation

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **6 of 8** — Phase 2: Applied Modular Track C *(independent of M4 & M6)* |
| **Estimated Duration** | **14.0 hours** (5 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Module 01** (SDKs, Zod, Multimodal), **Module 02** (`AGENTS.md`, Playwright MCP), CSS/Tailwind, React components, Figma Dev Mode / MCP access |
| **Canonical Stack** | Figma Remote MCP (`https://mcp.figma.com/mcp`), Code Connect v2 (`*.figma.ts`), `DESIGN.md`, OpenAI `gpt-image-2.6` (`partial_images`), Google `gemini-3-pro-image` / `veo-3.1` / `gemini-omni-1.2-flash` / `gemini-3.8-flash-tts`, Recraft SVG, C2PA v2.5 + SynthID (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 05 adapts generative media for **frontend and full-stack web engineers**: bidirectional Design-to-Code pipelines via Figma MCP, server-isolated programmatic raster/SVG/video/audio APIs, automated anti-slop visual QA, dual-layer cryptographic & watermark provenance (C2PA + SynthID), and late-2026 copyright & EU AI Act compliance.

* **In Scope:** Figma Remote vs. Desktop MCP, Code Connect v2, `DESIGN.md` token binding, Playwright + Evaluator visual QA rubrics, OpenAI/Google/Recraft/ElevenLabs media pipelines, resolution-tiered video cost governance, C2PA v2.5 + SynthID preservation across edge CDNs, USCO Part 2 copyright boundaries, and EU AI Act Art. 50 media disclosures.
* **Deferred Elsewhere:** Text documentation & prose linting (**Module 04**); statistical charts & BI dashboards (**Module 06**); full-stack multi-user workspace integration consuming M5's `DESIGN.md` tokens and C2PA disclosure UI (**Module 07**); production CI/CD security & compliance gates (**Module 08**).

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics *(+ Optional Advanced)* |
| :--- | :---: | :--- |
| **5.1 Figma MCP, Code Connect & `DESIGN.md`** | 3.0 | Remote MCP (`https://mcp.figma.com/mcp`, Streamable HTTP, 36 tools: 20 read / 16 write + `create_design_system_rules`) vs. Desktop MCP (`127.0.0.1:3845/mcp`, 10 read / 2 write, selection-based); seat quotas (Starter 20/mo, View/Collab 6/mo, Dev/Full 200–600/day); `get_variable_defs` → Tailwind v4 CSS variables; Code Connect v2 (`*.figma.ts`); `DESIGN.md` guardrails. *(Optional: `search_design_system` federation.)* |
| **5.2 Bidirectional Design Engineering & Visual QA** | 2.5 | `get_screenshot` visual diffing against Playwright viewports; **Generator/Evaluator separation** countering leniency bias; Anthropic's **4-criterion visual rubric** weighting **Design Quality** and **Originality** above **Craft** and **Functionality** to eliminate "AI slop" (e.g., generic purple-gradient cards). *(Optional: safe `use_figma` canvas writes on `create_branch` with 20 KB cap; `send_code_to_figma` Code Layers; `get_motion_context`.)* |
| **5.3 Programmatic Image & Vector APIs** | 3.0 | OpenAI `gpt-image-2.6-sunburst` (detail) & `gpt-image-2.6-flare` (~6s fast) with `partial_images` (0–3 SSE frames via Responses API) and PNG markup overlays on `/v1/images/edits` (mutually exclusive with alpha masks); Google `gemini-3-pro-image` (Nano Banana Pro 4K, 14 refs, multilingual typography) vs. `gemini-nano-banana-2.1` draft tier; Recraft (`recraftv3`/`recraftv4_pro`) native DOM-editable XML `<svg>` (`vector_illustration`). *(Optional: self-hosted FLUX.1 Schnell, Recraft `POST /styles`.)* |
| **5.4 Video, Audio & Template Pipelines** | 2.5 | **Draft-low, render-once** cost control (`gemini-omni-1.2-flash` scales from \$0.0232/s at 360p → \$0.0695/s at 720p [3×] → \$0.2085/s at 4K [9×]); Google `veo-3.1` (~95.7s P50, synchronized audio) vs. `gemini-omni-1.2-flash` (3–15s single-take); `gemini-3.8-flash-tts` via OpenAI-compatible `/v1/audio/speech` (8K in / 16K out, no tool calls). *(Optional: Veo 20-clip chaining, ElevenLabs Flows & Templates API / MCP.)* |
| **5.5 Media Provenance, Copyright & AI Labeling** | 3.0 | Dual-layer provenance (**May 19, 2026** OpenAI–Google alignment): **C2PA v2.5** (X.509 PKI, Claims/Assertions in JUMBF containers, hard-bound hashes) + **DeepMind SynthID** (imperceptible pixel/audio watermark surviving crops/compression); CDN stripping hazards (`sharp`, Fastly, AVIF) vs. `Metadata,preserve=c2pa` (cache TTL ≤ 30 days); **USCO Part 2** copyright rules; **EU AI Act Art. 50** first-interaction UI disclosures. |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[Tier 1: Design Intent]  Figma MCP (Variables, Code Connect v2, DESIGN.md)
            │
            ▼
[Tier 2: Generation]     Server Route Handlers (OpenAI 2.6 SSE, Nano Banana Pro, Recraft SVG, Video/TTS)
            │
            ▼
[Tier 3: Visual QA]      Playwright Viewport Capture ──► Isolated Evaluator LLM (4-Criterion Rubric)
            │
            ▼
[Tier 4: Provenance]     C2PA JUMBF + SynthID ──► Edge CDN (Metadata,preserve=c2pa, TTL ≤ 30d)
                         ──► Accessible EU AI Act Art. 50 First-Interaction UI Badge
```

* **Trap 1 — Figma MCP Token Bloat & Bad Canvas Hygiene:** Loading full Figma MCP read/write tool declarations consumes ~18.9K tokens before fetching any frame. Always target specific component node URLs (not whole pages) and clean detached components/Auto Layout first.
* **Trap 2 — `gpt-image-2.6` Hidden Token Cost Jump:** Nominal output rate stays \$30/1M tokens, but low-quality 1024×1024 renders consume ~823 output tokens vs. 196 on v2.5 — a **3.3× to 4.2× real-world cost increase** for drafts.
* **Trap 3 — Video Billing Refunds:** Veo 3.1 and Gemini Omni refund safety-blocked clips, but **bill in full for clips that fail subjective brand QA**—always draft at 360p first.
* **Trap 4 — Default Image Optimizers Destroy C2PA:** Standard Node.js `sharp` pipelines, default Fastly Image Optimizer, and raw AVIF/BMP/ICO conversions silently strip C2PA JUMBF boxes. Preserve and re-sign at the edge with TTL ≤ 30 days, and rely on SynthID as the resilient backup layer.
* **Trap 5 — `use_figma` Write Volatility:** Independent audits observed `use_figma` intermittently disappearing from MCP `tools/list`; defensively probe `tools/list` at runtime and fall back to read-only `get_design_context`.

---

## 4. Tooling & Trade-Offs Comparison

| Media / Design Tool | Best Fit | Key Constraint / Cost Note |
| :--- | :--- | :--- |
| **Figma Remote MCP vs. Desktop MCP** | Team/CI design-to-code (Remote, 36 tools, OAuth) vs. local selection workflows (Desktop, 12 tools) | Remote OAuth grants access to *all* files visible to the user's account; isolate `use_figma` writes to branches (`create_branch`, 20 KB cap) |
| **OpenAI `gpt-image-2.6` vs. `gemini-3-pro-image`** | Progressive SSE UI streaming & PNG markup edits (OpenAI) vs. 4K, 14-ref consistency & multilingual typography (Gemini) | Legacy `dall-e-2/3`, `gpt-image-1`, `1-mini`, `1.5` are retired; `gpt-image-2` retires **Feb 10, 2027** |
| **Recraft v3/v4 vs. FLUX.1 Schnell** | True DOM-editable XML `<svg>` & brand styles (Recraft, ~\$0.08/vector) vs. low-cost/self-hosted raster (FLUX, ~\$0.003/img) | Recraft uses standalone REST routes (not Responses SSE); FLUX lacks markup edits & SVG output |
| **C2PA v2.5 vs. DeepMind SynthID** | Cryptographic edit-history audit trail (C2PA) vs. crop/compression-resilient detection (SynthID) | C2PA hard-bindings break on crop/re-encode; SynthID carries no structured edit manifest — use **both** |

---

## 5. Security, Governance & Dated Caveats
* **Server-Side Isolation:** Never call media APIs from browser React bundles; keep all API keys and content moderation checks in server Route Handlers.
* **U.S. Copyright Office (USCO) Part 2 Report (Jan 29, 2025):** Pure text prompts—however detailed—do **not** confer U.S. copyright. Protection covers only perceptible human creative authorship and arrangement (*Zarya of the Dawn*); **there is no legal "30% modification rule."**
* **EU AI Act Article 50:** Deployer UI disclosure duties took effect immediately on **August 2, 2026** (pre-existing provider marking deferral expired **December 2, 2026**; Article 99 fines up to €15M / 3% turnover). Disclosures must be accessible at **first interaction**, not buried in footers or ToS.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Extract Figma design variables via Remote MCP into Tailwind v4 CSS tokens + `DESIGN.md`; (2) Stream `gpt-image-2.6` `partial_images` over SSE in Next.js; (3) Run a 2-iteration Playwright visual QA diff scored on the 4-criterion rubric; (4) Verify C2PA manifest survival after image resizing.
* **Milestone 4C (On-Brand Multimodal Design Studio):** Next.js dashboard ingesting `DESIGN.md` tokens, streaming progressive image previews (`partial_images`) and Recraft XML SVGs, executing automated vision QA against the 4-criterion rubric, inspecting C2PA manifests, and rendering accessible EU AI Act Article 50 disclosure badges (reused in **Module 07**).
* **Rubric (Gate 3):** *Pass:* Zero hardcoded design tokens; C2PA manifest inspected; USCO IP compliance notes documented. *Production-Ready:* Automated Playwright visual QA gate, C2PA-preserving edge transform (TTL ≤ 30d), and accessible Art. 50 first-interaction badges.

---

## 7. Open Research Gaps
* **Google Media Rate Cards:** Official AI Studio pricing excerpt truncated after `gemini-3-pro-image`; Google removed the Veo 3.1 pricing row (\$0.60/s) on **Nov 23, 2026**; `gemini-omni-1.2-flash` output token trackers diverge (\$7.50, \$9.00, \$18.00/1M). Verify live console rates before budgeting labs.
* **C2PA JS/TS Tooling & Primary Docs:** Reviewed pack did not specify concrete Node.js/browser C2PA libraries (e.g., `c2pa-node` / `c2patool`) and relied on secondary sources for Cloud CDN C2PA & SynthID mechanics.
* **OpenAI Subpages & ElevenLabs Webhooks:** Multipart upload byte caps, structured moderation refusal schemas (`/v1/images/edits`), and ElevenLabs Templates HMAC-SHA256 webhook verification headers were omitted from retrieved excerpts.
* **EU AI Act Clause-Level UI Specs:** Full statutory text of Art. 50(2)/(4)/(5) and EC accessibility contrast/placement specs require direct consultation of the July 2026 Commission Guidelines.

---

## 8. Curated Primary References
* Figma & Visual QA: [Figma Remote MCP Setup](https://help.figma.com/hc/en-us/articles/35281350665623-Figma-MCP-collection-How-to-set-up-the-Figma-remote-MCP-server) · [Figma MCP Tools & Prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) · [Anthropic Harness Design for Long-Running Apps](https://www.anthropic.com/research/harness-design-long-running-apps)
* Media APIs: [OpenAI Image Generation Guide](https://developers.openai.com/api/docs/guides/image-generation) · [Google DeepMind Nano Banana Pro](https://deepmind.google/models/gemini-image/pro/) · [Google DeepMind Veo](https://deepmind.google/models/veo/) · [Recraft API Endpoints](https://www.recraft.ai/docs/api-reference/endpoints) · [ElevenLabs Templates & Flows](https://elevenlabs.io/blog/introducing-the-image-video-and-templates-apis)
* Provenance & Law: [C2PA Specification v2.5](https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html) · [Google Cloud Content Credentials](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/content-credentials) · [USCO Part 2 Copyrightability Report (PDF)](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) · [EU AI Act Implementation Timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act)
