import { execSync } from 'node:child_process';
import pc from 'picocolors';
import type { ProjectConfig } from '../types.js';
import { CIPlatform } from '../types.js';

interface BranchProtectionResult {
  configured: boolean;
  error: string | null;
}

function branchExistsOnRemote(branch: string): boolean {
  try {
    execSync(`gh api repos/{owner}/{repo}/branches/${branch}`, {
      stdio: 'pipe',
    });
    return true;
  } catch {
    return false;
  }
}

function configureGitHubBranchProtection(): BranchProtectionResult {
  try {
    // Determine the default branch
    let branch = 'main';
    try {
      const defaultBranch = execSync('gh repo view --json defaultBranchRef --jq .defaultBranchRef.name', {
        stdio: 'pipe',
        encoding: 'utf-8',
      }).trim();
      if (defaultBranch) branch = defaultBranch;
    } catch {
      // gh repo view can fail on repos with no pushes — fall back to 'main'
    }

    // Check if the branch exists on the remote yet
    if (!branchExistsOnRemote(branch)) {
      console.log(pc.yellow(`Branch '${branch}' does not exist on the remote yet (no pushes?).`));
      console.log(pc.yellow('Branch protection will need to be configured after your first push.'));
      return {
        configured: false,
        error: `Branch '${branch}' does not exist on the remote yet. Push your first commit, then re-run or configure manually.`,
      };
    }

    const protectionRules = JSON.stringify({
      required_status_checks: {
        strict: true,
        contexts: ['ci'],
      },
      enforce_admins: false,
      required_pull_request_reviews: {
        required_approving_review_count: 1,
        dismiss_stale_reviews: true,
      },
      restrictions: null,
    });

    execSync(
      `gh api repos/{owner}/{repo}/branches/${branch}/protection --method PUT --input - <<< '${protectionRules}'`,
      { stdio: 'pipe', shell: '/bin/bash' },
    );

    console.log(pc.green(`Branch protection configured for '${branch}'.`));
    return { configured: true, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log(pc.red(`Failed to configure branch protection: ${message}`));
    return { configured: false, error: message };
  }
}

export function configureBranchProtection(config: ProjectConfig): BranchProtectionResult {
  switch (config.ciPlatform) {
    case CIPlatform.GitHubActions:
      console.log(pc.blue('Configuring branch protection rules via GitHub API...'));
      return configureGitHubBranchProtection();

    case CIPlatform.GitLabCI:
      console.log(pc.yellow('GitLab branch protection must be configured manually in Settings → Repository → Protected Branches.'));
      return {
        configured: false,
        error: 'GitLab branch protection requires manual setup via the web UI or API token with maintainer access.',
      };

    case CIPlatform.AzureDevOps:
      console.log(pc.yellow('Azure DevOps branch policies must be configured manually in Project Settings → Repos → Branch Policies.'));
      return {
        configured: false,
        error: 'Azure DevOps branch policies require manual setup via the web UI.',
      };

    case CIPlatform.BitbucketPipelines:
      console.log(pc.yellow('Bitbucket branch permissions must be configured manually in Repository Settings → Branch Permissions.'));
      return {
        configured: false,
        error: 'Bitbucket branch permissions require manual setup via the web UI.',
      };
  }
}
