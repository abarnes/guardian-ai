import { Language, Framework, Linter, TestFramework, CIPlatform, SecretDetection, StaticAnalysis, AIReviewTool, AIAssistant, PRAutomationLevel, PRRemediationStrategy } from '../types.js';

export const DEFAULT_LANGUAGE = Language.TypeScript;
export const DEFAULT_CI_PLATFORM = CIPlatform.GitHubActions;
export const DEFAULT_SECRET_DETECTION = SecretDetection.Gitleaks;
export const DEFAULT_STATIC_ANALYSIS = [StaticAnalysis.SonarCloud, StaticAnalysis.Semgrep];
export const DEFAULT_AI_REVIEW = [AIReviewTool.CodeRabbit];
export const DEFAULT_AI_ASSISTANTS = [AIAssistant.ClaudeCode];
export const DEFAULT_PR_AUTOMATION = PRAutomationLevel.None;
export const DEFAULT_PR_REMEDIATION_STRATEGY = PRRemediationStrategy.Rebase;

export function getDefaultFramework(language: Language): Framework {
  const map: Record<Language, Framework> = {
    [Language.JavaScript]: Framework.React,
    [Language.TypeScript]: Framework.React,
    [Language.Python]: Framework.FastAPI,
    [Language.Java]: Framework.SpringBoot,
    [Language.Kotlin]: Framework.SpringBoot,
    [Language.Go]: Framework.None,
    [Language.PHP]: Framework.Laravel,
    [Language.Swift]: Framework.SwiftUI,
    [Language.ReactNative]: Framework.Expo,
    [Language.Ruby]: Framework.Rails,
    [Language.Dart]: Framework.Flutter,
  };
  return map[language];
}

export function getDefaultLinter(language: Language): Linter {
  const map: Record<Language, Linter> = {
    [Language.JavaScript]: Linter.ESLintPrettier,
    [Language.TypeScript]: Linter.ESLintPrettier,
    [Language.Python]: Linter.Ruff,
    [Language.Java]: Linter.Checkstyle,
    [Language.Kotlin]: Linter.Ktlint,
    [Language.Go]: Linter.GolangciLint,
    [Language.PHP]: Linter.PHPCSFixer,
    [Language.Swift]: Linter.SwiftLint,
    [Language.ReactNative]: Linter.ESLintPrettier,
    [Language.Ruby]: Linter.RuboCop,
    [Language.Dart]: Linter.DartAnalyze,
  };
  return map[language];
}

export function getDefaultTestFramework(language: Language): TestFramework {
  const map: Record<Language, TestFramework> = {
    [Language.JavaScript]: TestFramework.Vitest,
    [Language.TypeScript]: TestFramework.Vitest,
    [Language.Python]: TestFramework.Pytest,
    [Language.Java]: TestFramework.JUnit5,
    [Language.Kotlin]: TestFramework.JUnit5,
    [Language.Go]: TestFramework.GoTest,
    [Language.PHP]: TestFramework.PHPUnit,
    [Language.Swift]: TestFramework.XCTest,
    [Language.ReactNative]: TestFramework.Jest,
    [Language.Ruby]: TestFramework.RSpec,
    [Language.Dart]: TestFramework.FlutterTest,
  };
  return map[language];
}
