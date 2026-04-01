# CLI Interface Contract: Guardian AI Framework

**Branch**: `001-guardian-cli-scaffold` | **Date**: 2026-03-31

## Command Schema

### `guardian-ai init`

The primary (and only v1) command. Launches the interactive wizard.

```
guardian-ai init [options]

Options:
  -V, --version    Output the version number
  -h, --help       Display help for command
```

**Invocation**:
```bash
npx guardian-ai init
# or after global install:
guardian-ai init
```

**Exit codes**:
- `0` — Success. All files generated, summary displayed.
- `1` — Error. Pre-flight check failed (Node version, permissions), generation error, or user cancelled.

**Pre-flight checks** (run before wizard starts):
1. Node.js version >= 18 → error message + exit 1
2. Target directory writable → error message + exit 1
3. Git repository detection → offer to initialize if absent
4. Monorepo detection → set `monorepoDetected` flag, warn user

## Wizard Prompt Sequence

Each step displays a recommended default. User presses Enter to accept or selects/types an alternative.

| Step | Prompt Type | Options | Default | Conditional |
|------|------------|---------|---------|-------------|
| 1. Project name | text | free text, validated | directory name | always |
| 2. Language | select | javascript, typescript, python, java, kotlin, go, php, swift, react-native, ruby, dart | typescript | always |
| 3. Framework | select | varies by language | varies by language | always (options filtered) |
| 4. Linter/Formatter | select | varies by language (e.g., eslint-prettier vs biome for JS/TS) | varies by language | always (options filtered) |
| 5. Test framework | select | varies by language (e.g., vitest vs jest for JS/TS) | varies by language | always (options filtered) |
| 6. CI/CD platform | select | github-actions, gitlab-ci, bitbucket-pipelines, azure-devops | github-actions | not shown if monorepo detected |
| 7. Static analysis | multiselect | sonarqube, sonarcloud, semgrep | sonarcloud + semgrep | always |
| 8. Secret detection | select | gitleaks, trufflehog | gitleaks | always |
| 9. AI code review | multiselect | coderabbit, copilot-review, codacy, deepsource, qodana | coderabbit | always |
| 10. AI assistants | multiselect | claude-code, cursor, copilot | claude-code | always |
| 11. PM integration | select | jira, linear, none | none | always |
| 12. Speckit | confirm | yes/no | yes | always |
| 13. Credentials | text (per token) | API tokens for selected tools | skip (Enter) | per selected tool that needs a token |

## Output Contract

### stdout

**During wizard**: @clack/prompts renders prompts and user selections.

**After generation**: Summary displayed via `note()`:
```
 Guardian AI setup complete!

 Created 23 files:
   .github/workflows/ci.yml
   .github/workflows/ai-review.yml
   .eslintrc.js
   ...

 Automated:
   Branch protection configured on main
   SonarCloud token injected into GitHub secrets

 Remaining manual steps (1):
   Create a CodeRabbit account at coderabbit.ai and connect your repo

 See GUARDIAN_SETUP.md for details.
```

### stderr

Error messages for pre-flight failures:
```
 Error: Node.js v18+ required (found v16.14.0)
 Error: No write permission for /path/to/directory
```

### Generated files

All files written to the target project directory. See spec for full directory structure. Files are written atomically via staging directory pattern — on success all files appear; on failure/cancel none are written.
