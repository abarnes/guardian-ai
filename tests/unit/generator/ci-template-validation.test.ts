import { describe, it, expect } from 'vitest';
import { renderTemplate } from '../../../src/generator/renderer.js';
import { Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, PRAutomationLevel, PRRemediationStrategy } from '../../../src/types.js';
import type { ProjectConfig } from '../../../src/types.js';
import { parse as parseYAML } from 'yaml';

const baseConfig: ProjectConfig = {
  projectName: 'test-project',
  language: Language.TypeScript,
  framework: Framework.React,
  ciPlatform: CIPlatform.GitHubActions,
  linter: Linter.ESLintPrettier,
  testFramework: TestFramework.Vitest,
  staticAnalysis: [StaticAnalysis.SonarCloud, StaticAnalysis.Semgrep],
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

describe('CI template validation (SC-002)', () => {
  it('should render valid GitHub Actions YAML', async () => {
    const result = await renderTemplate('ci/github-actions.yml.ejs', baseConfig);
    expect(() => parseYAML(result)).not.toThrow();
    expect(result).toContain('name:');
    expect(result).toContain('on:');
  });

  it('should render valid GitLab CI YAML', async () => {
    const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
    const result = await renderTemplate('ci/gitlab-ci.yml.ejs', config);
    expect(() => parseYAML(result)).not.toThrow();
    expect(result).toContain('stages:');
  });

  it('should render valid Bitbucket Pipelines YAML', async () => {
    const config = { ...baseConfig, ciPlatform: CIPlatform.BitbucketPipelines };
    const result = await renderTemplate('ci/bitbucket-pipelines.yml.ejs', config);
    expect(() => parseYAML(result)).not.toThrow();
    expect(result).toContain('pipelines:');
  });

  it('should render valid Azure Pipelines YAML', async () => {
    const config = { ...baseConfig, ciPlatform: CIPlatform.AzureDevOps };
    const result = await renderTemplate('ci/azure-pipelines.yml.ejs', config);
    expect(() => parseYAML(result)).not.toThrow();
    expect(result).toContain('stages:');
  });

  it('should include sonar step when SonarCloud selected', async () => {
    const result = await renderTemplate('ci/github-actions.yml.ejs', baseConfig);
    expect(result.toLowerCase()).toContain('sonar');
  });

  it('should include secret scan step', async () => {
    const result = await renderTemplate('ci/github-actions.yml.ejs', baseConfig);
    expect(result.toLowerCase()).toContain('gitleaks');
  });

  it('should render Python CI correctly', async () => {
    const pyConfig = { ...baseConfig, language: Language.Python, linter: Linter.Ruff, testFramework: TestFramework.Pytest, framework: Framework.FastAPI };
    const result = await renderTemplate('ci/github-actions.yml.ejs', pyConfig);
    expect(() => parseYAML(result)).not.toThrow();
    expect(result.toLowerCase()).toContain('python');
  });
});
