# Guardian AI

**Bootstrap a production-grade quality pipeline for your AI-assisted development workflow in under 5 minutes.**

Guardian AI is a CLI tool that scaffolds the quality infrastructure your team needs when adopting AI coding assistants like Claude Code, Cursor, and GitHub Copilot. Instead of spending days configuring linters, CI pipelines, security scanners, and code review tools, run one command and get it all — configured for your language, framework, and toolchain.

```bash
npx guardian-ai init
```

## Why Guardian AI?

AI coding assistants make your team faster. But faster doesn't mean safer. Without guardrails, AI-generated code ships with security vulnerabilities, skips testing conventions, ignores coding standards, and drifts from requirements.

Guardian sets up a layered quality pipeline that catches problems at every stage:

1. **AI coding instructions** — Guide AI assistants to produce better code from the start (CLAUDE.md, Cursor rules, Copilot instructions)
2. **AI workflow skills** — Interactive skills for PR review, triage, security audits, test generation, and ticket management
3. **Pre-commit hooks** — Lint, format, scan for secrets, and enforce conventional commits before code is pushed
4. **CI/CD pipeline** — Automated build, lint, test, static analysis, secret detection, and AI code review on every PR
5. **Static analysis & security** — SonarQube/SonarCloud, Semgrep, and Gitleaks configured out of the box
6. **AI code review** — CodeRabbit, Copilot Code Review, Codacy, DeepSource, or Qodana on every pull request
7. **Human review** — Branch protection rules enforced, PR templates with checklists

Guardian generates all of this as plain config files, then gets out of the way. Your team owns the output.

## Quick Start

### Requirements

- Node.js 18+
- git
- macOS or Linux

### Run It

```bash
npx guardian-ai init
```

The interactive wizard walks you through:

| Step | What you choose | Default |
|------|----------------|---------|
| Language | TypeScript, Python, Java, Go, + 7 more | TypeScript |
| Framework | React, FastAPI, Spring Boot, Rails, etc. | Varies by language |
| Linter | ESLint+Prettier vs Biome, Ruff, etc. | Best for your language |
| Test framework | Vitest, Jest, pytest, JUnit 5, etc. | Best for your language |
| CI/CD platform | GitHub Actions, GitLab CI, Bitbucket, Azure DevOps | GitHub Actions |
| Static analysis | SonarCloud, SonarQube, Semgrep | SonarCloud + Semgrep |
| Secret detection | Gitleaks or TruffleHog | Gitleaks |
| AI code review | CodeRabbit, Copilot, Codacy, DeepSource, Qodana | CodeRabbit |
| AI assistants | Claude Code, Cursor, Copilot | Claude Code |
| PM integration | Jira, Linear, or none | None |
| Spec-driven design | speckit for spec-to-implementation workflow | Yes |
| API tokens | Paste tokens for auto-configuration | Skip with Enter |

Every step shows a recommended default — press Enter to accept and move through quickly.

### What Gets Generated

After the wizard, your project directory contains (varies by selections):

```
your-project/
  .editorconfig                    # Cross-editor consistency
  .gitleaks.toml                   # Secret detection config
  sonar-project.properties         # SonarCloud/SonarQube config
  .semgrep.yml                     # Custom security rules
  .coderabbit.yaml                 # AI code review config
  .github/workflows/ci.yml         # CI pipeline (or GitLab/Bitbucket/Azure equivalent)
  .github/pull_request_template.md # PR template with checklist
  .eslintrc.js / biome.json        # Linter config (varies by language)
  vitest.config.ts / pytest.ini    # Test config (varies by language)
  .husky/                          # Pre-commit hooks (JS/TS)
  .commitlintrc.json               # Conventional commit rules
  CLAUDE.md                        # Claude Code instructions
  .claude/commands/                 # Interactive skills (PR review, triage, etc.)
  .cursor/rules/                   # Cursor rules + skills
  .github/copilot-instructions.md  # Copilot instructions
  .specify/memory/constitution.md  # speckit constitution with best practices
  GUARDIAN_SETUP.md                # Remaining manual steps (if any)
```

### Post-Setup

Guardian automates as much as possible during the wizard:

- **API tokens** you provide are injected directly into your CI secrets (via `gh`, `glab`, or `az` CLI)
- **Branch protection** is configured automatically on GitHub (rulesets or branch protection rules)

Check `GUARDIAN_SETUP.md` for any remaining steps — typically just creating accounts on external services you haven't signed up for yet.

## Supported Languages

| Language | Linter/Formatter | Test Framework | Frameworks |
|----------|-----------------|----------------|------------|
| TypeScript | ESLint+Prettier or Biome | Vitest or Jest | React, Next.js, Angular, NestJS, Express, Vue |
| JavaScript | ESLint+Prettier or Biome | Vitest or Jest | React, Angular, Vue, Express |
| Python | Ruff + pyright | pytest | Django, FastAPI, Flask |
| Java | Checkstyle + Error Prone + Spotless | JUnit 5 | Spring Boot |
| Kotlin | ktlint + detekt | JUnit 5 or Kotest | Spring Boot, Android |
| Go | golangci-lint + gofmt | go test | Standard library |
| PHP | PHP-CS-Fixer or Pint + PHPStan | PHPUnit or Pest | Laravel, Symfony |
| Swift | SwiftLint + SwiftFormat | XCTest or Swift Testing | SwiftUI, UIKit |
| React Native | ESLint+Prettier or Biome | Jest or Detox | Expo, React Native CLI |
| Ruby | RuboCop | RSpec or Minitest | Rails |
| Dart | dart analyze + dart format | flutter test | Flutter |

## AI Assistant Skills

Guardian generates interactive workflow skills for your AI coding assistants — not just static rules, but tools your assistant can use:

| Skill | What it does |
|-------|-------------|
| **PR Review** | Read a PR's changes and provide structured review feedback against your project's standards |
| **PR Triage** | Pull the current PR's status — failed checks, review comments, merge conflicts — and guide you through fixing each |
| **Security Review** | Audit changed files for OWASP vulnerabilities specific to your language and framework |
| **Test Generation** | Generate tests following your project's test framework, conventions, and coverage expectations |
| **Feature Validation** | Use Playwright to validate a feature implementation against acceptance criteria |
| **Ticket Management** | Create, update, and transition Jira or Linear issues without leaving your editor |

Skills are generated in each assistant's native format:
- **Claude Code**: Interactive `.claude/commands/*.md` with tool access
- **Cursor**: Agent-requested `.cursor/rules/*.mdc` files
- **Copilot**: Passive workflow guidance in `.github/copilot-instructions.md`

## Re-Running Guardian

Already have a project and want to add more tools? Run `guardian-ai init` again:

```bash
npx guardian-ai init
```

Guardian detects existing files and prompts you per conflict — overwrite, skip, or view a diff before deciding. It never silently overwrites your customizations.

## Monorepo Support

Running inside a monorepo package? Guardian detects this automatically, scaffolds quality configs for the individual package, and skips CI pipeline generation (since monorepos typically have a root-level CI config). A note is added to `GUARDIAN_SETUP.md` for integrating into your root pipeline.

## Development

### Build from source

```bash
git clone <repo-url>
cd guardian-ai-framework
npm install
npm run build
```

### Run locally without publishing

```bash
npm run dev -- init
```

### Run tests

```bash
npm test           # All tests
npm run typecheck  # TypeScript type checking
npm run lint       # ESLint
```

### Project structure

```
src/
  index.ts           # CLI entry point
  types.ts           # Shared type definitions
  wizard/            # Interactive wizard (13 steps)
  generator/         # Template engine, staging, conflict resolution
  automation/        # CI secret injection, branch protection
  preflight/         # Node version, permissions, git, monorepo checks
  utils/             # Helpers (diff, summary, EJS)
templates/           # 73 EJS templates for all generated configs
tests/               # 68 tests across 10 suites
```

### Adding a new language

1. Add enum value to `src/types.ts`
2. Add framework/linter/test options to `src/wizard/steps/` and `src/wizard/defaults.ts`
3. Create lint/test templates in `templates/lint/` and `templates/test/`
4. Register templates in `src/generator/templates/language.ts`
5. Add template validation test

### Adding a new skill

1. Create Claude Code template in `templates/skills/claude/`
2. Create Cursor template in `templates/skills/cursor/`
3. Add workflow section to `templates/partials/copilot/_skill-workflows.ejs`
4. Register in `src/generator/templates/skills.ts`

## What Guardian Does NOT Do

- Generate application code — only quality infrastructure
- Run as a daemon or background service
- Enforce ongoing compliance — it's scaffolding only
- Scaffold infrastructure (Docker, Terraform, K8s)
- Manage deployments or hosting
- Collect telemetry or usage data

## License

MIT
