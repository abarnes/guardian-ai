import { describe, it, expect } from 'vitest';
import { renderTemplate } from '../../../src/generator/renderer.js';
import { Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, PMIntegration, PRAutomationLevel, PRRemediationStrategy } from '../../../src/types.js';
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

describe('PM template validation', () => {
  it('should render Jira PR template with ticket reference section', async () => {
    const config = { ...baseConfig, pmIntegration: PMIntegration.Jira };
    const result = await renderTemplate('pm/pr-template-jira.md.ejs', config);
    expect(result).toContain('Jira Ticket');
    expect(result).toContain('PROJECT-XXX');
    expect(result).toContain('Smart Commits');
    expect(result).toContain('<type>/<PROJECT-KEY>');
  });

  it('should render Linear PR template with issue reference section', async () => {
    const config = { ...baseConfig, pmIntegration: PMIntegration.Linear };
    const result = await renderTemplate('pm/pr-template-linear.md.ejs', config);
    expect(result).toContain('Linear Issue');
    expect(result).toContain('TEAM-XXX');
    expect(result).toContain('<type>/<TEAM-PREFIX>');
  });

  it('should render generic PR template without PM-specific content', async () => {
    const result = await renderTemplate('pm/pr-template-generic.md.ejs', baseConfig);
    expect(result).not.toContain('Jira');
    expect(result).not.toContain('Linear');
    expect(result).toContain('Checklist');
  });
});
