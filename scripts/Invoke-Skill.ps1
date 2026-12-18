<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-discovery-call-meddpicc-guide.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-discovery-call-meddpicc-guide'
)

$ErrorActionPreference = 'Stop'
$SkillId = '353'
$SkillSlug = 'sal-discovery-call-meddpicc-guide'
$RepoUrl = 'https://github.com/vbc-official/sal-discovery-call-meddpicc-guide.git'

$RequiredInputs = @(
    @{ Field = 'Account & Persona Research'; Detail = 'Company news, tech stack, role priorities, and the trigger that initiated the call.' },
    @{ Field = 'MEDDPICC Scorecard Template'; Detail = 'CRM fields for Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition.' },
    @{ Field = 'Hypothesis & Proof Points'; Detail = '2-3 common industry bottlenecks and customer case studies relevant to the prospect.' },
    @{ Field = 'Call Agenda & Next-Step Options'; Detail = 'Upfront contract template and potential next-step paths (technical deep dive, EB intro).' }
)
$Checklist = @(
    'Pre-call research brief with 3 tailored pain hypotheses.',
    'Completed CRM MEDDPICC scorecard with verbatim buyer quotes for each element.',
    'Post-call recap email confirming quantified pain, success criteria, and booked next step.',
    'Gap plan listing missing MEDDPICC elements to resolve in the next call.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Running Structured B2B Discovery Calls with MEDDPICC'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
