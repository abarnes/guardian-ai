import pc from 'picocolors';
import type { ProjectConfig, AutomationResult } from '../types.js';
import { detectAvailableTools } from './detection.js';
import { injectSecrets } from './secrets.js';
import { configureBranchProtection } from './branch-protection.js';

export async function runAutomation(config: ProjectConfig): Promise<AutomationResult> {
  console.log(pc.bold('\nPost-generation automation'));
  console.log(pc.dim('─'.repeat(40)));

  // 1. Detect available CLI tools
  const toolResult = detectAvailableTools(config.ciPlatform);

  if (!toolResult.status.available || !toolResult.status.authenticated) {
    console.log(pc.dim('Skipping automation — required CLI tool is not available or authenticated.'));
    return {
      secretsInjected: [],
      secretsFailed: [],
      branchProtectionConfigured: false,
      branchProtectionError: 'CLI tool not available or not authenticated.',
    };
  }

  // 2. Inject CI secrets
  const secretsResult = injectSecrets(config);

  // 3. Configure branch protection
  const branchResult = configureBranchProtection(config);

  console.log(pc.dim('─'.repeat(40)));

  return {
    secretsInjected: secretsResult.injected,
    secretsFailed: secretsResult.failed,
    branchProtectionConfigured: branchResult.configured,
    branchProtectionError: branchResult.error,
  };
}
