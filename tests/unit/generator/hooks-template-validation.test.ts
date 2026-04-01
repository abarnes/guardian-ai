import { describe, it, expect } from 'vitest';
import { renderTemplate } from '../../../src/generator/renderer.js';
import { Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, PRAutomationLevel, PRRemediationStrategy } from '../../../src/types.js';
import type { ProjectConfig } from '../../../src/types.js';

const baseConfig: ProjectConfig = {
  projectName: 'test-project',
  language: Language.TypeScript,
  framework: Framework.React,
  ciPlatform: CIPlatform.GitHubActions,
  linter: Linter.ESLintPrettier,
  testFramework: TestFramework.Vitest,
  staticAnalysis: [StaticAnalysis.SonarCloud],
  secretDetection: SecretDetection.Gitleaks,
  aiReviewTools: [AIReviewTool.CodeRabbit],
  aiAssistants: [AIAssistant.ClaudeCode],
  pmIntegration: null,
  prAutomation: PRAutomationLevel.None,
  prRemediationStrategy: PRRemediationStrategy.Rebase,
  registerPRMonitor: false,
  speckit: false,
  credentials: { sonarToken: null, coderabbitApiKey: null, codacyApiToken: null, deepsourceToken: null, qodanaToken: null, ciAuthAvailable: false },
  monorepoDetected: false,
  gitInitialized: true,
};

describe('Hook template validation', () => {
  it('should render husky pre-commit with lint-staged for ESLint', async () => {
    const result = await renderTemplate('hooks/husky-pre-commit.ejs', baseConfig);
    expect(result).toContain('lint-staged');
    expect(result).toContain('gitleaks');
  });

  it('should render husky pre-commit with biome', async () => {
    const config = { ...baseConfig, linter: Linter.Biome };
    const result = await renderTemplate('hooks/husky-pre-commit.ejs', config);
    expect(result).toContain('biome');
  });

  it('should render valid commitlint JSON', async () => {
    const result = await renderTemplate('hooks/commitlintrc.json.ejs', baseConfig);
    expect(() => JSON.parse(result)).not.toThrow();
    const parsed = JSON.parse(result);
    expect(parsed.extends).toContain('@commitlint/config-conventional');
  });

  it('should render valid lint-staged config', async () => {
    const result = await renderTemplate('hooks/lint-staged.config.js.ejs', baseConfig);
    expect(result).toContain('eslint --fix');
    expect(result).toContain('prettier --write');
  });

  it('should render Python pre-commit config with ruff', async () => {
    const pyConfig = { ...baseConfig, language: Language.Python, linter: Linter.Ruff, testFramework: TestFramework.Pytest, framework: Framework.FastAPI };
    const result = await renderTemplate('hooks/python-pre-commit-config.yaml.ejs', pyConfig);
    expect(result).toContain('ruff');
    expect(result).toContain('gitleaks');
  });
});
