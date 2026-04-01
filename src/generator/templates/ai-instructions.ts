import { AIAssistant, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const aiInstructionsTemplates: TemplateDefinition[] = [
  {
    id: 'ai-instructions/claude-md',
    sourceFile: 'ai-instructions/claude-md.ejs',
    outputPath: 'CLAUDE.md',
    category: TemplateCategory.AIInstructions,
    applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.ClaudeCode),
  },
  {
    id: 'ai-instructions/cursor-project',
    sourceFile: 'ai-instructions/cursor-project.mdc.ejs',
    outputPath: '.cursor/rules/project.mdc',
    category: TemplateCategory.AIInstructions,
    applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.Cursor),
  },
  {
    id: 'ai-instructions/cursor-language',
    sourceFile: 'ai-instructions/cursor-language.mdc.ejs',
    outputPath: '.cursor/rules/language.mdc',
    category: TemplateCategory.AIInstructions,
    applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.Cursor),
  },
  {
    id: 'ai-instructions/copilot',
    sourceFile: 'ai-instructions/copilot-instructions.md.ejs',
    outputPath: '.github/copilot-instructions.md',
    category: TemplateCategory.AIInstructions,
    applicableWhen: (c) => c.aiAssistants.includes(AIAssistant.Copilot),
  },
];
