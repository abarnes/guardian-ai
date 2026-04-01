# Research: Guardian AI Framework CLI

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31

## 1. Template Composition Strategy

**Decision**: Layered EJS partials organized by concern, with a data-driven rendering approach.

**Rationale**: The combinatorial matrix (11 languages x 4 CI platforms x ~15 tools) makes monolithic per-combination templates unmanageable. Instead:
- Skeleton templates per CI platform (e.g., `ci/github-actions.yml.ejs`) that include language/tool partials
- Partials per concern (e.g., `partials/ci-steps/lint.ejs`, `partials/ci-steps/test.ejs`) that branch on language internally
- Full wizard configuration object passed as the EJS data context — templates inspect `config.language`, `config.ciPlatform`, `config.tools.linter`, etc.
- Dynamic includes for loading language-specific partials at runtime
- `_` prefix convention for partials vs top-level output templates

**Alternatives Considered**:
- Handlebars: Logic-less philosophy forces complex helper functions; poor fit for highly conditional matrix
- Eta: Modern TypeScript-native alternative with similar syntax; smaller ecosystem
- Plain string interpolation: No include/partial system; would require building composition from scratch

## 2. @clack/prompts Capabilities

**Decision**: Use `@clack/prompts` as the wizard framework. It provides all required capabilities.

**Rationale**: Key capabilities mapped to Guardian requirements:
- **Conditional prompts**: `group()` receives `results` parameter with all prior answers — enables dynamic flows (e.g., framework options filtered by language)
- **Defaults**: `select()` supports `initialValue`, `multiselect()` supports `initialValues` — directly supports FR-046 (recommended defaults per step)
- **Multi-select**: `multiselect()` and `groupMultiselect()` with `required`, `hint`, `disabled` options
- **Validation**: `text()` accepts `validate` function returning error message or void
- **Cancel handling**: `isCancel()` guard per prompt + `onCancel` callback in `group()` — enables clean Ctrl+C handling for FR-006
- **UX utilities**: `intro()`/`outro()`, `spinner()` for generation progress, `note()` for summary

**Alternatives Considered**:
- Inquirer.js: Heavier, older API, no built-in `group()` for wizard flows
- Prompts (terkelg): Less polished UI, no flow management
- Enquirer: Maintenance stalled since 2023

## 3. Atomic File Generation

**Decision**: Staging directory pattern with SIGINT handler cleanup.

**Rationale**: Render all files to a temp directory within the target filesystem (`.guardian-tmp-<uuid>/`), resolve conflicts via per-file prompts, then `fs.renameSync()` approved files to final locations. Same-filesystem ensures `rename()` is atomic (POSIX `rename(2)`). Register SIGINT/SIGTERM handlers that `rmSync` the staging directory. Satisfies FR-006 (no partial files on cancel).

Steps:
1. `fs.mkdtempSync(path.join(targetDir, '.guardian-tmp-'))`
2. Render all templates to staging directory
3. Per-file conflict resolution (FR-028) — build approved move list
4. `fs.renameSync()` each approved file from staging to target
5. SIGINT handler cleans staging dir; try/catch wraps entire flow

**Alternatives Considered**:
- In-memory buffer then batch write: No true atomicity between file writes
- Git-based rollback: Too heavyweight, assumes git initialized
- Transaction log pattern: More complex with no benefit over staging

## 4. Programmatic CI Secret Injection

**Decision**: Use platform CLI tools (gh, glab, az) where available; REST API for Bitbucket. Graceful fallback to GUARDIAN_SETUP.md on failure.

**Rationale**:
- **GitHub**: `gh secret set <NAME> --body "$token"` — requires `gh` authenticated
- **GitLab**: `glab variable set <NAME> --masked --value "$token"` — or REST API `POST /projects/:id/variables`
- **Azure DevOps**: `az pipelines variable create --name <NAME> --value "$token" --secret true`
- **Bitbucket**: REST API only — `POST /2.0/repositories/$WORKSPACE/$REPO/pipelines_config/variables/` with `secured: true`

Pattern: Detect available CLI tools → prompt for tokens → attempt injection → on failure, add exact command to GUARDIAN_SETUP.md as a manual step.

**Alternatives Considered**:
- Always manual: Contradicts FR-043/FR-044
- Direct REST API for all: More code, requires OAuth handling per platform
- External secret managers (Vault, OIDC): Too complex for initial setup

## 5. Branch Protection Automation

**Decision**: Platform-specific CLI/API calls. GitHub fully automatable (rulesets preferred, branch protection as fallback). Others via REST API or CLI.

**Rationale**:
- **GitHub**: `gh api -X PUT /repos/{owner}/{repo}/branches/main/protection` or newer Rulesets API (`POST /repos/{owner}/{repo}/rulesets`). Rulesets recommended for new projects but require Team/Enterprise plans; branch protection works on Free plans — support both.
- **GitLab**: REST API for protected branches (`POST /api/v4/projects/:id/protected_branches`) and approval rules
- **Azure DevOps**: `az repos policy approver-count create` and `az repos policy build create`
- **Bitbucket**: REST API for branch restrictions (`POST /2.0/repositories/.../branch-restrictions` with `kind: require_passing_builds_to_merge`)

Same graceful fallback pattern: attempt automation, document failures in GUARDIAN_SETUP.md.

**Alternatives Considered**:
- Terraform/Pulumi providers: Massive dependency for a single setup operation
- Generate-only scripts: Contradicts FR-013 and FR-043

## 6. AI Assistant Skill/Command File Formats

**Decision**: Generate all three formats with format-specific EJS templates sharing the same data context.

**Rationale**:

### Claude Code — `.claude/commands/*.md`
- YAML frontmatter (`---`) with fields: `description`, `allowed-tools`, `model`, `argument-hint`
- Markdown body with instructions; `$ARGUMENTS` for user input
- Invoked via `/skill-name` in Claude Code
- Full interactivity: tool use, file reads, bash commands

### Cursor — `.cursor/rules/*.mdc`
- YAML frontmatter with: `description`, `globs`, `alwaysApply`
- Rule types: Always (`alwaysApply: true`), Auto-attached (has `globs`), Agent-requested (has `description` only), Manual (no fields)
- **Agent-requested** type is the Cursor equivalent of Claude Code skills — Cursor's agent reads the description and decides when to include
- Use flat `.mdc` files (not folder format, which has known bugs)

### GitHub Copilot — `.github/copilot-instructions.md`
- Plain Markdown, no frontmatter, no interactive commands
- 4,000 char limit for code review features; ~1,000 line practical limit
- No file glob scoping, no external link following
- Skills expressed as procedural sections ("## PR Triage Workflow") — passive guidance, not invocable commands
- Interactivity gap documented in GUARDIAN_SETUP.md per FR-041

**Alternatives Considered**:
- Single intermediate format + transpile: Formats too different; leaky abstraction
- Copilot prompt files (`.github/prompts/*.md`): Too new, not supported in code review yet
- Generate only Claude Code format: Contradicts FR-019/FR-041/FR-042
