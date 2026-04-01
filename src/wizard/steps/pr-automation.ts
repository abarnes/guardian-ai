import { select, confirm } from '@clack/prompts';
import { AIAssistant, PRAutomationLevel, PRRemediationStrategy } from '../../types.js';
import { DEFAULT_PR_AUTOMATION, DEFAULT_PR_REMEDIATION_STRATEGY } from '../defaults.js';

export interface PRAutomationResult {
  prAutomation: PRAutomationLevel;
  prRemediationStrategy: PRRemediationStrategy;
  registerPRMonitor: boolean;
}

export async function selectPRAutomation(
  aiAssistants: AIAssistant[],
): Promise<PRAutomationResult> {
  if (!aiAssistants.includes(AIAssistant.ClaudeCode)) {
    return {
      prAutomation: PRAutomationLevel.None,
      prRemediationStrategy: DEFAULT_PR_REMEDIATION_STRATEGY,
      registerPRMonitor: false,
    };
  }

  const prAutomation = (await select({
    message: 'PR lifecycle automation level?',
    initialValue: DEFAULT_PR_AUTOMATION,
    options: [
      {
        value: PRAutomationLevel.None,
        label: 'None',
        hint: 'no PR automation skills generated',
      },
      {
        value: PRAutomationLevel.CreationOnly,
        label: 'PR creation only',
        hint: '/pr-create skill for on-demand PR creation',
      },
      {
        value: PRAutomationLevel.Full,
        label: 'Full (creation + monitoring + remediation)',
        hint: 'scheduled agent monitors open PRs and auto-fixes issues',
      },
    ],
  })) as PRAutomationLevel;

  let prRemediationStrategy = DEFAULT_PR_REMEDIATION_STRATEGY;
  let registerPRMonitor = false;

  if (prAutomation === PRAutomationLevel.Full) {
    prRemediationStrategy = (await select({
      message: 'How should the PR monitor resolve merge conflicts?',
      initialValue: DEFAULT_PR_REMEDIATION_STRATEGY,
      options: [
        {
          value: PRRemediationStrategy.Rebase,
          label: 'Rebase onto main',
          hint: 'cleaner history, rewrites commits',
        },
        {
          value: PRRemediationStrategy.Merge,
          label: 'Merge main into branch',
          hint: 'preserves commit history, creates merge commits',
        },
      ],
    })) as PRRemediationStrategy;

    registerPRMonitor = (await confirm({
      message: 'Register the PR health monitor schedule now?',
      initialValue: true,
    })) as boolean;
  }

  return { prAutomation, prRemediationStrategy, registerPRMonitor };
}
