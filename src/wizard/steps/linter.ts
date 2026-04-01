import { select } from '@clack/prompts';
import { Language, Linter } from '../../types.js';
import { getDefaultLinter } from '../defaults.js';

interface LinterOption {
  value: Linter;
  label: string;
  hint?: string;
}

const LINTER_OPTIONS: Record<Language, LinterOption[]> = {
  [Language.JavaScript]: [
    { value: Linter.ESLintPrettier, label: 'ESLint + Prettier', hint: 'Most popular, large plugin ecosystem' },
    { value: Linter.Biome, label: 'Biome', hint: 'Fast Rust-based all-in-one, smaller ecosystem' },
  ],
  [Language.TypeScript]: [
    { value: Linter.ESLintPrettier, label: 'ESLint + Prettier', hint: 'Most popular, large plugin ecosystem' },
    { value: Linter.Biome, label: 'Biome', hint: 'Fast Rust-based all-in-one, smaller ecosystem' },
  ],
  [Language.Python]: [{ value: Linter.Ruff, label: 'Ruff + pyright', hint: 'Fast, replaces Flake8/Black/isort' }],
  [Language.Java]: [{ value: Linter.Checkstyle, label: 'Checkstyle + Error Prone + Spotless' }],
  [Language.Kotlin]: [{ value: Linter.Ktlint, label: 'ktlint + detekt' }],
  [Language.Go]: [{ value: Linter.GolangciLint, label: 'golangci-lint + gofmt' }],
  [Language.PHP]: [
    { value: Linter.PHPCSFixer, label: 'PHP-CS-Fixer + PHPStan' },
    { value: Linter.Pint, label: 'Pint + PHPStan', hint: 'Laravel wrapper for PHP-CS-Fixer' },
  ],
  [Language.Swift]: [{ value: Linter.SwiftLint, label: 'SwiftLint + SwiftFormat' }],
  [Language.ReactNative]: [
    { value: Linter.ESLintPrettier, label: 'ESLint + Prettier' },
    { value: Linter.Biome, label: 'Biome' },
  ],
  [Language.Ruby]: [{ value: Linter.RuboCop, label: 'RuboCop' }],
  [Language.Dart]: [{ value: Linter.DartAnalyze, label: 'dart analyze + dart format' }],
};

export async function selectLinter(language: Language): Promise<Linter> {
  const options = LINTER_OPTIONS[language];

  if (options.length === 1) {
    return options[0].value;
  }

  return (await select({
    message: 'Which linter/formatter?',
    initialValue: getDefaultLinter(language),
    options,
  })) as Linter;
}
