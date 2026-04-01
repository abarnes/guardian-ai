export enum Language {
  JavaScript = 'javascript',
  TypeScript = 'typescript',
  Python = 'python',
  Java = 'java',
  Kotlin = 'kotlin',
  Go = 'go',
  PHP = 'php',
  Swift = 'swift',
  ReactNative = 'react-native',
  Ruby = 'ruby',
  Dart = 'dart',
}

export enum Framework {
  // JavaScript
  React = 'react',
  Angular = 'angular',
  Vue = 'vue',
  Express = 'express',
  // TypeScript
  NextJS = 'nextjs',
  NestJS = 'nestjs',
  // Python
  Django = 'django',
  FastAPI = 'fastapi',
  Flask = 'flask',
  // Java / Kotlin
  SpringBoot = 'spring-boot',
  // Kotlin
  Android = 'android',
  // PHP
  Laravel = 'laravel',
  Symfony = 'symfony',
  // Swift
  UIKit = 'uikit',
  SwiftUI = 'swiftui',
  // React Native
  ReactNativeCLI = 'react-native-cli',
  Expo = 'expo',
  // Ruby
  Rails = 'rails',
  // Dart
  Flutter = 'flutter',
  // Generic
  None = 'none',
}

export enum CIPlatform {
  GitHubActions = 'github-actions',
  GitLabCI = 'gitlab-ci',
  BitbucketPipelines = 'bitbucket-pipelines',
  AzureDevOps = 'azure-devops',
}

export enum Linter {
  ESLintPrettier = 'eslint-prettier',
  Biome = 'biome',
  Ruff = 'ruff',
  Checkstyle = 'checkstyle',
  Ktlint = 'ktlint',
  GolangciLint = 'golangci-lint',
  PHPCSFixer = 'php-cs-fixer',
  Pint = 'pint',
  SwiftLint = 'swiftlint',
  RuboCop = 'rubocop',
  DartAnalyze = 'dart-analyze',
}

export enum TestFramework {
  Vitest = 'vitest',
  Jest = 'jest',
  Pytest = 'pytest',
  JUnit5 = 'junit5',
  Kotest = 'kotest',
  GoTest = 'go-test',
  PHPUnit = 'phpunit',
  Pest = 'pest',
  XCTest = 'xctest',
  SwiftTesting = 'swift-testing',
  RSpec = 'rspec',
  Minitest = 'minitest',
  FlutterTest = 'flutter-test',
  Detox = 'detox',
}

export enum StaticAnalysis {
  SonarQube = 'sonarqube',
  SonarCloud = 'sonarcloud',
  Semgrep = 'semgrep',
}

export enum SecretDetection {
  Gitleaks = 'gitleaks',
  TruffleHog = 'trufflehog',
}

export enum AIReviewTool {
  CodeRabbit = 'coderabbit',
  CopilotReview = 'copilot-review',
  Codacy = 'codacy',
  DeepSource = 'deepsource',
  Qodana = 'qodana',
}

export enum AIAssistant {
  ClaudeCode = 'claude-code',
  Cursor = 'cursor',
  Copilot = 'copilot',
}

export enum PMIntegration {
  Jira = 'jira',
  Linear = 'linear',
}

export enum PRAutomationLevel {
  None = 'none',
  CreationOnly = 'creation-only',
  Full = 'full',
}

export enum PRRemediationStrategy {
  Rebase = 'rebase',
  Merge = 'merge',
}

export enum TemplateCategory {
  CI = 'ci',
  Lint = 'lint',
  Test = 'test',
  StaticAnalysis = 'static-analysis',
  SecretDetection = 'secret-detection',
  AIReview = 'ai-review',
  AIInstructions = 'ai-instructions',
  Skill = 'skill',
  Hooks = 'hooks',
  Editor = 'editor',
  PMIntegration = 'pm-integration',
  Speckit = 'speckit',
  Setup = 'setup',
  PRAutomation = 'pr-automation',
}

export interface CredentialSet {
  sonarToken: string | null;
  coderabbitApiKey: string | null;
  codacyApiToken: string | null;
  deepsourceToken: string | null;
  qodanaToken: string | null;
  ciAuthAvailable: boolean;
}

export interface ProjectConfig {
  projectName: string;
  language: Language;
  framework: Framework;
  ciPlatform: CIPlatform;
  linter: Linter;
  testFramework: TestFramework;
  staticAnalysis: StaticAnalysis[];
  secretDetection: SecretDetection | null;
  aiReviewTools: AIReviewTool[];
  aiAssistants: AIAssistant[];
  pmIntegration: PMIntegration | null;
  prAutomation: PRAutomationLevel;
  prRemediationStrategy: PRRemediationStrategy;
  registerPRMonitor: boolean;
  speckit: boolean;
  credentials: CredentialSet;
  monorepoDetected: boolean;
  gitInitialized: boolean;
}

export interface TemplateDefinition {
  id: string;
  sourceFile: string;
  outputPath: string;
  category: TemplateCategory;
  applicableWhen: (config: ProjectConfig) => boolean;
}

export interface GeneratedArtifact {
  templateId: string;
  outputPath: string;
  content: string;
  conflictStatus: 'no-conflict' | 'overwrite' | 'skip' | 'pending';
  isSkill: boolean;
}

export interface WizardStep<T = unknown> {
  id: string;
  promptType: 'select' | 'multiselect' | 'text' | 'confirm';
  message: string;
  options: (results: Partial<ProjectConfig>) => Array<{ value: T; label: string; hint?: string }>;
  defaultValue: (results: Partial<ProjectConfig>) => T;
  visibleWhen: (results: Partial<ProjectConfig>) => boolean;
  validate?: (value: T) => string | undefined;
}

export interface PreflightResult {
  passed: boolean;
  gitInitialized: boolean;
  monorepoDetected: boolean;
}

export interface AutomationResult {
  secretsInjected: string[];
  secretsFailed: string[];
  branchProtectionConfigured: boolean;
  branchProtectionError: string | null;
  scheduleRegistered: boolean;
  scheduleError: string | null;
}

export interface GenerationSummary {
  createdFiles: string[];
  skippedFiles: string[];
  automation: AutomationResult;
  manualSteps: string[];
}
