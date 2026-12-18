#!/usr/bin/env python3
"""Python runner and input validator for sal-discovery-call-meddpicc-guide."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "353",
  "slug": "sal-discovery-call-meddpicc-guide",
  "title": "Running Structured B2B Discovery Calls with MEDDPICC",
  "description": "Guides sales reps through structured B2B discovery calls using the MEDDPICC framework to uncover quantified pain, buying criteria, decision processes, and champion strength.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Account & Persona Research",
      "detail": "Company news, tech stack, role priorities, and the trigger that initiated the call."
    },
    {
      "field": "MEDDPICC Scorecard Template",
      "detail": "CRM fields for Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition."
    },
    {
      "field": "Hypothesis & Proof Points",
      "detail": "2-3 common industry bottlenecks and customer case studies relevant to the prospect."
    },
    {
      "field": "Call Agenda & Next-Step Options",
      "detail": "Upfront contract template and potential next-step paths (technical deep dive, EB intro)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Set an Upfront Contract and Agenda",
      "actions": [
        "Confirm time boundaries, state the goal of the call, and invite the prospect to add their top priority to the agenda.",
        "Establish mutual permission to decide at the end of the call whether a next step makes sense."
      ]
    },
    {
      "stepTitle": "Uncover Pain and Quantify Metrics (I & M)",
      "actions": [
        "Ask open-ended questions about current workflows, bottlenecks, and why solving this matters now.",
        "Translate operational pain into measurable business Metrics (e.g., revenue leakage, manual hours, SLA misses)."
      ]
    },
    {
      "stepTitle": "Map Decision Criteria, Process, and Paper Process (D, D, P)",
      "actions": [
        "Identify the technical, security, and commercial Decision Criteria used to evaluate vendors.",
        "Trace the exact Decision Process and Paper Process (legal, infosec, procurement) required to reach signature."
      ]
    },
    {
      "stepTitle": "Identify Economic Buyer and Test Champion (E & C)",
      "actions": [
        "Determine who holds budget authority (Economic Buyer) and what business outcome they care about most.",
        "Test potential Champions by asking them to share internal context or co-author an introduction to the Economic Buyer."
      ]
    },
    {
      "stepTitle": "Assess Competition and Lock Concrete Next Steps",
      "actions": [
        "Clarify whether the buyer is evaluating other vendors, building in-house, or comparing against the status quo.",
        "Summarize agreed pain and metrics, then schedule a calendar-confirmed next step before hanging up."
      ]
    }
  ],
  "rules": [
    "MEDDPICC Completeness Gate: No deal advances past Stage 2 without verified Pain, Metrics, and Decision Process.",
    "Target Talk-to-Listen Ratio on discovery calls: 35-45% rep / 55-65% prospect.",
    "A Champion requires all three: power/influence, personal vested interest in your solution, and willingness to sell internally."
  ],
  "pitfalls": [
    "Running through MEDDPICC like a rigid checklist without connecting questions to the buyer's narrative.",
    "Mistaking an enthusiastic end-user or coach for a true Champion who can access the Economic Buyer.",
    "Ending discovery with vague 'let me send you some info' follow-ups instead of a booked next meeting."
  ],
  "checklist": [
    "Pre-call research brief with 3 tailored pain hypotheses.",
    "Completed CRM MEDDPICC scorecard with verbatim buyer quotes for each element.",
    "Post-call recap email confirming quantified pain, success criteria, and booked next step.",
    "Gap plan listing missing MEDDPICC elements to resolve in the next call."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
