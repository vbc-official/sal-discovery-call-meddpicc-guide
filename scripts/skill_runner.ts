import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
