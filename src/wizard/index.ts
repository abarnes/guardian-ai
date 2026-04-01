import { intro, outro, text, cancel, isCancel } from '@clack/prompts';
import pc from 'picocolors';
import { basename } from 'node:path';
import type { ProjectConfig } from '../types.js';
import { CIPlatform } from '../types.js';
import { validateProjectName } from './validation.js';
import { selectLanguage } from './steps/language.js';
import { selectFramework } from './steps/framework.js';
import { selectLinter } from './steps/linter.js';
import { selectTestFramework } from './steps/test-framework.js';
import { selectCIPlatform } from './steps/ci-platform.js';
import { selectStaticAnalysis } from './steps/static-analysis.js';
import { selectSecretDetection } from './steps/secret-detection.js';
import { selectAIReview } from './steps/ai-review.js';
import { selectAIAssistants } from './steps/ai-assistants.js';
import { selectPMIntegration } from './steps/pm-integration.js';
import { selectPRAutomation } from './steps/pr-automation.js';
import { selectSpeckit } from './steps/speckit.js';
import { collectCredentials } from './steps/credentials.js';

function handleCancel(value: unknown): void {
  if (isCancel(value)) {
    cancel('Setup cancelled.');
    process.exit(1);
  }
}

export async function runWizard(
  targetDir: string,
  options: { monorepoDetected: boolean; gitInitialized: boolean },
): Promise<ProjectConfig> {
  intro(pc.bold(pc.cyan('Guardian AI — Project Setup')));

  // 1. Project name
  const projectName = await text({
    message: 'Project name?',
    initialValue: basename(targetDir),
    validate: validateProjectName,
  });
  handleCancel(projectName);

  // 2. Language
  const language = await selectLanguage();
  handleCancel(language);

  // 3. Framework
  const framework = await selectFramework(language);
  handleCancel(framework);

  // 4. Linter
  const linter = await selectLinter(language);
  handleCancel(linter);

  // 5. Test framework
  const testFramework = await selectTestFramework(language);
  handleCancel(testFramework);

  // 6. CI platform (skip for monorepo)
  let ciPlatform = CIPlatform.GitHubActions;
  if (!options.monorepoDetected) {
    ciPlatform = await selectCIPlatform();
    handleCancel(ciPlatform);
  }

  // 7. Static analysis
  const staticAnalysis = await selectStaticAnalysis();
  handleCancel(staticAnalysis);

  // 8. Secret detection
  const secretDetection = await selectSecretDetection();
  handleCancel(secretDetection);

  // 9. AI code review
  const aiReviewTools = await selectAIReview();
  handleCancel(aiReviewTools);

  // 10. AI assistants
  const aiAssistants = await selectAIAssistants();
  handleCancel(aiAssistants);

  // 10a. PR automation (only when Claude Code selected)
  const { prAutomation, prRemediationStrategy, registerPRMonitor } = await selectPRAutomation(aiAssistants);
  handleCancel(prAutomation);

  // 11. PM integration
  const pmIntegration = await selectPMIntegration();
  handleCancel(pmIntegration);

  // 12. Speckit
  const speckit = await selectSpeckit();
  handleCancel(speckit);

  // 13. Credentials
  const credentials = await collectCredentials(staticAnalysis, aiReviewTools);

  return {
    projectName: projectName as string,
    language,
    framework,
    ciPlatform,
    linter,
    testFramework,
    staticAnalysis,
    secretDetection,
    aiReviewTools,
    aiAssistants,
    pmIntegration,
    prAutomation,
    prRemediationStrategy,
    registerPRMonitor,
    speckit,
    credentials,
    monorepoDetected: options.monorepoDetected,
    gitInitialized: options.gitInitialized,
  };
}
