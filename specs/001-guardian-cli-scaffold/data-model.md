# Data Model: Guardian AI Framework CLI

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31

## Entities

### ProjectConfig

The central data object representing all user selections from the wizard. Drives template rendering.

**Fields**:
- `projectName`: string — Name of the project / target directory
- `language`: enum — Selected language (javascript, typescript, python, java, kotlin, go, php, swift, react-native, ruby, dart)
- `framework`: string | null — Selected framework within language (e.g., react, angular, django, fastapi); null if language has no framework options
- `ciPlatform`: enum — CI/CD platform (github-actions, gitlab-ci, bitbucket-pipelines, azure-devops)
- `linter`: enum — Linting/formatting tool choice, language-dependent (e.g., eslint-prettier, biome, ruff, golangci-lint)
- `testFramework`: enum — Testing framework, language-dependent (e.g., vitest, jest, pytest, junit5)
- `staticAnalysis`: array — Selected static analysis tools (sonarqube, sonarcloud, semgrep); can be multiple
- `secretDetection`: enum — Secret detection tool (gitleaks, trufflehog); defaults to gitleaks
- `aiReviewTools`: array — Selected AI code review tools (coderabbit, copilot-review, codacy, deepsource, qodana)
- `aiAssistants`: array — Selected AI coding assistants (claude-code, cursor, copilot)
- `pmIntegration`: enum | null — Project management tool (jira, linear, null)
- `speckit`: boolean — Whether to initialize speckit
- `credentials`: CredentialSet — Collected API tokens/keys (see below)
- `monorepoDetected`: boolean — Whether Guardian detected a monorepo context
- `gitInitialized`: boolean — Whether the target directory has a git repo

**Uniqueness**: One ProjectConfig per wizard run.

**Lifecycle**: Created during wizard → used for template rendering → discarded after generation (not persisted).

### CredentialSet

API tokens and keys collected during the wizard for automated injection.

**Fields**:
- `sonarToken`: string | null — SonarQube/SonarCloud token
- `coderabbitApiKey`: string | null — CodeRabbit API key
- `codacyApiToken`: string | null — Codacy project API token
- `deepsourceToken`: string | null — DeepSource DSN
- `qodanaToken`: string | null — Qodana project token
- `ciAuthAvailable`: boolean — Whether the CI platform CLI (gh, glab, az) is authenticated and can inject secrets

**Lifecycle**: Collected during wizard → injected into CI secrets → not persisted to disk.

### TemplateDefinition

Metadata about a single template file that Guardian can render.

**Fields**:
- `id`: string — Unique template identifier (e.g., `ci/github-actions`, `lint/eslint`, `skill/pr-triage`)
- `sourceFile`: string — Path to the EJS template file relative to templates root
- `outputPath`: string — Target output path relative to project root (may contain variables like `{language}`)
- `category`: enum — Template category (ci, lint, test, static-analysis, secret-detection, ai-review, ai-instructions, skill, hooks, editor, pm-integration, speckit, setup)
- `applicableWhen`: function — Predicate on ProjectConfig that determines if this template should be rendered
- `conflictBehavior`: enum — How to handle existing files (prompt, skip, always-overwrite); default is prompt

**Uniqueness**: One TemplateDefinition per template file. Many templates may produce output for a single wizard run.

**Lifecycle**: Loaded at startup from the template registry → filtered by `applicableWhen` against ProjectConfig → rendered to staging.

### GeneratedArtifact

A concrete file produced by rendering a template with the ProjectConfig context.

**Fields**:
- `templateId`: string — Reference to the TemplateDefinition that produced this artifact
- `outputPath`: string — Resolved absolute path in the target directory
- `content`: string — Rendered file content
- `conflictStatus`: enum — Resolution status (no-conflict, overwrite, skip, pending)
- `isSkill`: boolean — Whether this artifact is an interactive skill vs a static config

**Lifecycle**: Created during rendering → conflict-resolved → written to disk (or skipped) → discarded.

### WizardStep

Configuration for a single wizard prompt/step.

**Fields**:
- `id`: string — Step identifier (e.g., `language`, `framework`, `ci-platform`)
- `promptType`: enum — Type of prompt (select, multiselect, text, confirm)
- `message`: string — Display message for the user
- `options`: function — Returns available options, may depend on prior answers
- `defaultValue`: function — Returns the recommended default for this step
- `visibleWhen`: function — Predicate on prior answers; determines if this step is shown
- `validate`: function | null — Validation function for text inputs

**Lifecycle**: Defined at build time → instantiated per wizard run → resolved to user answers.

## Relationships

```
WizardStep[] --produces--> ProjectConfig
ProjectConfig --filters--> TemplateDefinition[] (via applicableWhen)
ProjectConfig --renders--> TemplateDefinition[] --produces--> GeneratedArtifact[]
ProjectConfig.credentials --injected-into--> CI platform secrets
GeneratedArtifact[] --written-to--> target project directory
```

## State Transitions

### Wizard Flow
```
NOT_STARTED → COLLECTING (wizard prompts active)
COLLECTING → CANCELLED (Ctrl+C → cleanup staging dir)
COLLECTING → RENDERING (all prompts answered)
RENDERING → CONFLICT_RESOLUTION (existing files detected)
CONFLICT_RESOLUTION → WRITING (all conflicts resolved)
RENDERING → WRITING (no conflicts)
WRITING → AUTOMATING (injecting secrets, configuring branch protection)
AUTOMATING → COMPLETE (summary displayed)
WRITING → COMPLETE (no automation needed)
Any state → FAILED (unrecoverable error → cleanup staging dir)
```

### File Conflict Resolution (per file)
```
DETECTED → PROMPTED (user asked overwrite/skip/diff)
PROMPTED → OVERWRITE (user chose overwrite)
PROMPTED → SKIP (user chose skip)
PROMPTED → DIFF_VIEW → PROMPTED (user views diff, re-prompted)
```
