import { execSync } from 'node:child_process';
import pc from 'picocolors';
import { CIPlatform } from '../types.js';

export interface CliToolStatus {
  available: boolean;
  authenticated: boolean;
}

export interface AvailableToolResult {
  tool: string;
  status: CliToolStatus;
}

export function detectGhCli(): CliToolStatus {
  const result: CliToolStatus = { available: false, authenticated: false };

  try {
    execSync('gh --version', { stdio: 'pipe' });
    result.available = true;
  } catch {
    return result;
  }

  try {
    execSync('gh auth status', { stdio: 'pipe' });
    result.authenticated = true;
  } catch {
    // gh is installed but not authenticated
  }

  return result;
}

export function detectGlabCli(): CliToolStatus {
  const result: CliToolStatus = { available: false, authenticated: false };

  try {
    execSync('glab --version', { stdio: 'pipe' });
    result.available = true;
  } catch {
    return result;
  }

  try {
    execSync('glab auth status', { stdio: 'pipe' });
    result.authenticated = true;
  } catch {
    // glab is installed but not authenticated
  }

  return result;
}

export function detectAzCli(): CliToolStatus {
  const result: CliToolStatus = { available: false, authenticated: false };

  try {
    execSync('az --version', { stdio: 'pipe' });
    result.available = true;
  } catch {
    return result;
  }

  try {
    execSync('az account show', { stdio: 'pipe' });
    result.authenticated = true;
  } catch {
    // az is installed but not authenticated
  }

  return result;
}

export function detectAvailableTools(ciPlatform: CIPlatform): AvailableToolResult {
  switch (ciPlatform) {
    case CIPlatform.GitHubActions: {
      const status = detectGhCli();
      if (!status.available) {
        console.log(pc.yellow('GitHub CLI (gh) not found. Skipping automation.'));
      } else if (!status.authenticated) {
        console.log(pc.yellow('GitHub CLI (gh) not authenticated. Run `gh auth login` to enable automation.'));
      }
      return { tool: 'gh', status };
    }

    case CIPlatform.GitLabCI: {
      const status = detectGlabCli();
      if (!status.available) {
        console.log(pc.yellow('GitLab CLI (glab) not found. Skipping automation.'));
      } else if (!status.authenticated) {
        console.log(pc.yellow('GitLab CLI (glab) not authenticated. Run `glab auth login` to enable automation.'));
      }
      return { tool: 'glab', status };
    }

    case CIPlatform.AzureDevOps: {
      const status = detectAzCli();
      if (!status.available) {
        console.log(pc.yellow('Azure CLI (az) not found. Skipping automation.'));
      } else if (!status.authenticated) {
        console.log(pc.yellow('Azure CLI (az) not authenticated. Run `az login` to enable automation.'));
      }
      return { tool: 'az', status };
    }

    case CIPlatform.BitbucketPipelines: {
      // Bitbucket uses REST API via curl, no dedicated CLI required
      console.log(pc.dim('Bitbucket automation uses REST API — no dedicated CLI required.'));
      return { tool: 'curl', status: { available: true, authenticated: true } };
    }
  }
}
