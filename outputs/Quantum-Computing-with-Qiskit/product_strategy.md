# Quantum Computing with Qiskit — Product Strategy

## Problem & Users

**The problem**: Engineers who want to be quantum-ready in 2027 need a working skill *now*, but the existing options are: (a) year-long university courses that assume physics graduate math, (b) YouTube tutorials that stop at Bell states, or (c) static catalogs (OpenClaw, Qiskit Textbook, Coursera "Intro to QC") that treat every learner identically and ship no completion signal.

The gap: a **credential-quality, engineer-first, adaptive curriculum** that a working professional can finish in 6–8 weeks and produce a portfolio of runnable quantum code — not lecture notes.

**Primary users** (in order of commercial weight):
1. **Senior software engineers at FAANG / tier-1 banks** (40% of expected revenue). Sponsored by employer L&D budgets. Care about credential + speed. Median age 32. Buys individually if employer stalls.
2. **Quantitative analysts at hedge funds & prop shops** (25%). Specifically drawn by Module 11 (portfolio optimization). Willing to pay premium for a "quantum finance" signal on their CV.
3. **PhD / MS students in adjacent fields (CS, ML, physics)** (20%). Price-sensitive. High engagement, high referral rate. Bring cohort effects.
4. **Solo indie devs & career changers** (15%). Buy on discount. Highest completion rate — self-motivated. Best testimonial source.

## Market Dynamics

**Timing**: 2026–2028 is the pre-utility window. IBM's roadmap has a 4000+ qubit chip planned for 2027; Quantinuum, IonQ, and PsiQuantum each have similar milestones. First real commercial workloads (chemistry, portfolio optimization, cryptography-adjacent) will appear in this window. Engineers who ship code before the wave get the first-mover consulting rates. After ~2029, quantum will be a normal tools column on a résumé and command no premium.

**Competition landscape**:
| Competitor | Strength | Weakness we exploit |
|---|---|---|
| Qiskit Textbook (free) | Authoritative, IBM-blessed | Static, physics-first, no adaptive loop, no credential |
| Coursera IBM QC Fundamentals | Brand, cheap | Video-heavy, low retention (~4% completion) |
| edX MITx 8.370x | Deep theory | 12-week semester load, math wall at week 3 |
| Q# / Microsoft Learn | Tooling | Q# is a rounding error in the actual job market |
| Brilliant / Codecademy modules | Gamified | Superficial, no working code output |
| University certificates (MIT xPRO, etc.) | Credential | $3–5K, 6+ months, no adaptive path |

**Our differentiation** (the moat, stated crisply):
1. **Adaptive by construction**. Every static competitor can be forked and copied. Our EvoMetaClaw path-rewriter is powered by a feedback loop that a snapshot cannot reproduce — its value grows with each cohort.
2. **Engineer-shaped**. B+P+D at the module level, no physics tangent that doesn't cash out in code within 15 minutes.
3. **Runnable capstone**. Learner ships a portfolio optimizer with real Ising encoding, on real (simulated) quantum backend. This artifact is the credential.

**Regulatory layer**:
- **US**: no formal accreditation required for a paid MOOC in this niche. If we later partner with a university for co-branded credentials (Georgia Tech's OMSCS-style model), we cross into Title IV rules — not a Year 1 issue.
- **EU (GDPR)**: Learner trajectory telemetry (the EvoMetaClaw feed) is PII. We must (a) disclose collection in plain language, (b) support export & deletion, (c) purpose-limit the data to the adaptive engine — no third-party sales. Build the data-purge cron on Day 1.
- **China**: Export-controlled crypto material (Shor's) is intentionally excluded from Module 12. Course can be sold in mainland China without ICP entanglement if hosted on Alicloud CN with content review.
- **Sanctions**: IBM Quantum access is US-controlled. Learners in sanctioned countries can complete simulator work only. Documented upfront.

## Value Architecture

**Pricing tiers**:
- **Free**: Modules 0 + 1 (cold start + linalg). No credential. Serves as tripwire.
- **Individual — $299**: Full course, adaptive path, capstone-graded, personal certificate, 6 months of SkillOpt-driven refresher drills.
- **Pro — $499**: Individual + monthly office hours + Discord community + 12 months of adaptive drills + resume-review pass.
- **Team (5+ seats) — $199/seat**: Individual features + team dashboard for L&D, cohort analytics, custom capstone brief.
- **Enterprise — custom**: Team + white-labeling + SSO + on-prem SkillOpt for regulated industries + private cohort.

**Unit economics (target)**:
- Blended ACV: ~$310.
- Content-COGS per learner: ~$8 (compute for auto-grader, hosting, LLM-assisted feedback).
- Fully-loaded CAC (Y1, before referral loop): ~$70.
- Target contribution margin: 72%.
- Break-even at ~14 000 individual seats or ~600 team seats.

**The moat, restated**:
The moat is not the content. Content can be scraped and forked. The moat is **the accumulated learner-trajectory dataset** feeding EvoMetaClaw. Every cohort makes the adaptive rewiring smarter. By cohort 5 (~cohort week 30), the personalization delta over a static clone is measurable in completion rate (+8pp) and post-course quiz retention (+15pp). By cohort 12, a static competitor with a 1-year lag has to rebuild not one course but a dataset — and datasets are not backfillable.

This is the same moat structure as language-learning apps that beat their static competitors on retention despite the same underlying content. We are not selling videos. We are selling a self-tuning curriculum that gets sharper with every learner.

## Roadmap

### 0–30 days
1. **Ship the free tripwire** (M0 + M1). Colab-hosted, one-click enroll, telemetry wired. Instrument every click.
2. **Beta cohort of 30**, hand-picked from waitlist. All 12 modules delivered, SkillOpt in shadow mode (recommendations logged, not shown). Every learner interviewed at Day 14 and Day 30.
3. **Landing page + waitlist funnel live**. One paid ad channel (LinkedIn to senior engineers with "Python" + "portfolio" in profile). Target CPL < $12.

### 30–90 days
1. **Turn SkillOpt on** for cohort 2 (~150 learners). Compare completion + retention to cohort 1 baseline. A/B expected lift: +6–10pp completion.
2. **Launch team tier** with one design partner (target: a bank's derivatives desk, warm intro required). Co-develop the private capstone brief so it doubles as a case study.
3. **Publish Module 11 walkthrough** as a public YouTube long-form. Loss-lead the top-of-funnel. Second paid channel (X/Twitter promoted to quant crowd).

### 90–180 days
1. **First EvoMetaClaw v2 release** — meta-model now proposes not just re-ordering but *new* micro-lessons synthesized on demand for stuck learners. Publish a technical whitepaper (defensive publication of the approach, sharpens the moat narrative for investors and competitors).
2. **Enterprise pilot** with 2 accounts (target: one bank, one national lab). White-labeled UI, on-prem SkillOpt.
3. **Second course launch** — Quantum Machine Learning — reusing the same KafCade + EvoMetaClaw engine. This is where the platform thesis pays off: second course launch is 40% the cost of the first because engine, telemetry, and grader are shared.

## KPIs

| Metric | Target (Day 180) | Why it matters |
|---|---|---|
| Free-to-paid conversion rate | ≥ 4.5% | Above the 2–3% MOOC baseline; validates tripwire quality. |
| Module-11 completion rate (paid learners) | ≥ 55% | The industry baseline for MOOC full-completion is 4–7%. Anything above 40% means the adaptive engine is working. |
| SkillOpt retention lift (vs static A/B) | ≥ +12pp on Day-30 recall | Direct measure of the moat. If this is < 5pp, the moat isn't real. |
| Time-to-first-Bell-state (from enrollment) | ≤ 6 minutes median | M0 is the commercial hook. If it takes > 10 min, refund risk climbs. |
| Net Promoter Score (paid cohort, Day 60) | ≥ 55 | Referrals are ~35% of expected Y2 revenue. NPS < 40 kills the compounding. |

**Transition to slides**: Every slide from here forward serves one of these five numbers. Every module has a slide that produces a measurable engagement event. If a slide can't be traced to a KPI, it doesn't ship.
