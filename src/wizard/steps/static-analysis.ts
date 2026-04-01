import { multiselect } from '@clack/prompts';
import { StaticAnalysis } from '../../types.js';
import { DEFAULT_STATIC_ANALYSIS } from '../defaults.js';

export async function selectStaticAnalysis(): Promise<StaticAnalysis[]> {
  return (await multiselect({
    message: 'Which static analysis tools? (space to toggle, enter to confirm)',
    initialValues: DEFAULT_STATIC_ANALYSIS,
    options: [
      { value: StaticAnalysis.SonarCloud, label: 'SonarCloud', hint: 'Hosted, free for open-source' },
      { value: StaticAnalysis.SonarQube, label: 'SonarQube', hint: 'Self-hosted via Docker' },
      { value: StaticAnalysis.Semgrep, label: 'Semgrep', hint: 'Lightweight, custom rules' },
    ],
    required: false,
  })) as StaticAnalysis[];
}
