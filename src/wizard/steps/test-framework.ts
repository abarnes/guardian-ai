import { select } from '@clack/prompts';
import { Language, TestFramework } from '../../types.js';
import { getDefaultTestFramework } from '../defaults.js';

interface TestOption {
  value: TestFramework;
  label: string;
  hint?: string;
}

const TEST_OPTIONS: Record<Language, TestOption[]> = {
  [Language.JavaScript]: [
    { value: TestFramework.Vitest, label: 'Vitest', hint: 'Fast, native ESM/TS support' },
    { value: TestFramework.Jest, label: 'Jest', hint: 'Mature, large ecosystem' },
  ],
  [Language.TypeScript]: [
    { value: TestFramework.Vitest, label: 'Vitest', hint: 'Fast, native ESM/TS support' },
    { value: TestFramework.Jest, label: 'Jest', hint: 'Mature, large ecosystem' },
  ],
  [Language.Python]: [{ value: TestFramework.Pytest, label: 'pytest' }],
  [Language.Java]: [{ value: TestFramework.JUnit5, label: 'JUnit 5' }],
  [Language.Kotlin]: [
    { value: TestFramework.JUnit5, label: 'JUnit 5' },
    { value: TestFramework.Kotest, label: 'Kotest', hint: 'Kotlin-native testing' },
  ],
  [Language.Go]: [{ value: TestFramework.GoTest, label: 'go test' }],
  [Language.PHP]: [
    { value: TestFramework.PHPUnit, label: 'PHPUnit' },
    { value: TestFramework.Pest, label: 'Pest', hint: 'Modern, expressive syntax' },
  ],
  [Language.Swift]: [
    { value: TestFramework.XCTest, label: 'XCTest' },
    { value: TestFramework.SwiftTesting, label: 'Swift Testing', hint: 'Apple WWDC 2024, modern macros' },
  ],
  [Language.ReactNative]: [
    { value: TestFramework.Jest, label: 'Jest' },
    { value: TestFramework.Detox, label: 'Detox', hint: 'E2E testing for mobile' },
  ],
  [Language.Ruby]: [
    { value: TestFramework.RSpec, label: 'RSpec' },
    { value: TestFramework.Minitest, label: 'Minitest' },
  ],
  [Language.Dart]: [{ value: TestFramework.FlutterTest, label: 'flutter test' }],
};

export async function selectTestFramework(language: Language): Promise<TestFramework> {
  const options = TEST_OPTIONS[language];

  if (options.length === 1) {
    return options[0].value;
  }

  return (await select({
    message: 'Which test framework?',
    initialValue: getDefaultTestFramework(language),
    options,
  })) as TestFramework;
}
