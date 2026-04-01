import { PMIntegration, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const pmTemplates: TemplateDefinition[] = [
  {
    id: 'pm/pr-template-jira',
    sourceFile: 'pm/pr-template-jira.md.ejs',
    outputPath: '.github/pull_request_template.md',
    category: TemplateCategory.PMIntegration,
    applicableWhen: (c) => c.pmIntegration === PMIntegration.Jira,
  },
  {
    id: 'pm/pr-template-linear',
    sourceFile: 'pm/pr-template-linear.md.ejs',
    outputPath: '.github/pull_request_template.md',
    category: TemplateCategory.PMIntegration,
    applicableWhen: (c) => c.pmIntegration === PMIntegration.Linear,
  },
  {
    id: 'pm/pr-template-generic',
    sourceFile: 'pm/pr-template-generic.md.ejs',
    outputPath: '.github/pull_request_template.md',
    category: TemplateCategory.PMIntegration,
    applicableWhen: (c) => c.pmIntegration === null,
  },
];
