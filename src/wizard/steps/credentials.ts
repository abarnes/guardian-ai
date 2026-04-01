import { text, log } from '@clack/prompts';
import type { CredentialSet, StaticAnalysis, AIReviewTool } from '../../types.js';
import { StaticAnalysis as SA, AIReviewTool as ART } from '../../types.js';

interface CredentialPrompt {
  key: keyof Omit<CredentialSet, 'ciAuthAvailable'>;
  label: string;
  condition: (staticAnalysis: StaticAnalysis[], aiReviewTools: AIReviewTool[]) => boolean;
}

const CREDENTIAL_PROMPTS: CredentialPrompt[] = [
  {
    key: 'sonarToken',
    label: 'SonarQube/SonarCloud token',
    condition: (sa) => sa.includes(SA.SonarQube) || sa.includes(SA.SonarCloud),
  },
  {
    key: 'coderabbitApiKey',
    label: 'CodeRabbit API key',
    condition: (_, ai) => ai.includes(ART.CodeRabbit),
  },
  {
    key: 'codacyApiToken',
    label: 'Codacy project API token',
    condition: (_, ai) => ai.includes(ART.Codacy),
  },
  {
    key: 'deepsourceToken',
    label: 'DeepSource DSN',
    condition: (_, ai) => ai.includes(ART.DeepSource),
  },
  {
    key: 'qodanaToken',
    label: 'Qodana project token',
    condition: (_, ai) => ai.includes(ART.Qodana),
  },
];

export async function collectCredentials(
  staticAnalysis: StaticAnalysis[],
  aiReviewTools: AIReviewTool[],
): Promise<CredentialSet> {
  const credentials: CredentialSet = {
    sonarToken: null,
    coderabbitApiKey: null,
    codacyApiToken: null,
    deepsourceToken: null,
    qodanaToken: null,
    ciAuthAvailable: false,
  };

  const applicable = CREDENTIAL_PROMPTS.filter((p) => p.condition(staticAnalysis, aiReviewTools));

  if (applicable.length === 0) {
    return credentials;
  }

  log.info('Enter API tokens to auto-configure CI secrets. Press Enter to skip any.');

  for (const prompt of applicable) {
    const value = await text({
      message: `${prompt.label} (Enter to skip):`,
      placeholder: 'paste token or press Enter',
    });

    if (typeof value === 'string' && value.trim()) {
      credentials[prompt.key] = value.trim();
    }
  }

  return credentials;
}
