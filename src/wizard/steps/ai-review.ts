import { multiselect } from '@clack/prompts';
import { AIReviewTool } from '../../types.js';
import { DEFAULT_AI_REVIEW } from '../defaults.js';

export async function selectAIReview(): Promise<AIReviewTool[]> {
  return (await multiselect({
    message: 'Which AI code review tools? (space to toggle, enter to confirm, enter with none selected to skip)',
    initialValues: DEFAULT_AI_REVIEW,
    options: [
      { value: AIReviewTool.CodeRabbit, label: 'CodeRabbit', hint: 'Best-in-class AI review, free for open-source' },
      { value: AIReviewTool.CopilotReview, label: 'GitHub Copilot Code Review', hint: 'GitHub-native, requires subscription' },
      { value: AIReviewTool.Codacy, label: 'Codacy', hint: 'Static analysis + AI suggestions' },
      { value: AIReviewTool.DeepSource, label: 'DeepSource', hint: 'Fast analysis with auto-fix' },
      { value: AIReviewTool.Qodana, label: 'Qodana (JetBrains)', hint: 'IntelliJ inspections in CI' },
    ],
    required: false,
  })) as AIReviewTool[];
}
