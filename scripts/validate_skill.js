#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
