import { TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const speckitTemplates: TemplateDefinition[] = [
  {
    id: 'speckit/constitution',
    sourceFile: 'speckit/constitution.md.ejs',
    outputPath: '.specify/memory/constitution.md',
    category: TemplateCategory.Speckit,
    applicableWhen: (c) => c.speckit,
  },
];
