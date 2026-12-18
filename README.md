# Running Structured B2B Discovery Calls with MEDDPICC (Điều phối cuộc gọi khám phá nhu cầu B2B bài bản theo khung MEDDPICC)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-discovery-call-meddpicc-guide` | **License:** MIT

- **EN:** Guides sales reps through structured B2B discovery calls using the MEDDPICC framework to uncover quantified pain, buying criteria, decision processes, and champion strength.
- **VI:** **Điều phối cuộc gọi khám phá nhu cầu B2B bài bản theo khung MEDDPICC** - Hướng dẫn nhân sự kinh doanh thực hiện cuộc gọi khám phá B2B theo khung MEDDPICC nhằm làm rõ nỗi đau định lượng, tiêu chí mua hàng, quy trình duyệt và sức mạnh người ủng hộ nội bộ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Running Structured B2B Discovery Calls with MEDDPICC** (**Điều phối cuộc gọi khám phá nhu cầu B2B bài bản theo khung MEDDPICC**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing for and running first-time discovery calls with qualified inbound or outbound B2B prospects.
- Auditing mid-funnel opportunities that are stalling due to missing Economic Buyer access or unclear decision steps.
- Coaching AEs on transitioning from product pitching to consultative, metric-driven qualification.

**Sample Prompts (EN / VI):**
- *"Use `sal-discovery-call-meddpicc-guide` to execute Running Structured B2B Discovery Calls with MEDDPICC for my current project."*
- *"Áp dụng skill `sal-discovery-call-meddpicc-guide` (Điều phối cuộc gọi khám phá nhu cầu B2B bài bản theo khung MEDDPICC) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Running Structured B2B Discovery Calls with MEDDPICC."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Discovery is diagnostic, not an interrogation; earn the right to ask deeper questions by sharing relevant peer benchmarks.
- Never accept surface-level pain; quantify the business impact in dollars, hours, or risk before discussing features.
- Validate every MEDDPICC element with verifiable buyer evidence rather than rep optimism.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Account & Persona Research** | Company news, tech stack, role priorities, and the trigger that initiated the call. |
| **MEDDPICC Scorecard Template** | CRM fields for Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition. |
| **Hypothesis & Proof Points** | 2-3 common industry bottlenecks and customer case studies relevant to the prospect. |
| **Call Agenda & Next-Step Options** | Upfront contract template and potential next-step paths (technical deep dive, EB intro). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Account & Persona Research": "<Company news, tech stack, role priorities, and t>",
  "MEDDPICC Scorecard Template": "<CRM fields for Metrics, Economic Buyer, Decision>",
  "Hypothesis & Proof Points": "<2-3 common industry bottlenecks and customer cas>",
  "Call Agenda & Next-Step Options": "<Upfront contract template and potential next-ste>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Set an Upfront Contract and Agenda
  - Confirm time boundaries, state the goal of the call, and invite the prospect to add their top priority to the agenda.
  - Establish mutual permission to decide at the end of the call whether a next step makes sense.

### Step 2: Uncover Pain and Quantify Metrics (I & M)
  - Ask open-ended questions about current workflows, bottlenecks, and why solving this matters now.
  - Translate operational pain into measurable business Metrics (e.g., revenue leakage, manual hours, SLA misses).

### Step 3: Map Decision Criteria, Process, and Paper Process (D, D, P)
  - Identify the technical, security, and commercial Decision Criteria used to evaluate vendors.
  - Trace the exact Decision Process and Paper Process (legal, infosec, procurement) required to reach signature.

### Step 4: Identify Economic Buyer and Test Champion (E & C)
  - Determine who holds budget authority (Economic Buyer) and what business outcome they care about most.
  - Test potential Champions by asking them to share internal context or co-author an introduction to the Economic Buyer.

### Step 5: Assess Competition and Lock Concrete Next Steps
  - Clarify whether the buyer is evaluating other vendors, building in-house, or comparing against the status quo.
  - Summarize agreed pain and metrics, then schedule a calendar-confirmed next step before hanging up.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- MEDDPICC Completeness Gate: No deal advances past Stage 2 without verified Pain, Metrics, and Decision Process.
- Target Talk-to-Listen Ratio on discovery calls: 35-45% rep / 55-65% prospect.
- A Champion requires all three: power/influence, personal vested interest in your solution, and willingness to sell internally.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Running through MEDDPICC like a rigid checklist without connecting questions to the buyer's narrative.
- [!] Mistaking an enthusiastic end-user or coach for a true Champion who can access the Economic Buyer.
- [!] Ending discovery with vague 'let me send you some info' follow-ups instead of a booked next meeting.

### Verification Checklist
- [ ] Pre-call research brief with 3 tailored pain hypotheses.
- [ ] Completed CRM MEDDPICC scorecard with verbatim buyer quotes for each element.
- [ ] Post-call recap email confirming quantified pain, success criteria, and booked next step.
- [ ] Gap plan listing missing MEDDPICC elements to resolve in the next call.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-discovery-call-meddpicc-guide.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-discovery-call-meddpicc-guide` (Windows) or `~/.gemini/config/plugins/sal-discovery-call-meddpicc-guide` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-discovery-call-meddpicc-guide/` into `.agents/skills/sal-discovery-call-meddpicc-guide` or `.claude/skills/sal-discovery-call-meddpicc-guide`.

### Repository Layout / Cấu trúc tệp
```text
sal-discovery-call-meddpicc-guide/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-discovery-call-meddpicc-guide/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
