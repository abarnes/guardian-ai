# Implementation Plan: Guardian AI Framework CLI

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-guardian-cli-scaffold/spec.md`

## Summary

Guardian AI Framework is a CLI scaffolding tool (npm package) that bootstraps production-grade quality assurance pipelines for AI-assisted development. The tool provides an interactive wizard (`npx guardian-ai init`) that walks users through selecting their language, framework, CI platform, static analysis tools, AI code review, AI coding assistants, and integrations — then generates all configuration files, injects credentials, configures branch protection, and produces interactive AI workflow skills. Built with TypeScript, EJS templates, @clack/prompts, and commander.

## Technical Context

**Language/Version**: TypeScript 5.x, targeting Node.js 18+
**Primary Dependencies**: @clack/prompts (wizard UI), EJS (template rendering), commander (CLI parsing), picocolors (terminal colors), fs-extra (file operations), diff (file comparison for conflict resolution)
**Storage**: N/A — filesystem operations only, generates files to target directory
**Testing**: Vitest (unit, integration, snapshot tests)
**Target Platform**: macOS, Linux (v1)
**Project Type**: CLI tool, distributed as npm package
**Performance Goals**: Wizard-to-complete in <5 minutes (SC-001); file generation in <10 seconds
**Constraints**: No telemetry (FR-029), no runtime dependencies on target project (FR-027), atomic file generation (FR-006), macOS/Linux only v1
**Scale/Scope**: 11 languages x 4 CI platforms x ~15 tool combinations = ~200+ template variants; 6 skill types x 3 AI assistant formats = 18 skill templates

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution is unconfigured (placeholder template). No gates to enforce. Proceeding with standard engineering best practices:
- Test-first approach for core logic (wizard steps, template filtering, pre-flight checks)
- Clear separation of concerns (wizard, generator, automation, preflight)
- No unnecessary abstractions — templates are flat EJS files, not a framework

## Project Structure

### Documentation (this feature)

```text
specs/001-guardian-cli-scaffold/
├── plan.md              # This file
├── spec.md              # Feature specification (46 FRs, 7 user stories)
├── research.md          # Phase 0 research findings
├── data-model.md        # Entity definitions and relationships
├── quickstart.md        # Developer quickstart guide
├── contracts/
│   ├── cli-interface.md # CLI command schema and wizard prompt sequence
│   └── template-schema.md # Template registry and directory structure
├── checklists/
│   └── requirements.md  # Specification quality checklist
└── tasks.md             # Phase 2 output (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── index.ts              # CLI entry point (commander setup)
├── types.ts              # Shared type definitions (ProjectConfig, enums)
├── wizard/
│   ├── index.ts          # Wizard orchestrator (group() flow)
│   ├── steps/            # Individual wizard step definitions
│   │   ├── language.ts
│   │   ├── framework.ts
│   │   ├── linter.ts
│   │   ├── test-framework.ts
│   │   ├── ci-platform.ts
│   │   ├── static-analysis.ts
│   │   ├── secret-detection.ts
│   │   ├── ai-review.ts
│   │   ├── ai-assistants.ts
│   │   ├── pm-integration.ts
│   │   ├── speckit.ts
│   │   └── credentials.ts
│   ├── defaults.ts       # Recommended defaults per step/language
│   └── validation.ts     # Input validators
├── generator/
│   ├── index.ts          # Generation orchestrator
│   ├── template-registry.ts # Template metadata, filtering, applicableWhen predicates
│   ├── renderer.ts       # EJS rendering engine with helpers
│   ├── staging.ts        # Atomic staging directory (create, move, cleanup)
│   └── conflict.ts       # Per-file conflict resolution UI (overwrite/skip/diff)
├── automation/
│   ├── index.ts          # Post-generation automation orchestrator
│   ├── secrets.ts        # CI secret injection (gh, glab, az, bitbucket API)
│   ├── branch-protection.ts # Branch protection / ruleset setup
│   └── detection.ts      # CLI tool availability detection
├── preflight/
│   ├── index.ts          # Pre-flight checks orchestrator
│   ├── node-version.ts   # Node.js >= 18 check
│   ├── permissions.ts    # Directory write permission check
│   ├── git.ts            # Git repo detection and optional init
│   └── monorepo.ts       # Monorepo context detection
└── utils/
    ├── ejs-helpers.ts    # Template helper functions (indent, comment, yaml, json)
    ├── diff.ts           # File diff display for conflict resolution
    └── summary.ts        # Post-generation summary formatter

templates/                # EJS templates — see contracts/template-schema.md for full layout
  ci/                     # CI pipeline skeletons (4 platforms)
  partials/               # Shared partials (ci-steps, hooks)
  lint/                   # Linter configs (per language)
  test/                   # Test framework configs (per language)
  static-analysis/        # SonarQube/SonarCloud/Semgrep
  secret-detection/       # Gitleaks/TruffleHog
  ai-review/              # AI code review tool configs
  ai-instructions/        # Static AI assistant instructions
  skills/                 # Interactive AI workflow skills
    claude/               # .claude/commands/*.md templates
    cursor/               # .cursor/rules/*.mdc templates
    copilot/              # copilot-instructions.md skill sections
  hooks/                  # Pre-commit hook configs
  editor/                 # .editorconfig
  pm/                     # PR templates (Jira, Linear, generic)
  setup/                  # GUARDIAN_SETUP.md

tests/
├── unit/                 # Unit tests for wizard, generator, automation, preflight
├── integration/          # End-to-end scenario tests
├── fixtures/             # Test fixtures and expected outputs
└── snapshot/             # Snapshot tests for generated file content
```

**Structure Decision**: Single-project CLI structure. No monorepo, no frontend/backend split. The source code (`src/`) contains the CLI logic; `templates/` contains EJS template files bundled with the npm package. Tests in `tests/` at root level.

## Complexity Tracking

No constitution violations to justify — constitution is unconfigured.

## Design Decisions

### Template Composition (Research #1)
Layered EJS partials organized by concern. CI skeleton templates include language-specific partials. Data-driven rendering passes the full `ProjectConfig` as the template context. Avoids N*M template explosion by composing at the partial level.

### Wizard Framework (Research #2)
@clack/prompts `group()` with conditional prompt functions. Each step receives prior results and filters options dynamically. `initialValue`/`initialValues` on every prompt implements FR-046 (defaults accepted with Enter). `onCancel` handler triggers staging cleanup for FR-006.

### Atomic Generation (Research #3)
Staging directory pattern: render to `.guardian-tmp-<uuid>/` in the target directory, resolve per-file conflicts (FR-028), then `fs.renameSync()` each approved file. SIGINT/SIGTERM handlers clean up the staging directory. Guarantees FR-006 (no partial files on cancel).

### CI Automation (Research #4, #5)
Platform CLI tools (gh, glab, az) for secret injection and branch protection. Bitbucket via REST API. Graceful degradation: detect CLI availability → attempt automation → on failure, add exact command to GUARDIAN_SETUP.md. Satisfies FR-043/FR-044 while keeping the manual step count at SC-005 (<=2).

### Skill Formats (Research #6)
Three format-specific EJS template sets sharing the same data context:
- Claude Code: `.claude/commands/*.md` with YAML frontmatter + Markdown body
- Cursor: `.cursor/rules/*.mdc` with agent-requested type for interactive skills
- Copilot: Passive workflow sections in `.github/copilot-instructions.md` (4k char limit; interactivity gap documented per FR-041)

### Testing Strategy
Four layers: unit (wizard logic, filtering, preflight), integration (end-to-end scenarios with scripted wizard answers), snapshot (generated file content for key language/CI combos), template validation (syntax/schema checks for every generated config file — satisfies SC-002).

## Phase 2 Readiness

Plan is complete through Phase 1. All research unknowns resolved. Data model, contracts, and quickstart documented. Ready for `/speckit.tasks` to generate the task breakdown.
