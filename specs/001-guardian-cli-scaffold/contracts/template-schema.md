# Template Schema Contract: Guardian AI Framework

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31

## Template Registry

Each template is registered with metadata that determines when it's rendered and where output goes.

```typescript
interface TemplateRegistryEntry {
  id: string;                          // e.g., "ci/github-actions"
  source: string;                      // e.g., "templates/ci/github-actions.yml.ejs"
  output: string;                      // e.g., ".github/workflows/ci.yml"
  category: TemplateCategory;
  applicableWhen: (config: ProjectConfig) => boolean;
}
```

## Template Categories

| Category | Description | Example Output |
|----------|-------------|----------------|
| ci | CI/CD pipeline configs | `.github/workflows/ci.yml` |
| lint | Linter/formatter configs | `.eslintrc.js`, `biome.json`, `ruff.toml` |
| test | Test framework configs | `vitest.config.ts`, `pytest.ini` |
| static-analysis | SonarQube/SonarCloud/Semgrep | `sonar-project.properties`, `.semgrep.yml` |
| secret-detection | Gitleaks/TruffleHog | `.gitleaks.toml` |
| ai-review | AI code review tool configs | `.coderabbit.yaml`, `.deepsource.toml` |
| ai-instructions | Static AI assistant instructions | `CLAUDE.md`, `.cursor/rules/project.mdc` |
| skill | Interactive AI workflow skills | `.claude/commands/pr-triage.md` |
| hooks | Pre-commit hook configs | `.husky/pre-commit`, `.commitlintrc.json` |
| editor | Cross-editor configs | `.editorconfig` |
| pm-integration | PM tool configs and templates | `.github/pull_request_template.md` |
| speckit | Speckit initialization + constitution | `.specify/` directory contents, `.specify/memory/constitution.md` |
| setup | Post-setup guide | `GUARDIAN_SETUP.md` |

## EJS Template Context

Every template receives the full `ProjectConfig` object as its rendering context, plus helper utilities:

```typescript
interface TemplateContext extends ProjectConfig {
  // Helpers
  helpers: {
    indent: (text: string, level: number) => string;
    comment: (text: string, style: 'hash' | 'slash' | 'xml') => string;
    yaml: (obj: object) => string;     // Serialize object to YAML
    json: (obj: object) => string;     // Serialize object to formatted JSON
  };
}
```

## Template Directory Structure

```
templates/
  ci/
    github-actions.yml.ejs
    gitlab-ci.yml.ejs
    bitbucket-pipelines.yml.ejs
    azure-pipelines.yml.ejs
  partials/
    ci-steps/
      _build.ejs
      _lint.ejs
      _test.ejs
      _sonar.ejs
      _semgrep.ejs
      _secret-scan.ejs
      _ai-review.ejs
    hooks/
      _pre-commit.ejs
      _commit-msg.ejs
  lint/
    eslint.js.ejs
    biome.json.ejs
    ruff.toml.ejs
    ... (per language)
  test/
    vitest.config.ts.ejs
    jest.config.js.ejs
    pytest.ini.ejs
    ... (per language)
  static-analysis/
    sonar-project.properties.ejs
    docker-compose.sonar.yml.ejs
    semgrep.yml.ejs
  secret-detection/
    gitleaks.toml.ejs
  ai-review/
    coderabbit.yaml.ejs
    deepsource.toml.ejs
    codacy.yml.ejs
    qodana.yaml.ejs
    copilot-review-instructions.md.ejs
  ai-instructions/
    claude-md.ejs
    cursor-project.mdc.ejs
    cursor-language.mdc.ejs
    copilot-instructions.md.ejs
  skills/
    claude/
      pr-review.md.ejs
      pr-triage.md.ejs
      feature-validation.md.ejs
      security-review.md.ejs
      test-generation.md.ejs
      ticket-management.md.ejs
    cursor/
      pr-review.mdc.ejs
      pr-triage.mdc.ejs
      feature-validation.mdc.ejs
      security-review.mdc.ejs
      test-generation.mdc.ejs
      ticket-management.mdc.ejs
  partials/
    copilot/
      _skill-workflows.ejs    # Partial included by copilot-instructions.md.ejs
  hooks/
    husky-pre-commit.ejs
    husky-commit-msg.ejs
    python-pre-commit-config.yaml.ejs
    commitlintrc.json.ejs
    lint-staged.config.js.ejs
  editor/
    editorconfig.ejs
  pm/
    pr-template-jira.md.ejs
    pr-template-linear.md.ejs
    pr-template-generic.md.ejs
  speckit/
    constitution.md.ejs   # Language/framework-aware constitution with best practices
  setup/
    guardian-setup.md.ejs
```

## Partial Include Convention

- Partials prefixed with `_` (e.g., `_lint.ejs`)
- Included via `<%- include('../partials/ci-steps/_lint', { language, linter }) %>`
- Partials branch on config values internally
- Top-level templates are the "entry points" that compose partials
