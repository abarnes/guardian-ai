import { AIAssistant, PMIntegration, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

const SKILL_NAMES = [
  'pr-review',
  'pr-triage',
  'feature-validation',
  'security-review',
  'test-generation',
] as const;

export const skillsTemplates: TemplateDefinition[] = [
  // Claude Code skills — always generated for Claude Code users
  ...SKILL_NAMES.map(
    (name): TemplateDefinition => ({
      id: `skill/claude/${name}`,
      sourceFile: `skills/claude/${name}.md.ejs`,
      outputPath: `.claude/commands/${name}.md`,
      category: TemplateCategory.Skill,
      applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.ClaudeCode),
    }),
  ),
  // Claude Code ticket management — only when PM integration selected
  {
    id: 'skill/claude/ticket-management',
    sourceFile: 'skills/claude/ticket-management.md.ejs',
    outputPath: '.claude/commands/ticket-management.md',
    category: TemplateCategory.Skill,
    applicableWhen: (c) =>
      c.aiAssistants.includes(AIAssistant.ClaudeCode) && c.pmIntegration !== null,
  },

  // Cursor skills — always generated for Cursor users
  ...SKILL_NAMES.map(
    (name): TemplateDefinition => ({
      id: `skill/cursor/${name}`,
      sourceFile: `skills/cursor/${name}.mdc.ejs`,
      outputPath: `.cursor/rules/${name}.mdc`,
      category: TemplateCategory.Skill,
      applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.Cursor),
    }),
  ),
  // Cursor ticket management
  {
    id: 'skill/cursor/ticket-management',
    sourceFile: 'skills/cursor/ticket-management.mdc.ejs',
    outputPath: '.cursor/rules/ticket-management.mdc',
    category: TemplateCategory.Skill,
    applicableWhen: (c) =>
      c.aiAssistants.includes(AIAssistant.Cursor) && c.pmIntegration !== null,
  },

  // Copilot skills are included via the copilot-instructions.md partial
  // (no separate template registration needed — handled by ai-instructions/copilot template)
];
