#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="353"
SKILL_SLUG="sal-discovery-call-meddpicc-guide"
REPO_URL="https://github.com/vbc-official/sal-discovery-call-meddpicc-guide.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Account & Persona Research" "Company news, tech stack, role priorities, and the trigger that initiated the call."
  printf '  - %s: %s\n' "MEDDPICC Scorecard Template" "CRM fields for Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition."
  printf '  - %s: %s\n' "Hypothesis & Proof Points" "2-3 common industry bottlenecks and customer case studies relevant to the prospect."
  printf '  - %s: %s\n' "Call Agenda & Next-Step Options" "Upfront contract template and potential next-step paths (technical deep dive, EB intro)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Pre-call research brief with 3 tailored pain hypotheses."
  printf '%s\n' "2. [ ] Completed CRM MEDDPICC scorecard with verbatim buyer quotes for each element."
  printf '%s\n' "3. [ ] Post-call recap email confirming quantified pain, success criteria, and booked next step."
  printf '%s\n' "4. [ ] Gap plan listing missing MEDDPICC elements to resolve in the next call."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
