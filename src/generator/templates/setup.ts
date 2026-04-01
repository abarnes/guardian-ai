import { TemplateCategory, StaticAnalysis, SecretDetection, AIReviewTool } from '../../types.js';
import type { TemplateDefinition } from '../../types.js';

export const setupTemplates: TemplateDefinition[] = [
  // .editorconfig — always generated
  {
    id: 'editor/editorconfig',
    sourceFile: 'editor/editorconfig.ejs',
    outputPath: '.editorconfig',
    category: TemplateCategory.Editor,
    applicableWhen: () => true,
  },

  // Secret detection — always generated
  {
    id: 'secret-detection/gitleaks',
    sourceFile: 'secret-detection/gitleaks.toml.ejs',
    outputPath: '.gitleaks.toml',
    category: TemplateCategory.SecretDetection,
    applicableWhen: (c) => c.secretDetection === SecretDetection.Gitleaks,
  },
  {
    id: 'secret-detection/trufflehog',
    sourceFile: 'secret-detection/trufflehog.yaml.ejs',
    outputPath: 'trufflehog.yaml',
    category: TemplateCategory.SecretDetection,
    applicableWhen: (c) => c.secretDetection === SecretDetection.TruffleHog,
  },

  // Static analysis
  {
    id: 'static-analysis/sonar-project',
    sourceFile: 'static-analysis/sonar-project.properties.ejs',
    outputPath: 'sonar-project.properties',
    category: TemplateCategory.StaticAnalysis,
    applicableWhen: (c) =>
      c.staticAnalysis.includes(StaticAnalysis.SonarQube) ||
      c.staticAnalysis.includes(StaticAnalysis.SonarCloud),
  },
  {
    id: 'static-analysis/docker-compose-sonar',
    sourceFile: 'static-analysis/docker-compose.sonar.yml.ejs',
    outputPath: 'docker-compose.sonar.yml',
    category: TemplateCategory.StaticAnalysis,
    applicableWhen: (c) => c.staticAnalysis.includes(StaticAnalysis.SonarQube),
  },
  {
    id: 'static-analysis/semgrep',
    sourceFile: 'static-analysis/semgrep.yml.ejs',
    outputPath: '.semgrep.yml',
    category: TemplateCategory.StaticAnalysis,
    applicableWhen: (c) => c.staticAnalysis.includes(StaticAnalysis.Semgrep),
  },

  // AI review tools
  {
    id: 'ai-review/coderabbit',
    sourceFile: 'ai-review/coderabbit.yaml.ejs',
    outputPath: '.coderabbit.yaml',
    category: TemplateCategory.AIReview,
    applicableWhen: (c) => c.aiReviewTools.includes(AIReviewTool.CodeRabbit),
  },
  {
    id: 'ai-review/deepsource',
    sourceFile: 'ai-review/deepsource.toml.ejs',
    outputPath: '.deepsource.toml',
    category: TemplateCategory.AIReview,
    applicableWhen: (c) => c.aiReviewTools.includes(AIReviewTool.DeepSource),
  },
  {
    id: 'ai-review/codacy',
    sourceFile: 'ai-review/codacy.yml.ejs',
    outputPath: '.codacy.yml',
    category: TemplateCategory.AIReview,
    applicableWhen: (c) => c.aiReviewTools.includes(AIReviewTool.Codacy),
  },
  {
    id: 'ai-review/qodana',
    sourceFile: 'ai-review/qodana.yaml.ejs',
    outputPath: 'qodana.yaml',
    category: TemplateCategory.AIReview,
    applicableWhen: (c) => c.aiReviewTools.includes(AIReviewTool.Qodana),
  },
  {
    id: 'ai-review/copilot-review',
    sourceFile: 'ai-review/copilot-review-instructions.md.ejs',
    outputPath: '.github/copilot-review-instructions.md',
    category: TemplateCategory.AIReview,
    applicableWhen: (c) => c.aiReviewTools.includes(AIReviewTool.CopilotReview),
  },

  // GUARDIAN_SETUP.md — always generated
  {
    id: 'setup/guardian-setup',
    sourceFile: 'setup/guardian-setup.md.ejs',
    outputPath: 'GUARDIAN_SETUP.md',
    category: TemplateCategory.Setup,
    applicableWhen: () => true,
  },
];
