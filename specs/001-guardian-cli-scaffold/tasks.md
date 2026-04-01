# Tasks: Guardian AI Framework CLI

**Input**: Design documents from `/specs/001-guardian-cli-scaffold/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Test tasks included for template validation (SC-002) and integration testing as these are critical to the product's quality promise.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- `templates/` contains EJS template files bundled with the npm package

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize the TypeScript project, install dependencies, configure build and dev tooling

- [x] T001 Create project structure: `src/`, `templates/`, `tests/unit/`, `tests/integration/`, `tests/fixtures/`, `tests/snapshot/` directories per implementation plan
- [x] T002 Initialize npm package with `package.json` — set name `guardian-ai`, bin entry `guardian-ai`, engine `node >=18`, type `module`
- [x] T003 Configure TypeScript in `tsconfig.json` — target ES2022, module NodeNext, strict mode, outDir `dist/`
- [x] T004 [P] Install production dependencies: `@clack/prompts`, `ejs`, `commander`, `picocolors`, `fs-extra`, `diff`
- [x] T005 [P] Install dev dependencies: `vitest`, `typescript`, `@types/node`, `@types/ejs`, `@types/fs-extra`, `@types/diff`
- [x] T006 [P] Configure Vitest in `vitest.config.ts` with unit/integration/snapshot workspaces
- [x] T007 [P] Configure ESLint + Prettier for Guardian's own codebase in `.eslintrc.cjs` and `.prettierrc`
- [x] T008 Create CLI entry point scaffold in `src/index.ts` — commander program with `init` command, version, help

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Define all shared types in `src/types.ts` — `ProjectConfig`, `CredentialSet`, `TemplateDefinition`, `GeneratedArtifact`, `WizardStep`, all enums (Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, PMIntegration, TemplateCategory)
- [x] T010 [P] Implement Node.js version check in `src/preflight/node-version.ts` — verify >= 18, exit with clear error (FR-032)
- [x] T011 [P] Implement directory write permission check in `src/preflight/permissions.ts` — test write access, exit with clear error (FR-031)
- [x] T012 [P] Implement git repo detection and optional init in `src/preflight/git.ts` — detect `.git/`, offer to run `git init` if absent
- [x] T013 [P] Implement monorepo detection in `src/preflight/monorepo.ts` — check parent dirs for `package.json` with `workspaces`, `pnpm-workspace.yaml`, set flag and warn (FR-033)
- [x] T014 Implement preflight orchestrator in `src/preflight/index.ts` — run all checks in sequence, abort on failure
- [x] T015 Implement EJS rendering engine in `src/generator/renderer.ts` — `renderFile()` wrapper with async support and `views` base path
- [x] T016 [P] Implement template helper functions in `src/utils/ejs-helpers.ts` — `indent()`, `comment()`, `yaml()`, `json()` helpers per template-schema.md contract
- [x] T017 [P] Implement staging directory management in `src/generator/staging.ts` — create `.guardian-tmp-<uuid>/`, SIGINT/SIGTERM cleanup handlers, `moveToTarget()`, `cleanup()` (FR-006)
- [x] T018 [P] Implement file diff display utility in `src/utils/diff.ts` — colorized terminal diff using `diff` package
- [x] T019 Implement per-file conflict resolution UI in `src/generator/conflict.ts` — detect existing files, prompt overwrite/skip/diff using @clack/prompts (FR-028)
- [x] T020 Implement template registry with `applicableWhen` predicates in `src/generator/template-registry.ts` — register all template entries, filter by `ProjectConfig`, resolve output paths
- [x] T021 Implement generation orchestrator in `src/generator/index.ts` — filter templates → render to staging → resolve conflicts → move to target → cleanup staging
- [x] T022 [P] Implement post-generation summary formatter in `src/utils/summary.ts` — list created files, automated actions, remaining manual steps using @clack `note()`
- [x] T023 Write unit tests for preflight checks in `tests/unit/preflight/` — mock filesystem and process for each check

**Checkpoint**: Foundation ready — wizard and template implementation can now begin

---

## Phase 3: User Story 1 — First Project Setup with Interactive Wizard (Priority: P1) MVP

**Goal**: A user runs `npx guardian-ai init`, completes the interactive wizard, and gets all selected configuration files generated atomically with a post-generation summary

**Independent Test**: Run the CLI in an empty directory, complete the wizard for TypeScript + GitHub Actions (MVP defaults), verify all files generated with valid content

### Implementation for User Story 1

- [x] T024 [P] [US1] Implement wizard defaults system in `src/wizard/defaults.ts` — recommended defaults per language/framework per CLI contract (FR-046)
- [x] T025 [P] [US1] Implement input validators in `src/wizard/validation.ts` — project name format, directory safety checks
- [x] T026 [P] [US1] Implement language selection step in `src/wizard/steps/language.ts` — 11 languages, default TypeScript
- [x] T027 [P] [US1] Implement framework selection step in `src/wizard/steps/framework.ts` — context-filtered by language (FR-003)
- [x] T028 [P] [US1] Implement linter/formatter selection step in `src/wizard/steps/linter.ts` — context-filtered by language (e.g., eslint-prettier vs biome for JS/TS)
- [x] T029 [P] [US1] Implement test framework selection step in `src/wizard/steps/test-framework.ts` — context-filtered by language (e.g., vitest vs jest for JS/TS)
- [x] T030 [P] [US1] Implement CI platform selection step in `src/wizard/steps/ci-platform.ts` — 4 platforms, default GitHub Actions, hidden when monorepo detected
- [x] T031 [P] [US1] Implement static analysis selection step in `src/wizard/steps/static-analysis.ts` — multiselect, default sonarcloud + semgrep
- [x] T032 [P] [US1] Implement secret detection selection step in `src/wizard/steps/secret-detection.ts` — gitleaks vs trufflehog, default gitleaks
- [x] T033 [P] [US1] Implement AI code review selection step in `src/wizard/steps/ai-review.ts` — multiselect, 5 tools, default coderabbit
- [x] T034 [P] [US1] Implement AI assistants selection step in `src/wizard/steps/ai-assistants.ts` — multiselect, 3 assistants, default claude-code
- [x] T035 [P] [US1] Implement PM integration selection step in `src/wizard/steps/pm-integration.ts` — jira/linear/none, default none
- [x] T036 [P] [US1] Implement speckit confirmation step in `src/wizard/steps/speckit.ts` — yes/no, default yes
- [x] T037 [US1] Implement credentials collection step in `src/wizard/steps/credentials.ts` — dynamic prompts per selected tools needing API tokens, skip with Enter (FR-044)
- [x] T038 [US1] Implement wizard orchestrator in `src/wizard/index.ts` — @clack/prompts `group()` composing all steps, `onCancel` cleanup handler, build `ProjectConfig` from answers
- [x] T039 [US1] Wire wizard into CLI entry point in `src/index.ts` — `init` command runs preflight → wizard → generator → automation → summary
- [x] T040 [P] [US1] Create `.editorconfig` template in `templates/editor/editorconfig.ejs` — language-appropriate indent style/size, LF line endings, UTF-8 (FR-021)
- [x] T041 [P] [US1] Create secret detection templates: `templates/secret-detection/gitleaks.toml.ejs` and trufflehog equivalent (FR-015)
- [x] T042 [P] [US1] Create static analysis templates: `templates/static-analysis/sonar-project.properties.ejs`, `templates/static-analysis/docker-compose.sonar.yml.ejs`, `templates/static-analysis/semgrep.yml.ejs` (FR-014, FR-016)
- [x] T043 [P] [US1] Create AI review tool config templates: `templates/ai-review/coderabbit.yaml.ejs`, `templates/ai-review/deepsource.toml.ejs`, `templates/ai-review/codacy.yml.ejs`, `templates/ai-review/qodana.yaml.ejs`, `templates/ai-review/copilot-review-instructions.md.ejs` (FR-017)
- [x] T044 [P] [US1] Create TypeScript lint templates: `templates/lint/eslint.js.ejs`, `templates/lint/biome.json.ejs`, `templates/lint/prettierrc.ejs` (FR-008 MVP)
- [x] T045 [P] [US1] Create TypeScript test templates: `templates/test/vitest.config.ts.ejs`, `templates/test/jest.config.js.ejs` (FR-008 MVP)
- [x] T046 [P] [US1] Create Python lint templates: `templates/lint/ruff.toml.ejs`, `templates/lint/pyrightconfig.json.ejs` (FR-008 MVP)
- [x] T047 [P] [US1] Create Python test template: `templates/test/pytest.ini.ejs` (FR-008 MVP)
- [x] T048 [US1] Create `GUARDIAN_SETUP.md` template in `templates/setup/guardian-setup.md.ejs` — minimal remaining manual steps only (FR-007)
- [x] T049 [US1] Register all Phase 3 templates in `src/generator/template-registry.ts` with `applicableWhen` predicates
- [x] T049a [US1] Implement prior-generation detection in `src/generator/manifest.ts` — on generation, write a `.guardian-manifest.json` listing generated files and selections; on re-run, read manifest to identify newly selected configs vs already-generated ones (FR-030)
- [x] T050 [US1] Write integration test: full wizard flow with scripted TypeScript + GitHub Actions defaults in `tests/integration/scenarios/typescript-github.test.ts`
- [x] T051 [US1] Write template validation tests for all Phase 3 templates in `tests/unit/generator/template-validation.test.ts` — verify syntax validity (YAML, JSON, TOML) (SC-002)

**Checkpoint**: US1 complete — `npx guardian-ai init` produces a working project with lint, test, static analysis, secret detection, AI review configs, and .editorconfig

---

## Phase 4: User Story 2 — CI/CD Pipeline with Quality Gates (Priority: P1)

**Goal**: Generated CI pipeline configurations run all quality check stages on the first PR without manual edits

**Independent Test**: Push generated CI config to a test repo, open a PR, verify all stages execute

### Implementation for User Story 2

- [x] T052 [P] [US2] Create CI partial templates: `templates/partials/ci-steps/_build.ejs`, `_lint.ejs`, `_test.ejs`, `_sonar.ejs`, `_semgrep.ejs`, `_secret-scan.ejs`, `_ai-review.ejs` — each branches on language/tools internally
- [x] T053 [P] [US2] Create GitHub Actions CI template in `templates/ci/github-actions.yml.ejs` — compose all partials into stages (FR-011, FR-012)
- [x] T054 [P] [US2] Create GitLab CI template in `templates/ci/gitlab-ci.yml.ejs` — compose all partials into stages
- [x] T055 [P] [US2] Create Bitbucket Pipelines template in `templates/ci/bitbucket-pipelines.yml.ejs` — compose all partials into stages
- [x] T056 [P] [US2] Create Azure DevOps Pipelines template in `templates/ci/azure-pipelines.yml.ejs` — compose all partials into stages
- [x] T057 [US2] Implement CLI tool detection in `src/automation/detection.ts` — check for `gh`, `glab`, `az` availability and auth status
- [x] T058 [US2] Implement CI secret injection in `src/automation/secrets.ts` — `gh secret set`, `glab variable set`, `az pipelines variable create`, Bitbucket REST API; graceful fallback to GUARDIAN_SETUP.md (FR-043, FR-044)
- [x] T059 [US2] Implement branch protection setup in `src/automation/branch-protection.ts` — GitHub rulesets/branch protection via `gh api`, GitLab/Bitbucket/Azure via REST/CLI; graceful fallback (FR-013)
- [x] T060 [US2] Implement automation orchestrator in `src/automation/index.ts` — detect tools → inject secrets → configure branch protection → report results
- [x] T061 [US2] Register all Phase 4 templates in `src/generator/template-registry.ts`
- [x] T062 [US2] Write template validation tests for all CI templates in `tests/unit/generator/ci-template-validation.test.ts` — verify valid YAML per CI platform schema
- [x] T063 [US2] Write unit tests for automation modules in `tests/unit/automation/` — mock CLI tools and API calls

**Checkpoint**: US2 complete — generated CI pipelines for all 4 platforms include all quality stages and branch protection / secrets are automated

---

## Phase 5: User Story 3 — Pre-Commit Hooks for Fast Local Feedback (Priority: P2)

**Goal**: Pre-commit hooks catch lint violations, commit message format errors, and staged secrets before push

**Independent Test**: Make a commit in a scaffolded project, verify lint/secret/commit-msg hooks fire

### Implementation for User Story 3

- [x] T064 [P] [US3] Create JS/TS pre-commit hook templates: `templates/hooks/husky-pre-commit.ejs`, `templates/hooks/husky-commit-msg.ejs`, `templates/hooks/lint-staged.config.js.ejs` (FR-010)
- [x] T065 [P] [US3] Create Python pre-commit hook template: `templates/hooks/python-pre-commit-config.yaml.ejs` (FR-010)
- [x] T066 [P] [US3] Create commitlint config template: `templates/hooks/commitlintrc.json.ejs` — conventional commit rules (FR-022)
- [x] T067 [US3] Add hook partials: `templates/partials/hooks/_pre-commit.ejs` and `_commit-msg.ejs` — language-branching logic for non-JS/TS/Python languages
- [x] T068 [US3] Register all Phase 5 templates in `src/generator/template-registry.ts`
- [x] T069 [US3] Write template validation tests for hook configs in `tests/unit/generator/hooks-template-validation.test.ts`

**Checkpoint**: US3 complete — pre-commit hooks for lint, secrets, and conventional commits work across languages

---

## Phase 6: User Story 4 — AI Coding Instructions Generation (Priority: P2)

**Goal**: AI instruction files for Claude Code, Cursor, and Copilot are generated with language-specific, framework-specific guidance

**Independent Test**: Generate instruction files for TypeScript/React + Claude Code + Cursor, verify content references all configured standards

### Implementation for User Story 4

- [x] T070 [P] [US4] Create CLAUDE.md template in `templates/ai-instructions/claude-md.ejs` — coding standards, testing patterns, security rules, commit conventions tailored to language/framework (FR-019, FR-020)
- [x] T071 [P] [US4] Create Cursor project rules template in `templates/ai-instructions/cursor-project.mdc.ejs` — always-applied project-wide rules with YAML frontmatter (FR-019)
- [x] T072 [P] [US4] Create Cursor language rules template in `templates/ai-instructions/cursor-language.mdc.ejs` — auto-attached rules scoped by file glob per language
- [x] T073 [P] [US4] Create Copilot instructions template in `templates/ai-instructions/copilot-instructions.md.ejs` — plain Markdown within 4k char limit, coding standards section plus skill workflow sections combined in one file (FR-019, FR-041). Includes `<%- include() %>` of skill workflow partial from `templates/partials/copilot/_skill-workflows.ejs` (created in US5)
- [x] T074 [US4] Register all Phase 6 templates in `src/generator/template-registry.ts`
- [x] T075 [US4] Write content-completeness tests in `tests/unit/generator/ai-instructions-validation.test.ts` — verify generated instructions reference 100% of configured coding standards (SC-007)

**Checkpoint**: US4 complete — AI instruction files are generated per assistant with consistent, tailored guidance

---

## Phase 7: User Story 5 — AI Workflow Skills (Priority: P2)

**Goal**: Interactive skills for PR review, PR triage, feature validation, security review, test generation, and ticket management are generated in all selected AI assistant formats

**Independent Test**: Generate skills for Claude Code + Cursor, verify skill files exist with correct frontmatter and language-tailored content

### Implementation for User Story 5

- [x] T076 [P] [US5] Create Claude Code skill templates in `templates/skills/claude/`: `pr-review.md.ejs`, `pr-triage.md.ejs`, `feature-validation.md.ejs`, `security-review.md.ejs`, `test-generation.md.ejs`, `ticket-management.md.ejs` — YAML frontmatter with `description`, `allowed-tools` (FR-034–FR-039)
- [x] T077 [P] [US5] Create Cursor skill templates in `templates/skills/cursor/`: `pr-review.mdc.ejs`, `pr-triage.mdc.ejs`, `feature-validation.mdc.ejs`, `security-review.mdc.ejs`, `test-generation.mdc.ejs`, `ticket-management.mdc.ejs` — agent-requested type with `description` frontmatter (FR-041)
- [x] T078 [P] [US5] Create Copilot skill workflow partial in `templates/partials/copilot/_skill-workflows.ejs` — passive instruction equivalents for all 6 skills, included by `copilot-instructions.md.ejs` (T073) to produce a single output file within 4k char budget (FR-041)
- [x] T079 [US5] Implement ticket management skill conditional logic — only generated when `pmIntegration` is jira or linear, skill content varies by PM tool (FR-039)
- [x] T080 [US5] Register all Phase 7 templates in `src/generator/template-registry.ts` — skills always generated for selected assistants (FR-045)
- [x] T081 [US5] Write cross-assistant consistency tests in `tests/unit/generator/skills-validation.test.ts` — verify all 3 formats contain equivalent workflow steps per skill (FR-042)

**Checkpoint**: US5 complete — 6 skills × 3 formats generated with consistent behavior, Copilot interactivity gap documented

---

## Phase 8: User Story 6 — Spec-Driven Design Tooling Setup (Priority: P3)

**Goal**: Speckit is initialized in the project with a language/framework-aware constitution containing real best-practice principles

**Independent Test**: Select speckit during wizard, verify `.specify/` directory initialized and constitution contains language-appropriate principles

### Implementation for User Story 6

- [x] T082 [P] [US6] Create speckit constitution template in `templates/speckit/constitution.md.ejs` — principles branching on language/framework: test-first, type safety (TS), OWASP (web frameworks), code review standards, simplicity (FR-047)
- [x] T083 [US6] Implement speckit initialization logic in wizard generation flow — run `npx speckit init` or generate `.specify/` directory contents directly (FR-025)
- [x] T084 [US6] Register Phase 8 templates in `src/generator/template-registry.ts` — only when `speckit: true`
- [x] T085 [US6] Write validation test for constitution content in `tests/unit/generator/speckit-validation.test.ts` — verify constitution is not blank template, contains >=3 concrete principles for each language

**Checkpoint**: US6 complete — speckit initialized with actionable, language-aware constitution

---

## Phase 9: User Story 7 — Project Management Integration (Priority: P3)

**Goal**: PR templates with ticket references and branch naming conventions are generated for Jira/Linear

**Independent Test**: Select Jira integration, verify PR template contains ticket reference section and branch naming convention docs

### Implementation for User Story 7

- [x] T086 [P] [US7] Create Jira PR template in `templates/pm/pr-template-jira.md.ejs` — ticket reference section, smart commit docs, branch naming `<type>/<PROJECT-KEY>-<number>-<description>` (FR-023)
- [x] T087 [P] [US7] Create Linear PR template in `templates/pm/pr-template-linear.md.ejs` — issue reference section, branch naming `<type>/<TEAM-PREFIX>-<number>-<description>` (FR-024)
- [x] T088 [P] [US7] Create generic PR template in `templates/pm/pr-template-generic.md.ejs` — no PM-specific content, general PR checklist
- [x] T089 [US7] Register Phase 9 templates in `src/generator/template-registry.ts` — Jira/Linear conditional, generic always
- [x] T090 [US7] Write template validation tests in `tests/unit/generator/pm-template-validation.test.ts`

**Checkpoint**: US7 complete — PR templates generated correctly for Jira, Linear, or no PM integration

---

## Phase 10: Language Expansion

**Purpose**: Add lint, test, and hook templates for all remaining languages beyond MVP (TypeScript + Python)

- [x] T091 [P] Create JavaScript-specific lint/test templates in `templates/lint/` and `templates/test/` — ESLint/Biome/Prettier, Vitest/Jest (React, Angular, Vue, Express variants)
- [x] T092 [P] Create Java lint/test templates — Checkstyle, Error Prone, Spotless, JUnit 5 (Spring Boot variant) in `templates/lint/` and `templates/test/`
- [x] T093 [P] Create Kotlin lint/test templates — ktlint, detekt, JUnit 5/Kotest (Spring Boot, Android variants) in `templates/lint/` and `templates/test/`
- [x] T094 [P] Create Go lint/test templates — golangci-lint config in `templates/lint/golangci-lint.yml.ejs` (go test needs no config)
- [x] T095 [P] Create PHP lint/test templates — PHP-CS-Fixer/Pint, PHPStan, PHPUnit/Pest (Laravel, Symfony variants) in `templates/lint/` and `templates/test/`
- [x] T096 [P] Create Swift lint/test templates — SwiftLint, SwiftFormat configs in `templates/lint/` (XCTest/Swift Testing need no separate config)
- [x] T097 [P] Create React Native lint/test templates — ESLint/Biome, Jest with RN preset, Detox config in `templates/lint/` and `templates/test/`
- [x] T098 [P] Create Ruby lint/test templates — RuboCop config, RSpec/Minitest config (Rails variant) in `templates/lint/` and `templates/test/`
- [x] T099 [P] Create Dart lint/test templates — `analysis_options.yaml` in `templates/lint/` (flutter test needs no separate config)
- [x] T100 Register all language expansion templates in `src/generator/template-registry.ts` with language-specific `applicableWhen` predicates
- [x] T101 Write template validation tests for all new language templates in `tests/unit/generator/language-template-validation.test.ts`
- [x] T102 Update CI partials in `templates/partials/ci-steps/` to handle all new languages — lint, test, build steps per language

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: End-to-end validation, npm packaging, and quality assurance across all stories

- [x] T103 Write snapshot tests for key language/CI combinations in `tests/snapshot/` — TypeScript+GitHub, Python+GitLab, Java+Azure, Go+Bitbucket (SC-002)
- [x] T104 Write end-to-end integration test: full wizard with all options selected in `tests/integration/scenarios/full-options.test.ts`
- [x] T105 Write integration test for re-run scenario in `tests/integration/scenarios/rerun.test.ts` — verify per-file conflict prompts on second run (FR-030)
- [x] T106 Write integration test for Ctrl+C cancel scenario in `tests/integration/scenarios/cancel.test.ts` — verify no partial files remain (FR-006)
- [x] T107 [P] Configure npm packaging in `package.json` — `files` array includes `dist/` and `templates/`, `bin` entry, `prepublishOnly` build script
- [x] T108 [P] Add `GUARDIAN_SETUP.md` template logic for Copilot interactivity gap documentation (FR-041)
- [x] T109 Verify SC-002: run all template validation tests across every language/CI/tool combination — 100% syntactic validity
- [x] T110 Verify SC-001: time the wizard flow end-to-end, ensure <5 minutes with defaults
- [x] T111 Run `npm pack` and test `npx` invocation from a clean directory to verify distribution works (FR-026)
- [x] T112 Write integration test verifying SC-005: after wizard completes with all credentials provided, count manual steps in generated `GUARDIAN_SETUP.md` — assert <=2 remaining steps in `tests/integration/scenarios/manual-steps-count.test.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational — CORE MVP, should complete first
- **US2 (Phase 4)**: Depends on US1 (needs generation engine + wizard wired up)
- **US3 (Phase 5)**: Depends on Foundational only (hook templates are independent of wizard)
- **US4 (Phase 6)**: Depends on Foundational only (instruction templates are independent)
- **US5 (Phase 7)**: Depends on Foundational only; benefits from US4 context but not blocked
- **US6 (Phase 8)**: Depends on Foundational only
- **US7 (Phase 9)**: Depends on Foundational only
- **Language Expansion (Phase 10)**: Depends on US1 (needs template registry wired up)
- **Polish (Phase 11)**: Depends on all prior phases

### User Story Dependencies

- **US1 (P1)**: Blocked by Phase 2 — no other story dependencies. **MVP target.**
- **US2 (P1)**: Can start after Phase 2, benefits from US1 for integration testing
- **US3 (P2)**: Can start after Phase 2 — independent of other stories
- **US4 (P2)**: Can start after Phase 2 — independent of other stories
- **US5 (P2)**: Can start after Phase 2 — independent; complements US4
- **US6 (P3)**: Can start after Phase 2 — independent of other stories
- **US7 (P3)**: Can start after Phase 2 — independent of other stories

### Within Each User Story

- Templates before registry registration
- Registry registration before integration tests
- All [P] tasks within a phase can run in parallel

### Parallel Opportunities

- All wizard steps (T026–T036) can be built in parallel
- All template creation tasks within a phase marked [P] can run in parallel
- Once Phase 2 completes: US2, US3, US4, US5, US6, US7 can all proceed in parallel
- Language expansion tasks (T091–T099) are all independent and parallel

---

## Parallel Example: User Story 1

```bash
# Launch all wizard steps together (all [P]):
Task: "Implement language selection step in src/wizard/steps/language.ts"
Task: "Implement framework selection step in src/wizard/steps/framework.ts"
Task: "Implement CI platform selection step in src/wizard/steps/ci-platform.ts"
Task: "Implement static analysis selection step in src/wizard/steps/static-analysis.ts"
# ... (all 11 step tasks)

# Launch all MVP template creation together (all [P]):
Task: "Create .editorconfig template in templates/editor/editorconfig.ejs"
Task: "Create secret detection templates in templates/secret-detection/"
Task: "Create TypeScript lint templates in templates/lint/"
Task: "Create Python lint templates in templates/lint/"
# ... (all template tasks)
```

## Parallel Example: Language Expansion

```bash
# All 9 language tasks can run simultaneously:
Task: "Create JavaScript lint/test templates"
Task: "Create Java lint/test templates"
Task: "Create Kotlin lint/test templates"
Task: "Create Go lint/test templates"
Task: "Create PHP lint/test templates"
Task: "Create Swift lint/test templates"
Task: "Create React Native lint/test templates"
Task: "Create Ruby lint/test templates"
Task: "Create Dart lint/test templates"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (TypeScript + Python templates)
4. **STOP and VALIDATE**: Run `npx guardian-ai init` end-to-end with TypeScript + GitHub Actions
5. Deployable MVP — wizard works, generates lint/test/static analysis/secret detection/AI review/.editorconfig

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. **US1** → Wizard + generation engine working → **MVP!**
3. **US2** → CI pipelines generate and execute correctly
4. **US3 + US4 + US5** (parallel) → Hooks, AI instructions, AI skills
5. **US6 + US7** (parallel) → Speckit, PM integration
6. **Language Expansion** → Full 11-language support
7. **Polish** → Snapshot tests, packaging, validation

### Parallel Team Strategy

With multiple developers after Phase 2 completes:

1. Developer A: US1 (wizard + core generation) — **critical path**
2. Developer B: US2 (CI templates + automation)
3. Developer C: US3 + US4 (hooks + AI instructions)
4. Developer D: US5 + US6 + US7 (skills + speckit + PM)
5. All developers: Language Expansion (split 9 languages across team)

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- MVP = Phase 1 + Phase 2 + Phase 3 (US1 only) — generates a useful project
- Templates use EJS with layered partials per research.md findings
- All generated configs must pass syntax validation (SC-002)
