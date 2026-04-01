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
  aiAssistants: [AIAssistant.ClaudeCode, AIAssistant.Cursor],
  pmIntegration: PMIntegration.Jira,
  prAutomation: PRAutomationLevel.Full,
  prRemediationStrategy: PRRemediationStrategy.Rebase,
  registerPRMonitor: false,
  speckit: false,
  credentials: { sonarToken: null, coderabbitApiKey: null, codacyApiToken: null, deepsourceToken: null, qodanaToken: null, ciAuthAvailable: false },
  monorepoDetected: false,
  gitInitialized: true,
};

describe('PR automation template validation', () => {
  describe('Claude Code pr-create skill', () => {
    it('should render with YAML frontmatter', async () => {
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', baseConfig);
      expect(result).toContain('---');
      expect(result).toContain('description:');
      expect(result).toContain('allowed-tools:');
    });

    it('should include gh commands for GitHub Actions', async () => {
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', baseConfig);
      expect(result).toContain('gh pr create');
    });

    it('should include glab commands for GitLab CI', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', config);
      expect(result).toContain('glab mr create');
    });

    it('should include az commands for Azure DevOps', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.AzureDevOps };
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', config);
      expect(result).toContain('az repos pr create');
    });

    it('should include Jira ticket linking when PM is Jira', async () => {
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', baseConfig);
      expect(result).toContain('PROJ-123');
      expect(result).toContain('Jira');
    });

    it('should include Linear issue linking when PM is Linear', async () => {
      const config = { ...baseConfig, pmIntegration: PMIntegration.Linear };
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', config);
      expect(result).toContain('ENG-123');
      expect(result).toContain('Linear');
    });

    it('should use generic branch naming with no PM', async () => {
      const config = { ...baseConfig, pmIntegration: null };
      const result = await renderTemplate('pr-automation/claude/skill-pr-create.md.ejs', config);
      expect(result).toContain('feat/short-description');
      expect(result).not.toContain('PROJ-123');
      expect(result).not.toContain('ENG-123');
    });
  });

  describe('Claude Code pr-health-monitor agent', () => {
    it('should render with agent frontmatter', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('name: pr-health-monitor');
      expect(result).toContain('description:');
      expect(result).toContain('allowed-tools:');
    });

    it('should include gh commands for GitHub', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('gh pr list');
      expect(result).toContain('gh pr checks');
    });

    it('should include glab commands for GitLab', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('glab mr list');
    });

    it('should use rebase strategy when configured', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('rebase');
      expect(result).toContain('force-with-lease');
    });

    it('should use merge strategy when configured', async () => {
      const config = { ...baseConfig, prRemediationStrategy: PRRemediationStrategy.Merge };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('git merge');
      expect(result).toContain('merge commit');
    });

    it('should include language-specific CI failure guidance for TypeScript', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('eslint --fix');
      expect(result).toContain('Type errors');
    });

    it('should include language-specific CI failure guidance for Python', async () => {
      const config = { ...baseConfig, language: Language.Python, linter: Linter.Ruff, testFramework: TestFramework.Pytest, framework: Framework.FastAPI };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('ruff check --fix');
    });

    it('should include language-specific CI failure guidance for Go', async () => {
      const config = { ...baseConfig, language: Language.Go, linter: Linter.GolangciLint, testFramework: TestFramework.GoTest, framework: Framework.None };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('golangci-lint');
    });

    it('should include runaway guard', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('Runaway guard');
      expect(result).toContain('do NOT push another fix');
    });

    it('should include stacked PR awareness', async () => {
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', baseConfig);
      expect(result).toContain('stacked');
      expect(result).toContain('dependency order');
    });

    it('should note platform limitations for Bitbucket', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.BitbucketPipelines };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('Platform limitations');
      expect(result).toContain('triage reports');
    });

    it('should note platform limitations for Azure DevOps', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.AzureDevOps };
      const result = await renderTemplate('pr-automation/claude/agent-pr-health-monitor.md.ejs', config);
      expect(result).toContain('Platform limitations');
    });
  });

  describe('Cursor pr-create rule', () => {
    it('should render with YAML frontmatter', async () => {
      const result = await renderTemplate('pr-automation/cursor/pr-create.mdc.ejs', baseConfig);
      expect(result).toContain('---');
      expect(result).toContain('description:');
    });

    it('should include Jira naming convention', async () => {
      const result = await renderTemplate('pr-automation/cursor/pr-create.mdc.ejs', baseConfig);
      expect(result).toContain('PROJ-123');
    });

    it('should include gh pr create for GitHub', async () => {
      const result = await renderTemplate('pr-automation/cursor/pr-create.mdc.ejs', baseConfig);
      expect(result).toContain('gh pr create');
    });
  });

  describe('Setup scripts', () => {
    it('should render cloud setup script for GitHub', async () => {
      const result = await renderTemplate('pr-automation/setup-pr-monitor.sh.ejs', baseConfig);
      expect(result).toContain('#!/usr/bin/env bash');
      expect(result).toContain('claude schedule create');
      expect(result).toContain('pr-health-monitor');
      expect(result).toContain('rebase strategy');
    });

    it('should render desktop setup script for non-GitHub', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
      const result = await renderTemplate('pr-automation/setup-pr-monitor-desktop.sh.ejs', config);
      expect(result).toContain('#!/usr/bin/env bash');
      expect(result).toContain('Desktop Scheduled Task');
      expect(result).toContain('GitLab');
    });

    it('should mention merge strategy when configured', async () => {
      const config = { ...baseConfig, prRemediationStrategy: PRRemediationStrategy.Merge };
      const result = await renderTemplate('pr-automation/setup-pr-monitor.sh.ejs', config);
      expect(result).toContain('merge strategy');
    });
  });

  describe('Upgraded pr-triage backward compatibility', () => {
    it('should render without remediation when prAutomation is none', async () => {
      const config = { ...baseConfig, prAutomation: PRAutomationLevel.None };
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', config);
      expect(result).toContain('triage report');
      expect(result).not.toContain('Remediation');
      expect(result).not.toContain('Runaway guard');
    });

    it('should render with remediation when prAutomation is not none', async () => {
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', baseConfig);
      expect(result).toContain('Remediation');
      expect(result).toContain('Runaway guard');
      expect(result).toContain('Proactive rebase');
      expect(result).toContain('Auto-labeling');
    });

    it('should use rebase strategy in remediation', async () => {
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', baseConfig);
      expect(result).toContain('git rebase');
      expect(result).toContain('force-with-lease');
    });

    it('should use merge strategy in remediation', async () => {
      const config = { ...baseConfig, prRemediationStrategy: PRRemediationStrategy.Merge };
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', config);
      expect(result).toContain('git merge');
    });

    it('should include language-specific lint fix commands', async () => {
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', baseConfig);
      expect(result).toContain('eslint --fix');
    });

    it('should include stacked PR awareness', async () => {
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', baseConfig);
      expect(result).toContain('Stacked PR');
    });

    it('should include gh commands for GitHub', async () => {
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', baseConfig);
      expect(result).toContain('gh pr checks');
    });

    it('should include glab commands for GitLab', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
      const result = await renderTemplate('skills/claude/pr-triage.md.ejs', config);
      expect(result).toContain('glab mr view');
    });
  });

  describe('Upgraded Cursor pr-triage backward compatibility', () => {
    it('should render without remediation when prAutomation is none', async () => {
      const config = { ...baseConfig, prAutomation: PRAutomationLevel.None };
      const result = await renderTemplate('skills/cursor/pr-triage.mdc.ejs', config);
      expect(result).toContain('Triage Report');
      expect(result).not.toContain('Remediation');
    });

    it('should render with remediation when prAutomation is full', async () => {
      const result = await renderTemplate('skills/cursor/pr-triage.mdc.ejs', baseConfig);
      expect(result).toContain('Remediation');
      expect(result).toContain('Runaway guard');
    });
  });

  describe('Copilot skill-workflows upgrade', () => {
    it('should include PR Creation workflow when prAutomation is not none', async () => {
      const config = { ...baseConfig, aiAssistants: [AIAssistant.Copilot] };
      const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', config);
      expect(result).toContain('PR Creation');
    });

    it('should not include PR Creation workflow when prAutomation is none', async () => {
      const config = { ...baseConfig, prAutomation: PRAutomationLevel.None, aiAssistants: [AIAssistant.Copilot] };
      const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', config);
      expect(result).not.toContain('PR Creation');
    });

    it('should include remediation in PR Triage when prAutomation is not none', async () => {
      const config = { ...baseConfig, aiAssistants: [AIAssistant.Copilot] };
      const result = await renderTemplate('ai-instructions/copilot-instructions.md.ejs', config);
      expect(result).toContain('Remediate issues');
    });
  });

  describe('Setup guide integration', () => {
    it('should include cloud schedule setup for GitHub + Full', async () => {
      const result = await renderTemplate('setup/guardian-setup.md.ejs', baseConfig);
      expect(result).toContain('setup-pr-monitor.sh');
      expect(result).toContain('cloud scheduled task');
    });

    it('should include desktop schedule setup for non-GitHub + Full', async () => {
      const config = { ...baseConfig, ciPlatform: CIPlatform.GitLabCI };
      const result = await renderTemplate('setup/guardian-setup.md.ejs', config);
      expect(result).toContain('setup-pr-monitor-desktop.sh');
      expect(result).toContain('desktop scheduled task');
    });

    it('should not include schedule setup when prAutomation is none', async () => {
      const config = { ...baseConfig, prAutomation: PRAutomationLevel.None };
      const result = await renderTemplate('setup/guardian-setup.md.ejs', config);
      expect(result).not.toContain('setup-pr-monitor');
    });

    it('should not include schedule setup when prAutomation is creation-only', async () => {
      const config = { ...baseConfig, prAutomation: PRAutomationLevel.CreationOnly };
      const result = await renderTemplate('setup/guardian-setup.md.ejs', config);
      expect(result).not.toContain('setup-pr-monitor');
    });

    it('should not include manual schedule step when registerPRMonitor is true', async () => {
      const config = { ...baseConfig, registerPRMonitor: true };
      const result = await renderTemplate('setup/guardian-setup.md.ejs', config);
      expect(result).not.toContain('setup-pr-monitor');
    });
  });
});
