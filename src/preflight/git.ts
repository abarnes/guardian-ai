import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import pc from 'picocolors';

export function checkGitRepo(targetDir: string): boolean {
  const gitDir = join(targetDir, '.git');

  if (!existsSync(gitDir)) {
    console.error(
      pc.red('Error: No git repository found. Run `git init` first.'),
    );
    process.exit(1);
  }

  // Check for a remote
  try {
    const remotes = execSync('git remote', { cwd: targetDir, stdio: 'pipe' }).toString().trim();
    if (!remotes) {
      console.error(
        pc.red('Error: No git remote configured. Add a remote first:'),
      );
      console.error(pc.dim('  git remote add origin <repo-url>'));
      process.exit(1);
    }
  } catch {
    console.error(pc.red('Error: Failed to check git remotes.'));
    process.exit(1);
  }

  return true;
}

export function checkGhCli(): void {
  try {
    execSync('gh --version', { stdio: 'pipe' });
  } catch {
    console.error(pc.red('Error: GitHub CLI (gh) is not installed.'));
    console.error(pc.dim('  Install: https://cli.github.com'));
    process.exit(1);
  }

  try {
    execSync('gh auth status', { stdio: 'pipe' });
  } catch {
    console.error(pc.red('Error: GitHub CLI is not authenticated.'));
    console.error(pc.dim('  Run: gh auth login'));
    process.exit(1);
  }
}
