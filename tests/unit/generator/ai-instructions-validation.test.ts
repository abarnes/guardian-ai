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
  aiAssistants: [AIAssistant.ClaudeCode, AIAssistant.Cursor, AIAssistant.Copilot],
  pmIntegration: null,
  prAutomation: PRAutomationLevel.None,
  prRemediationStrategy: PRRemediationStrategy.Rebase,
  registerPRMonitor: false,
  speckit: false,
  credentials: { sonarToken: null, coderabbitApiKey: null, codacyApiToken: null, deepsourceToken: null, qodanaToken: null, ciAuthAvailable: false },
  monorepoDetected: false,
  gitInitialized: true,
};

describe('AI instructions content-completeness (SC-007)', () => {
  describe('CLAUDE.md', () => {
    it('should reference coding standards for TypeScript', async () => {
      const result = await renderTemplate('ai-instructions/claude-md.ejs', baseConfig);
      expect(result).toContain('TypeScript');
      expect(result).toContain('ESLint');
      expect(result).toContain('Vitest');
      expect(result).toContain('Conventional Commits');
      expect(result.toLowerCase()).toContain('security');
    });

    it('should reference Python standards for Python projects', async () => {
      const pyConfig = { ...baseConfig, language: Language.Python, linter: Linter.Ruff, testFramework: TestFramework.Pytest, framework: Framework.FastAPI };
      const result = await renderTemplate('ai-instructions/claude-md.ejs', pyConfig);
      expect(result).toContain('Ruff');
      expect(result).toContain('type hints');
      expect(result).toContain('pytest');
      expect(result).toContain('Pydantic');
    });

    it('should reference React patterns for React projects', async () => {
      const result = await renderTemplate('ai-instructions/claude-md.ejs', baseConfig);
      expect(result).toContain('functional components');
      expect(result).toContain('hooks');
    });
  });

  describe('Cursor rules', () => {
    it('should generate always-applied project rules', async () => {
      const result = await renderTemplate('ai-instructions/cursor-project.mdc.ejs', baseConfig);
      expect(result).toContain('alwaysApply: true');
      expect(result).toContain('Conventional Commits');
    });

    it('should generate language-scoped rules with globs', async () => {
      const result = await renderTemplate('ai-instructions/cursor-language.mdc.ejs', baseConfig);
      expect(result).toContain('globs:');
      expect(result).toContain('*.ts');
      expect(result).toContain('alwaysApply: false');
    });
  });

  describe('Copilot instructions', () => {
    it('should stay within reasonable size', async () => {
      const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', baseConfig);
      expect(result.length).toBeLessThan(4000);
    });

    it('should include skill workflow sections', async () => {
      const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', baseConfig);
      expect(result).toContain('PR Review');
      expect(result).toContain('PR Triage');
      expect(result).toContain('Test Generation');
    });
  });
});
