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
  aiAssistants: [AIAssistant.ClaudeCode, AIAssistant.Cursor, AIAssistant.Copilot],
  pmIntegration: PMIntegration.Jira,
  prAutomation: PRAutomationLevel.None,
  prRemediationStrategy: PRRemediationStrategy.Rebase,
  registerPRMonitor: false,
  speckit: false,
  credentials: { sonarToken: null, coderabbitApiKey: null, codacyApiToken: null, deepsourceToken: null, qodanaToken: null, ciAuthAvailable: false },
  monorepoDetected: false,
  gitInitialized: true,
};

const SKILL_NAMES = ['pr-review', 'pr-triage', 'feature-validation', 'test-generation', 'ticket-management'];

describe('AI skill cross-assistant consistency (FR-042)', () => {
  for (const skill of SKILL_NAMES) {
    it(`should render Claude Code skill: ${skill}`, async () => {
      const result = await renderTemplate(`skills/claude/${skill}.md.ejs`, baseConfig);
      expect(result).toContain('---'); // YAML frontmatter
      expect(result.length).toBeGreaterThan(50);
    });

    it(`should render Cursor skill: ${skill}`, async () => {
      const result = await renderTemplate(`skills/cursor/${skill}.mdc.ejs`, baseConfig);
      expect(result).toContain('---'); // YAML frontmatter
      expect(result).toContain('description:');
    });
  }

  it('should include all skill workflows in Copilot instructions', async () => {
    const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', baseConfig);
    expect(result).toContain('PR Review');
    expect(result).toContain('PR Triage');
    expect(result).toContain('Feature Validation');
    expect(result).toContain('Test Generation');
    expect(result).toContain('Ticket Management');
  });

  it('should not include ticket management in Copilot when no PM integration', async () => {
    const noPmConfig = { ...baseConfig, pmIntegration: null };
    const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', noPmConfig);
    expect(result).not.toContain('Ticket Management');
  });
});
