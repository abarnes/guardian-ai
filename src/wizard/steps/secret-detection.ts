import { select } from '@clack/prompts';
import { SecretDetection } from '../../types.js';
import { DEFAULT_SECRET_DETECTION } from '../defaults.js';

export async function selectSecretDetection(): Promise<SecretDetection | null> {
  const result = (await select({
    message: 'Which secret detection tool?',
    initialValue: DEFAULT_SECRET_DETECTION as string,
    options: [
      { value: SecretDetection.Gitleaks, label: 'Gitleaks', hint: 'Recommended — fast, widely adopted' },
      { value: SecretDetection.TruffleHog, label: 'TruffleHog', hint: 'Deep git history scanning' },
      { value: 'none', label: 'None', hint: 'Skip secret detection' },
    ],
  })) as string;

  if (result === 'none') return null;
  return result as SecretDetection;
}
