import type { PreflightResult } from '../types.js';
import { checkNodeVersion } from './node-version.js';
import { checkWritePermissions } from './permissions.js';
import { checkGitRepo, checkGhCli } from './git.js';
import { detectMonorepo } from './monorepo.js';

export function runPreflightChecks(targetDir: string): PreflightResult {
  // Sequential checks — abort on failure
  checkNodeVersion();
  checkWritePermissions(targetDir);
  checkGhCli();

  const gitInitialized = checkGitRepo(targetDir);
  const monorepoDetected = detectMonorepo(targetDir);

  return {
    passed: true,
    gitInitialized,
    monorepoDetected,
  };
}
