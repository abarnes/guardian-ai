import { describe, it, expect, beforeAll } from 'vitest';
import { renderTemplate } from '../../../src/generator/renderer.js';
import { Language, Framework, CIPlatform, Linter, TestFramework, StaticAnalysis, SecretDetection, AIReviewTool, AIAssistant, TemplateCategory, PRAutomationLevel, PRRemediationStrategy } from '../../../src/types.js';
import type { ProjectConfig } from '../../../src/types.js';
import { parse as parseYAML } from 'yaml';
import { parse as parseTOML } from 'smol-toml';

// MVP test config: TypeScript + GitHub Actions
const tsConfig: ProjectConfig = {
  projectName: 'test-project',
  language: Language.TypeScript,
  framework: Framework.React,
  ciPlatform: CIPlatform.GitHubActions,
  linter: Linter.ESLintPrettier,
  testFramework: TestFramework.Vitest,
  staticAnalysis: [StaticAnalysis.SonarCloud, StaticAnalysis.Semgrep],
  secretDetection: SecretDetection.Gitleaks,
  aiReviewTools: [AIReviewTool.CodeRabbit],
  aiAssistants: [AIAssistant.ClaudeCode],
  pmIntegration: null,
  prAutomation: PRAutomationLevel.None,
  prRemediationStrategy: PRRemediationStrategy.Rebase,
  registerPRMonitor: false,
  speckit: true,
  credentials: {
    sonarToken: null,
    coderabbitApiKey: null,
    codacyApiToken: null,
    deepsourceToken: null,
    qodanaToken: null,
    ciAuthAvailable: false,
  },
  monorepoDetected: false,
  gitInitialized: true,
};

const pyConfig: ProjectConfig = {
  ...tsConfig,
  projectName: 'py-project',
  language: Language.Python,
  framework: Framework.FastAPI,
  linter: Linter.Ruff,
  testFramework: TestFramework.Pytest,
};

describe('Template validation — syntax correctness (SC-002)', () => {
  describe('Editor config', () => {
    it('should render a valid .editorconfig', async () => {
      const result = await renderTemplate('editor/editorconfig.ejs', tsConfig);
      expect(result).toContain('root = true');
      expect(result).toContain('indent_style = space');
      expect(result).toContain('indent_size = 2');
    });
  });

  describe('Secret detection', () => {
    it('should render valid TOML for gitleaks', async () => {
      const result = await renderTemplate('secret-detection/gitleaks.toml.ejs', tsConfig);
      expect(() => parseTOML(result)).not.toThrow();
      expect(result).toContain('useDefault = true');
    });

    it('should render valid YAML for trufflehog', async () => {
      const thConfig = { ...tsConfig, secretDetection: SecretDetection.TruffleHog };
      const result = await renderTemplate('secret-detection/trufflehog.yaml.ejs', thConfig);
      expect(() => parseYAML(result)).not.toThrow();
    });
  });

  describe('Static analysis', () => {
    it('should render valid sonar-project.properties', async () => {
      const result = await renderTemplate('static-analysis/sonar-project.properties.ejs', tsConfig);
      expect(result).toContain('sonar.projectKey=test-project');
      expect(result).toContain('sonarcloud.io');
    });

    it('should render valid YAML for semgrep', async () => {
      const result = await renderTemplate('static-analysis/semgrep.yml.ejs', tsConfig);
      expect(() => parseYAML(result)).not.toThrow();
      expect(result).toContain('guardian-no-eval');
    });

    it('should render valid docker-compose YAML for sonarqube', async () => {
      const sqConfig = { ...tsConfig, staticAnalysis: [StaticAnalysis.SonarQube] };
      const result = await renderTemplate('static-analysis/docker-compose.sonar.yml.ejs', sqConfig);
      expect(() => parseYAML(result)).not.toThrow();
      expect(result).toContain('sonarqube');
    });
  });

  describe('AI review configs', () => {
    it('should render valid YAML for coderabbit', async () => {
      const result = await renderTemplate('ai-review/coderabbit.yaml.ejs', tsConfig);
      expect(() => parseYAML(result)).not.toThrow();
      expect(result).toContain('auto_review');
    });

    it('should render valid TOML for deepsource', async () => {
      const result = await renderTemplate('ai-review/deepsource.toml.ejs', tsConfig);
      expect(() => parseTOML(result)).not.toThrow();
    });

    it('should render valid YAML for codacy', async () => {
      const result = await renderTemplate('ai-review/codacy.yml.ejs', tsConfig);
      expect(() => parseYAML(result)).not.toThrow();
    });

    it('should render valid YAML for qodana', async () => {
      const result = await renderTemplate('ai-review/qodana.yaml.ejs', tsConfig);
      expect(() => parseYAML(result)).not.toThrow();
      expect(result).toContain('qodana-js');
    });
  });

  describe('Lint configs', () => {
    it('should render .eslintrc.js with valid JS structure', async () => {
      const result = await renderTemplate('lint/eslint.js.ejs', tsConfig);
      expect(result).toContain("'plugin:@typescript-eslint/recommended'");
      expect(result).toContain("'plugin:react/recommended'");
    });

    it('should render valid JSON for biome', async () => {
      const biomeConfig = { ...tsConfig, linter: Linter.Biome };
      const result = await renderTemplate('lint/biome.json.ejs', biomeConfig);
      expect(() => JSON.parse(result)).not.toThrow();
    });

    it('should render valid TOML for ruff', async () => {
      const result = await renderTemplate('lint/ruff.toml.ejs', pyConfig);
      expect(() => parseTOML(result)).not.toThrow();
      expect(result).toContain('py_project');
    });

    it('should render valid JSON for pyright', async () => {
      const result = await renderTemplate('lint/pyrightconfig.json.ejs', pyConfig);
      expect(() => JSON.parse(result)).not.toThrow();
    });
  });

  describe('Test configs', () => {
    it('should render vitest.config.ts with react plugin for React projects', async () => {
      const result = await renderTemplate('test/vitest.config.ts.ejs', tsConfig);
      expect(result).toContain("@vitejs/plugin-react");
      expect(result).toContain("jsdom");
    });

    it('should render jest.config.js', async () => {
      const jestConfig = { ...tsConfig, testFramework: TestFramework.Jest };
      const result = await renderTemplate('test/jest.config.js.ejs', jestConfig);
      expect(result).toContain('ts-jest');
      expect(result).toContain('jsdom');
    });

    it('should render pytest.ini', async () => {
      const result = await renderTemplate('test/pytest.ini.ejs', pyConfig);
      expect(result).toContain('[pytest]');
      expect(result).toContain('--cov=src');
    });
  });

  describe('Setup guide', () => {
    it('should render GUARDIAN_SETUP.md with manual steps for unconfigured tools', async () => {
      const result = await renderTemplate('setup/guardian-setup.md.ejs', tsConfig);
      expect(result).toContain('SonarCloud');
      expect(result).toContain('CodeRabbit');
    });

    it('should render no manual steps when all credentials provided', async () => {
      const fullCredsConfig = {
        ...tsConfig,
        credentials: {
          sonarToken: 'tok',
          coderabbitApiKey: 'key',
          codacyApiToken: null,
          deepsourceToken: null,
          qodanaToken: null,
          ciAuthAvailable: true,
        },
      };
      const result = await renderTemplate('setup/guardian-setup.md.ejs', fullCredsConfig);
      expect(result).toContain('No manual steps required');
    });
  });
});
