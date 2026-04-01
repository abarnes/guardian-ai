import { CIPlatform, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const ciTemplates: TemplateDefinition[] = [
  {
    id: 'ci/github-actions',
    sourceFile: 'ci/github-actions.yml.ejs',
    outputPath: '.github/workflows/ci.yml',
    category: TemplateCategory.CI,
    applicableWhen: (c) => c.ciPlatform === CIPlatform.GitHubActions && !c.monorepoDetected,
  },
  {
    id: 'ci/gitlab-ci',
    sourceFile: 'ci/gitlab-ci.yml.ejs',
    outputPath: '.gitlab-ci.yml',
    category: TemplateCategory.CI,
    applicableWhen: (c) => c.ciPlatform === CIPlatform.GitLabCI && !c.monorepoDetected,
  },
  {
    id: 'ci/bitbucket-pipelines',
    sourceFile: 'ci/bitbucket-pipelines.yml.ejs',
    outputPath: 'bitbucket-pipelines.yml',
    category: TemplateCategory.CI,
    applicableWhen: (c) => c.ciPlatform === CIPlatform.BitbucketPipelines && !c.monorepoDetected,
  },
  {
    id: 'ci/azure-pipelines',
    sourceFile: 'ci/azure-pipelines.yml.ejs',
    outputPath: 'azure-pipelines.yml',
    category: TemplateCategory.CI,
    applicableWhen: (c) => c.ciPlatform === CIPlatform.AzureDevOps && !c.monorepoDetected,
  },
];
