import { describe, it, expect } from 'vitest';
import { renderTemplate } from '../../../src/generator/renderer.js';
import { Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, PRAutomationLevel, PRRemediationStrategy } from '../../../src/types.js';
import type { ProjectConfig } from '../../../src/types.js';

const makeConfig = (language: Language, framework: Framework): ProjectConfig => ({
  projectName: 'test-project',
  language,
  framework,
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
  speckit: true,
  credentials: { sonarToken: null, coderabbitApiKey: null, codacyApiToken: null, deepsourceToken: null, qodanaToken: null, ciAuthAvailable: false },
  monorepoDetected: false,
  gitInitialized: true,
});

describe('Speckit constitution validation (FR-047)', () => {
  it('should not be a blank template', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.TypeScript, Framework.React));
    expect(result).not.toContain('[PRINCIPLE_');
    expect(result).not.toContain('[SECTION_');
  });

  it('should contain >= 3 concrete principles for TypeScript', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.TypeScript, Framework.React));
    const principleMatches = result.match(/### [IVX]+\./g);
    expect(principleMatches?.length).toBeGreaterThanOrEqual(3);
    expect(result).toContain('Type Safety');
    expect(result).toContain('Test-First');
  });

  it('should contain Python-specific principles', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.Python, Framework.FastAPI));
    expect(result).toContain('Type Annotations');
    expect(result).toContain('Pydantic');
  });

  it('should contain Go-specific principles', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.Go, Framework.None));
    expect(result).toContain('Error Handling');
    expect(result).toContain('errors.Is');
  });

  it('should contain security principles for web frameworks', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.TypeScript, Framework.React));
    expect(result).toContain('CSRF');
    expect(result).toContain('OWASP');
  });

  it('should include quality gates section', async () => {
    const result = await renderTemplate('speckit/constitution.md.ejs', makeConfig(Language.TypeScript, Framework.React));
    expect(result).toContain('Quality Gates');
    expect(result).toContain('Governance');
  });
});
