import { select } from '@clack/prompts';
import { CIPlatform } from '../../types.js';
import { DEFAULT_CI_PLATFORM } from '../defaults.js';

export async function selectCIPlatform(): Promise<CIPlatform> {
  return (await select({
    message: 'Which CI/CD platform?',
    initialValue: DEFAULT_CI_PLATFORM,
    options: [
      { value: CIPlatform.GitHubActions, label: 'GitHub Actions' },
      { value: CIPlatform.GitLabCI, label: 'GitLab CI' },
      { value: CIPlatform.BitbucketPipelines, label: 'Bitbucket Pipelines' },
      { value: CIPlatform.AzureDevOps, label: 'Azure DevOps' },
    ],
  })) as CIPlatform;
}
