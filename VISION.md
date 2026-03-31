# Guardian AI Framework — Vision & Feature Description

## Overview

Guardian AI Framework is a CLI scaffolding tool (npm package) that bootstraps new software projects with a complete, production-grade quality assurance pipeline optimized for AI-assisted development. Think create-react-app, but instead of scaffolding a React app, it scaffolds the quality infrastructure around any project — CI/CD pipelines, static analysis, security scanning, AI code review, linting, testing configs, AI coding instructions, and spec-driven design tooling.

The tool targets PE-backed small software companies that are adopting agentic AI coding workflows and need to ensure that rapidly generated AI code is production-ready — meaning it follows software engineering best practices, is free of security vulnerabilities, and meets all user requirements.

Guardian is scaffolding-only: it generates files and configurations at project creation time, then gets out of the way. Teams own the generated output and evolve it as they see fit.

## Problem Statement

Many tools exist to help developers write code faster with AI — better context management, tool integrations, prompt engineering. But few tools address the core risk: **ensuring AI-generated code is actually production-ready**. Without guardrails, teams ship code that works but has security vulnerabilities, skips best practices, lacks test coverage, and doesn't meet requirements.

The proven solution is a layered quality pipeline:

1. **Linting & formatting** — enforced coding standards
2. **Automated tests** — correctness verification
3. **AI coding instructions** — guiding the AI to produce better code from the start (e.g., CLAUDE.md, Cursor rules, etc.)
4. **CI/CD pipeline checks** — automated gates that must pass before merge
5. **Static analysis & security scanning** — vulnerability detection, code coverage, duplication, secret detection (SonarQube/SonarCloud, Semgrep, Gitleaks)
6. **AI code review** — automated review using tools like CodeRabbit, GitHub Copilot
7. **Human review** — final human pass before merge

Setting all of this up for each new project is time-consuming and error-prone. Guardian automates it.

No existing tool fills this niche. Projen generates project infrastructure but is persistent (not scaffolding-only) and has no AI-specific features. Backstage provides software templates but requires a full platform deployment. Nx and Turborepo scaffold build tooling but not quality pipelines. GitHub template repos are static and single-language. None of these include AI code review configuration, AI coding instructions, or spec-driven design tooling.

## Target Users

- **Primary**: PE-backed small software companies getting started with agentic AI coding
- **Secondary**: Any development team that wants a production-ready quality pipeline from day one
- **Future**: Open-source community (internal-first, open-source later)

## CLI Experience

Guardian uses an interactive wizard for project setup:

```
npx guardian-ai init
```

The wizard walks the user through:

1. **Project name & directory**
2. **Language/framework selection** (with sub-options for frameworks)
3. **CI/CD platform selection**
4. **Static analysis & security scanning setup** (SonarQube, SonarCloud, and/or Semgrep; secret detection)
5. **AI code review tool selection**
6. **AI coding assistants in use** (Claude Code, Cursor, Copilot)
7. **Project management integration** (Jira, Linear, or none)
8. **Spec-driven design tooling** (speckit)

After the wizard completes, Guardian generates all configuration files into the project directory and provides a summary of what was created and any manual steps required (e.g., adding API keys, connecting to SonarCloud).

### Technical Architecture

Guardian is built as a standalone Node.js/TypeScript CLI using:

- **`@clack/prompts`** — modern, beautiful terminal UI for the interactive wizard
- **EJS** — template rendering for generating config files with variable substitution
- **`commander`** — CLI argument parsing
- **`picocolors`** — terminal colors
- **`fs-extra`** — extended file operations

## Supported Languages & Frameworks

Guardian provides language-specific linting, formatting, and testing configurations for:

| Language | Linter/Formatter | Test Framework | Frameworks |
|----------|------------------|----------------|------------|
| JavaScript | ESLint + Prettier (or Biome) | Vitest (or Jest) | React, Angular, Vue, Express |
| TypeScript | ESLint + Prettier (or Biome) | Vitest (or Jest) | React, Angular, Next.js, NestJS |
| Python | Ruff (lint + format), pyright (type checking) | pytest | Django, FastAPI, Flask |
| Java | Checkstyle, Error Prone, Spotless (format) | JUnit 5 | Spring Boot |
| Kotlin | ktlint, detekt | JUnit 5, Kotest | Spring Boot, Android |
| Go | golangci-lint, gofmt | go test | Standard library |
| PHP | PHP-CS-Fixer (or Pint for Laravel), PHPStan | PHPUnit (or Pest) | Laravel, Symfony |
| C# / .NET | dotnet format, Roslyn analyzers | xUnit, NUnit | ASP.NET Core, Blazor |
| Swift | SwiftLint, SwiftFormat | XCTest, Swift Testing | iOS (UIKit, SwiftUI) |
| React Native | ESLint + Prettier (or Biome) | Jest, Detox | React Native CLI, Expo |
| Ruby | RuboCop | RSpec, Minitest | Rails |
| Dart | dart analyze, dart format | flutter test | Flutter |

Notes on tool choices:
- **Biome** is offered as an alternative to ESLint + Prettier for JS/TS projects. It is a single Rust-based tool that handles both linting and formatting, dramatically faster, but has a smaller rule/plugin ecosystem. The wizard lets users choose.
- **Vitest** is the default recommendation for new JS/TS projects (Jest-compatible API, native ESM/TypeScript support, faster). Jest remains available for teams that prefer it.
- **Ruff** has unified Python linting and formatting, replacing Flake8, isort, Black, and others. **pyright** is added for type checking (Ruff does not do type checking).
- **Error Prone** (Google) is added for Java alongside Checkstyle — it catches bugs at compile time. **Spotless** replaces SpotBugs for formatting.
- **PHP-CS-Fixer** is preferred over PHP_CodeSniffer for better auto-fixing. **Pint** (Laravel's wrapper) is used for Laravel projects. **Pest** is offered as a modern testing alternative to PHPUnit.
- **SwiftFormat** is paired with SwiftLint. **Swift Testing** (Apple, WWDC 2024) is offered alongside XCTest for new projects.

## CI/CD Platform Support

Guardian generates pipeline configurations for:

- **GitHub Actions** — `.github/workflows/`
- **GitLab CI** — `.gitlab-ci.yml`
- **Bitbucket Pipelines** — `bitbucket-pipelines.yml`
- **Azure DevOps** — `azure-pipelines.yml`

Each generated pipeline includes:

1. **Build step** — compile/build the project
2. **Lint step** — run language-specific linters
3. **Test step** — run automated tests with coverage reporting
4. **Static analysis step** — SonarQube/SonarCloud scan and/or Semgrep scan
5. **Secret detection step** — Gitleaks or TruffleHog scan
6. **AI code review step** — trigger AI review on pull requests
7. **Branch protection rules** — documentation/scripts for requiring all checks to pass before merge

## Pre-Commit Hooks

Guardian configures local pre-commit hooks to catch issues before code is pushed, providing faster feedback than CI-only checks:

- **Linting & formatting** — runs language-specific linters/formatters on staged files only (fast)
- **Secret detection** — Gitleaks scan on staged changes to prevent accidental secret commits
- **Conventional commits** — enforces commit message format (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `test:`, etc.) via commitlint

Implementation varies by language:
- **JS/TS projects**: Husky + lint-staged + commitlint
- **Python projects**: pre-commit framework + commitizen/commitlint
- **Other languages**: Language-appropriate git hook tooling or a lightweight shell-based hook

## Cross-Editor Configuration

Guardian always generates an **`.editorconfig`** file for cross-editor consistency:

- Indent style (spaces vs tabs) and size, matched to language conventions
- Line endings (LF)
- Charset (UTF-8)
- Trailing whitespace trimming
- Final newline insertion

This ensures consistent formatting regardless of which editor or IDE team members use.

## Static Analysis & Security Scanning

Guardian configures a layered security and quality scanning pipeline. Users choose which tools to include:

### SonarQube (Self-hosted via Docker)

- Generates `docker-compose.yml` with SonarQube server and PostgreSQL database
- Generates `sonar-project.properties` configured for the selected language
- Configures CI pipeline to run SonarQube scanner and report results
- Includes quality gate configuration (code coverage thresholds, duplicate code limits, security hotspot requirements)
- Best for: teams wanting full control, offline capability, and comprehensive code quality metrics

### SonarCloud (Hosted)

- Generates `sonar-project.properties` for SonarCloud
- Configures CI pipeline to push analysis to SonarCloud
- Provides setup instructions for connecting the SonarCloud project
- Includes quality gate configuration
- Best for: teams wanting zero infrastructure, free for open-source projects

### Semgrep (Lightweight Security Scanning)

- Generates `.semgrep.yml` with language-appropriate security rules
- Configures CI pipeline to run `semgrep ci` with auto and community rule packs
- Custom YAML-based rule authoring is easy for enforcing internal coding standards
- No server required — pure CLI tool
- Best for: custom security rules, fast scans, lightweight alternative or complement to SonarQube

### Secret Detection (Always Included)

Secret detection is configured by default in every Guardian project:

- **Gitleaks** — scans git history and staged changes for accidentally committed secrets (API keys, passwords, tokens)
- Generates `.gitleaks.toml` configuration
- Runs as a CI pipeline step and optionally as a pre-commit hook
- Alternative: **TruffleHog** for teams that prefer it

## AI Code Review

Guardian configures one or more AI code review tools to run on pull requests:

- **CodeRabbit** — best-in-class AI-native review quality; conversational PR comments; config via `.coderabbit.yaml`. Supports GitHub, GitLab, Bitbucket. Free for open-source.
- **GitHub Copilot Code Review** — zero-friction for GitHub teams; assign "Copilot" as a PR reviewer; config via `.github/copilot-review-instructions.md`. GitHub-only, requires Copilot subscription.
- **Codacy** — combines traditional static analysis with AI suggestions; 40+ languages; config via `.codacy.yml`. Free for open-source.
- **DeepSource** — fast analysis with auto-fix capabilities; config via `.deepsource.toml`. Free tier for small teams.
- **Qodana (JetBrains)** — brings IntelliJ inspections to CI; strong for JVM languages; config via `qodana.yaml`. Free community tier.

Users select which tool(s) to enable during the wizard. Guardian generates the appropriate configuration files and CI pipeline steps.

Note: Amazon CodeGuru Reviewer has been deprecated by AWS and is not included.

## AI Coding Instructions

Guardian generates project-level configuration files for all major AI coding assistants. During the wizard, users select which AI assistants their team uses, and Guardian generates the appropriate instruction files.

### Claude Code
- **`CLAUDE.md`** — project-level instructions including coding conventions, testing requirements, security guidelines, PR/commit conventions, and language-specific best practices
- **`.claude/commands/*.md`** — custom slash commands for common workflows: code review, security review, test generation, PR creation with quality checks
- **`.claude/settings.json`** — project-level settings and permissions

### Cursor
- **`.cursor/rules/*.mdc`** — glob-scoped rules with YAML frontmatter (current format). Generates language-specific, framework-specific, and project-wide rules. Supports auto-attached rules (triggered by file patterns), always-applied rules, and agent-requested rules.

### GitHub Copilot
- **`.github/copilot-instructions.md`** — repository-level custom instructions for Copilot Chat and code completions

All generated instruction files contain consistent guidance tailored to the selected language and framework: coding standards, testing patterns, security rules, commit conventions, and branch naming.

## Spec-Driven Design

Guardian installs and configures **speckit** for spec-driven development:

- Initializes speckit in the project (`.specify/` directory)
- Configures speckit commands (`.claude/commands/speckit.*.md`)
- Sets up the constitution template with project-appropriate principles
- Enables spec → plan → tasks → implementation workflow

## Project Management Integration

Guardian optionally configures integration with project management tools:

### Jira

- Claude Code skills for creating, updating, and transitioning Jira tickets via API
- CI pipeline integration to link commits/PRs to Jira issues
- PR template with Jira ticket reference section
- Branch naming convention: `<type>/<PROJECT-KEY>-<number>-<description>`
- Smart commit support (`PROJ-123 #comment`, `#time`, `#transition`)

### Linear

- Claude Code skills for creating, updating, and transitioning Linear issues via API
- PR template with Linear issue reference section
- Branch naming convention: `<type>/<TEAM-PREFIX>-<number>-<description>`
- Linear's native GitHub integration handles automatic state transitions (no CI workflow needed)

## Generated Project Structure

After running `guardian-ai init`, a project will contain (varies by selections):

```
my-project/
├── .github/workflows/            # or equivalent CI config
│   ├── ci.yml                    # Main CI pipeline (lint, test, build, static analysis)
│   ├── ai-review.yml             # AI code review on PRs
│   └── secret-scan.yml           # Gitleaks secret detection
├── .github/
│   ├── pull_request_template.md  # PR template with PM tool references
│   └── copilot-instructions.md   # Copilot instructions (if selected)
├── .claude/
│   ├── commands/                 # Custom skills
│   │   ├── review.md
│   │   ├── security-check.md
│   │   └── speckit.*.md
│   └── settings.json
├── .cursor/rules/                # Cursor rules (if selected)
│   ├── project.mdc
│   └── <language>.mdc
├── CLAUDE.md                     # Claude Code instructions
├── .specify/                     # Speckit configuration
├── .coderabbit.yaml              # AI review config (if CodeRabbit selected)
├── .deepsource.toml              # DeepSource config (if selected)
├── .codacy.yml                   # Codacy config (if selected)
├── qodana.yaml                   # Qodana config (if selected)
├── sonar-project.properties      # SonarQube/Cloud config (if selected)
├── docker-compose.sonar.yml      # SonarQube Docker (if SonarQube selected)
├── .semgrep.yml                  # Semgrep rules (if selected)
├── .gitleaks.toml                # Gitleaks secret detection config
├── .editorconfig                 # Cross-editor consistency
├── .husky/                       # Pre-commit hooks (JS/TS; varies by language)
│   ├── pre-commit                # Lint-staged runner
│   └── commit-msg                # Commitlint enforcement
├── .commitlintrc.json            # Conventional commit rules
├── .eslintrc.js / biome.json     # Language-specific linting (varies)
├── .prettierrc                   # Formatting config (if ESLint+Prettier selected)
├── vitest.config.ts              # Test config (varies by language)
└── GUARDIAN_SETUP.md             # Post-setup instructions & manual steps
```

## Post-Setup Instructions

Guardian generates a `GUARDIAN_SETUP.md` file documenting:

- What was configured and why
- Manual steps required (API keys, SonarCloud project setup, branch protection rules, AI tool account setup)
- How each quality gate works
- How to customize or disable specific checks
- Links to documentation for each configured tool

## Distribution

- Published as an npm package: `guardian-ai`
- Invoked via `npx guardian-ai init` (no global install required)
- Built with Node.js/TypeScript
- No runtime dependencies on the target project — Guardian generates plain config files

## Non-Goals

- Guardian does NOT run as a daemon or background service
- Guardian does NOT enforce ongoing compliance — it's scaffolding only
- Guardian does NOT generate application code — only quality infrastructure/config files
- Guardian does NOT scaffold application infrastructure (Dockerfiles, Terraform, Kubernetes manifests, cloud configs, etc.)
- Guardian does NOT manage deployments, hosting, or infrastructure
- Guardian does NOT replace any of the tools it configures — it sets them up
