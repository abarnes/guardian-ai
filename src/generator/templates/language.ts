import { Language, Linter, TestFramework, TemplateCategory } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

const JS_TS_LANGUAGES = [Language.JavaScript, Language.TypeScript, Language.ReactNative];

export const languageTemplates: TemplateDefinition[] = [
  // ESLint config (JS/TS/RN with eslint-prettier linter)
  {
    id: 'lint/eslint',
    sourceFile: 'lint/eslint.js.ejs',
    outputPath: '.eslintrc.js',
    category: TemplateCategory.Lint,
    applicableWhen: (c) =>
      JS_TS_LANGUAGES.includes(c.language) && c.linter === Linter.ESLintPrettier,
  },
  // Prettier config (JS/TS/RN with eslint-prettier linter)
  {
    id: 'lint/prettierrc',
    sourceFile: 'lint/prettierrc.ejs',
    outputPath: '.prettierrc',
    category: TemplateCategory.Lint,
    applicableWhen: (c) =>
      JS_TS_LANGUAGES.includes(c.language) && c.linter === Linter.ESLintPrettier,
  },
  // Biome config (JS/TS/RN with biome linter)
  {
    id: 'lint/biome',
    sourceFile: 'lint/biome.json.ejs',
    outputPath: 'biome.json',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => JS_TS_LANGUAGES.includes(c.language) && c.linter === Linter.Biome,
  },
  // Vitest config (JS/TS/RN with vitest)
  {
    id: 'test/vitest',
    sourceFile: 'test/vitest.config.ts.ejs',
    outputPath: 'vitest.config.ts',
    category: TemplateCategory.Test,
    applicableWhen: (c) =>
      JS_TS_LANGUAGES.includes(c.language) && c.testFramework === TestFramework.Vitest,
  },
  // Jest config (JS/TS/RN with jest)
  {
    id: 'test/jest',
    sourceFile: 'test/jest.config.js.ejs',
    outputPath: 'jest.config.js',
    category: TemplateCategory.Test,
    applicableWhen: (c) =>
      JS_TS_LANGUAGES.includes(c.language) && c.testFramework === TestFramework.Jest,
  },
  // Ruff config (Python)
  {
    id: 'lint/ruff',
    sourceFile: 'lint/ruff.toml.ejs',
    outputPath: 'ruff.toml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Python,
  },
  // Pyright config (Python)
  {
    id: 'lint/pyright',
    sourceFile: 'lint/pyrightconfig.json.ejs',
    outputPath: 'pyrightconfig.json',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Python,
  },
  // Pytest config (Python)
  {
    id: 'test/pytest',
    sourceFile: 'test/pytest.ini.ejs',
    outputPath: 'pytest.ini',
    category: TemplateCategory.Test,
    applicableWhen: (c) => c.language === Language.Python && c.testFramework === TestFramework.Pytest,
  },

  // === Java ===
  {
    id: 'lint/checkstyle',
    sourceFile: 'lint/checkstyle.xml.ejs',
    outputPath: 'checkstyle.xml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Java,
  },
  {
    id: 'test/junit5',
    sourceFile: 'test/junit5.properties.ejs',
    outputPath: 'src/test/resources/junit-platform.properties',
    category: TemplateCategory.Test,
    applicableWhen: (c) => c.language === Language.Java && c.testFramework === TestFramework.JUnit5,
  },

  // === Kotlin ===
  {
    id: 'lint/detekt',
    sourceFile: 'lint/detekt.yml.ejs',
    outputPath: 'detekt.yml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Kotlin,
  },
  {
    id: 'lint/ktlint',
    sourceFile: 'lint/ktlint.editorconfig.ejs',
    outputPath: '.editorconfig.ktlint',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Kotlin,
  },

  // === Go ===
  {
    id: 'lint/golangci-lint',
    sourceFile: 'lint/golangci-lint.yml.ejs',
    outputPath: '.golangci.yml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Go,
  },

  // === PHP ===
  {
    id: 'lint/php-cs-fixer',
    sourceFile: 'lint/php-cs-fixer.php.ejs',
    outputPath: '.php-cs-fixer.dist.php',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.PHP && c.linter === Linter.PHPCSFixer,
  },
  {
    id: 'lint/phpstan',
    sourceFile: 'lint/phpstan.neon.ejs',
    outputPath: 'phpstan.neon',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.PHP,
  },
  {
    id: 'test/phpunit',
    sourceFile: 'test/phpunit.xml.ejs',
    outputPath: 'phpunit.xml',
    category: TemplateCategory.Test,
    applicableWhen: (c) => c.language === Language.PHP && c.testFramework === TestFramework.PHPUnit,
  },

  // === Swift ===
  {
    id: 'lint/swiftlint',
    sourceFile: 'lint/swiftlint.yml.ejs',
    outputPath: '.swiftlint.yml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Swift,
  },
  {
    id: 'lint/swiftformat',
    sourceFile: 'lint/swiftformat.ejs',
    outputPath: '.swiftformat',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Swift,
  },

  // === Ruby ===
  {
    id: 'lint/rubocop',
    sourceFile: 'lint/rubocop.yml.ejs',
    outputPath: '.rubocop.yml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Ruby,
  },
  {
    id: 'test/rspec',
    sourceFile: 'test/rspec.ejs',
    outputPath: '.rspec',
    category: TemplateCategory.Test,
    applicableWhen: (c) => c.language === Language.Ruby && c.testFramework === TestFramework.RSpec,
  },

  // === Dart ===
  {
    id: 'lint/dart-analyze',
    sourceFile: 'lint/analysis_options.yaml.ejs',
    outputPath: 'analysis_options.yaml',
    category: TemplateCategory.Lint,
    applicableWhen: (c) => c.language === Language.Dart,
  },
];
