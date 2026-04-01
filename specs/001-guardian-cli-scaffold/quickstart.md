# Quickstart: Guardian AI Framework CLI

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31

## Prerequisites

- Node.js v18+
- npm
- git
- macOS or Linux

## Development Setup

```bash
# Clone the repo
git clone <repo-url> guardian-ai-framework
cd guardian-ai-framework

# Install dependencies
npm install

# Run tests
npm test

# Build
npm run build

# Run locally (without publishing)
npx . init
# or
node dist/index.js init
```

## Project Structure

```
guardian-ai-framework/
  src/
    index.ts              # CLI entry point (commander setup)
    wizard/
      index.ts            # Wizard orchestrator
      steps/              # Individual wizard step definitions
        language.ts
        framework.ts
        ci-platform.ts
        static-analysis.ts
        secret-detection.ts
        ai-review.ts
        ai-assistants.ts
        pm-integration.ts
        speckit.ts
        credentials.ts
      defaults.ts         # Recommended defaults per step
      validation.ts       # Input validators
    generator/
      index.ts            # Generation orchestrator
      template-registry.ts # Template metadata and filtering
      renderer.ts         # EJS rendering engine
      staging.ts          # Atomic staging directory management
      conflict.ts         # Per-file conflict resolution (overwrite/skip/diff)
    automation/
      index.ts            # Post-generation automation orchestrator
      secrets.ts          # CI secret injection (gh, glab, az, bitbucket API)
      branch-protection.ts # Branch protection rule setup
      detection.ts        # CLI tool detection (gh, glab, az)
    preflight/
      index.ts            # Pre-flight checks orchestrator
      node-version.ts     # Node.js version check
      permissions.ts      # Directory write permission check
      git.ts              # Git repo detection and init
      monorepo.ts         # Monorepo detection
    utils/
      ejs-helpers.ts      # Template helper functions
      diff.ts             # File diff display
      summary.ts          # Post-generation summary formatter
  templates/              # EJS templates (see template-schema.md)
  tests/
    unit/
      wizard/
      generator/
      automation/
      preflight/
    integration/
      scenarios/          # End-to-end wizard scenarios
    fixtures/             # Test fixture configs and expected outputs
    snapshot/             # Snapshot tests for generated file content
```

## Key Development Commands

```bash
# Run the wizard in dev mode
npm run dev -- init

# Run unit tests
npm test

# Run integration tests (generates real files in temp dirs)
npm run test:integration

# Run snapshot tests (validates generated file content)
npm run test:snapshot

# Lint
npm run lint

# Type check
npm run typecheck

# Build for distribution
npm run build

# Test the built package locally
npm pack && npx ./guardian-ai-*.tgz init
```

## Testing Strategy

### Unit Tests
- Wizard step logic (option filtering, defaults, validation)
- Template registry filtering (applicableWhen predicates)
- Pre-flight checks (mocked filesystem/process)
- Conflict resolution logic

### Integration Tests
- End-to-end wizard scenarios with scripted answers
- Template rendering for each language/CI combination
- Atomic generation (interrupt during generation → verify no partial files)

### Snapshot Tests
- Generated file content for key combinations (e.g., TypeScript + GitHub Actions + ESLint + SonarCloud + CodeRabbit + Claude Code)
- Validates that template changes don't unintentionally alter output
- One snapshot per supported language with default tool selections

### Template Validation Tests
- Syntax validation: every generated config file is parseable (YAML, JSON, TOML)
- Schema validation where schemas exist (e.g., GitHub Actions workflow schema)
- Covers SC-002 (100% syntactic validity)

## Adding a New Language

1. Add language entry to `src/wizard/steps/language.ts`
2. Add framework options to `src/wizard/steps/framework.ts`
3. Add linter/test framework options and defaults
4. Create lint template: `templates/lint/<linter>.ejs`
5. Create test template: `templates/test/<framework>.ejs`
6. Create CI partials: update `templates/partials/ci-steps/_lint.ejs` and `_test.ejs` with new language branches
7. Create pre-commit hook config for the language
8. Create AI instruction templates with language-specific guidance
9. Add snapshot test for the new language
10. Add template validation test entries

## Adding a New Skill

1. Create Claude Code template: `templates/skills/claude/<skill-name>.md.ejs`
2. Create Cursor template: `templates/skills/cursor/<skill-name>.mdc.ejs`
3. Add skill section to Copilot template: `templates/skills/copilot/workflows.md.ejs`
4. Register in template registry with `applicableWhen` predicate
5. Add tests validating the skill content for each AI assistant format
