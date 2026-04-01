import { multiselect } from '@clack/prompts';
import { AIAssistant } from '../../types.js';
import { DEFAULT_AI_ASSISTANTS } from '../defaults.js';

export async function selectAIAssistants(): Promise<AIAssistant[]> {
  return (await multiselect({
    message: 'Which AI coding assistants does your team use? (space to toggle, enter to confirm)',
    initialValues: DEFAULT_AI_ASSISTANTS,
    options: [
      { value: AIAssistant.ClaudeCode, label: 'Claude Code', hint: 'CLAUDE.md + interactive skills' },
      { value: AIAssistant.Cursor, label: 'Cursor', hint: '.cursor/rules + agent-requested skills' },
      { value: AIAssistant.Copilot, label: 'GitHub Copilot', hint: 'copilot-instructions.md (passive)' },
    ],
    required: false,
  })) as AIAssistant[];
}
