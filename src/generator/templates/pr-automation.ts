import { AIAssistant, CIPlatform, PRAutomationLevel, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const prAutomationTemplates: TemplateDefinition[] = [
  // Claude Code skill: PR create (interactive)
  {
    id: 'pr-automation/claude/skill-pr-create',
    sourceFile: 'pr-automation/claude/skill-pr-create.md.ejs',
    outputPath: '.claude/commands/pr-create.md',
    category: TemplateCategory.PRAutomation,
    applicableWhen: (c) =>
      c.prAutomation !== PRAutomationLevel.None &&
      c.aiAssistants.includes(AIAssistant.ClaudeCode),
  },
  // Claude Code agent: PR health monitor (autonomous scheduled monitoring)
  {
    id: 'pr-automation/claude/agent-pr-health-monitor',
    sourceFile: 'pr-automation/claude/agent-pr-health-monitor.md.ejs',
    outputPath: '.claude/agents/pr-health-monitor.md',
    category: TemplateCategory.PRAutomation,
    applicableWhen: (c) =>
      c.prAutomation === PRAutomationLevel.Full &&
      c.aiAssistants.includes(AIAssistant.ClaudeCode),
  },
  // Cloud schedule setup script (GitHub only)
  {
    id: 'pr-automation/setup-cloud',
    sourceFile: 'pr-automation/setup-pr-monitor.sh.ejs',
    outputPath: 'scripts/setup-pr-monitor.sh',
    category: TemplateCategory.PRAutomation,
    applicableWhen: (c) =>
      c.prAutomation === PRAutomationLevel.Full &&
      c.aiAssistants.includes(AIAssistant.ClaudeCode) &&
      c.ciPlatform === CIPlatform.GitHubActions,
  },
  // Desktop schedule setup script (non-GitHub platforms)
  {
    id: 'pr-automation/setup-desktop',
    sourceFile: 'pr-automation/setup-pr-monitor-desktop.sh.ejs',
    outputPath: 'scripts/setup-pr-monitor-desktop.sh',
    category: TemplateCategory.PRAutomation,
    applicableWhen: (c) =>
      c.prAutomation === PRAutomationLevel.Full &&
      c.aiAssistants.includes(AIAssistant.ClaudeCode) &&
      c.ciPlatform !== CIPlatform.GitHubActions,
  },
  // Cursor rule: PR create
  {
    id: 'pr-automation/cursor/pr-create',
    sourceFile: 'pr-automation/cursor/pr-create.mdc.ejs',
    outputPath: '.cursor/rules/pr-create.mdc',
    category: TemplateCategory.PRAutomation,
    applicableWhen: (c) =>
      c.prAutomation !== PRAutomationLevel.None &&
      c.aiAssistants.includes(AIAssistant.Cursor),
  },
];
