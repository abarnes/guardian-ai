import { select } from '@clack/prompts';
import { PMIntegration } from '../../types.js';

export async function selectPMIntegration(): Promise<PMIntegration | null> {
  const result = (await select({
    message: 'Project management integration?',
    initialValue: 'none',
    options: [
      { value: 'none', label: 'None', hint: 'Skip PM integration' },
      { value: 'jira', label: 'Jira', hint: 'Ticket references, smart commits' },
      { value: 'linear', label: 'Linear', hint: 'Issue references, auto-transitions' },
    ],
  })) as string;

  if (result === 'jira') return PMIntegration.Jira;
  if (result === 'linear') return PMIntegration.Linear;
  return null;
}
