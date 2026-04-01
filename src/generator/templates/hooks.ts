import { Language, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

const JS_TS_LANGS = [Language.JavaScript, Language.TypeScript, Language.ReactNative];

export const hooksTemplates: TemplateDefinition[] = [
  // Husky pre-commit (JS/TS/RN)
  {
    id: 'hooks/husky-pre-commit',
    sourceFile: 'hooks/husky-pre-commit.ejs',
    outputPath: '.husky/pre-commit',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) => JS_TS_LANGS.includes(c.language) && c.gitInitialized,
  },
  // Husky commit-msg (JS/TS/RN)
  {
    id: 'hooks/husky-commit-msg',
    sourceFile: 'hooks/husky-commit-msg.ejs',
    outputPath: '.husky/commit-msg',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) => JS_TS_LANGS.includes(c.language) && c.gitInitialized,
  },
  // lint-staged config (JS/TS/RN)
  {
    id: 'hooks/lint-staged',
    sourceFile: 'hooks/lint-staged.config.js.ejs',
    outputPath: 'lint-staged.config.js',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) => JS_TS_LANGS.includes(c.language) && c.gitInitialized,
  },
  // commitlint config (JS/TS/RN)
  {
    id: 'hooks/commitlintrc',
    sourceFile: 'hooks/commitlintrc.json.ejs',
    outputPath: '.commitlintrc.json',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) => JS_TS_LANGS.includes(c.language) && c.gitInitialized,
  },
  // Python pre-commit config
  {
    id: 'hooks/python-pre-commit',
    sourceFile: 'hooks/python-pre-commit-config.yaml.ejs',
    outputPath: '.pre-commit-config.yaml',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) => c.language === Language.Python && c.gitInitialized,
  },
  // Generic pre-commit hook (other languages)
  {
    id: 'hooks/generic-pre-commit',
    sourceFile: 'partials/hooks/_pre-commit.ejs',
    outputPath: '.hooks/pre-commit',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) =>
      !JS_TS_LANGS.includes(c.language) &&
      c.language !== Language.Python &&
      c.gitInitialized,
  },
  // Generic commit-msg hook (other languages)
  {
    id: 'hooks/generic-commit-msg',
    sourceFile: 'partials/hooks/_commit-msg.ejs',
    outputPath: '.hooks/commit-msg',
    category: TemplateCategory.Hooks,
    applicableWhen: (c) =>
      !JS_TS_LANGS.includes(c.language) &&
      c.language !== Language.Python &&
      c.gitInitialized,
  },
];
