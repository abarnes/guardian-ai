import { execSync } from 'node:child_process';
import pc from 'picocolors';
import type { ProjectConfig } from '../types.js';
import { PRAutomationLevel } from '../types.js';

interface ScheduleResult {
  registered: boolean;
  error: string | null;
}

function claudeCliAvailable(): boolean {
  try {
    execSync('claude --version', { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

export function registerPRMonitorSchedule(config: ProjectConfig): ScheduleResult {
  if (config.prAutomation !== PRAutomationLevel.Full || !config.registerPRMonitor) {
    return { registered: false, error: null };
  }

  if (!claudeCliAvailable()) {
    console.log(pc.yellow('Claude Code CLI not found. Skipping schedule registration.'));
    console.log(pc.dim('  Install: npm install -g @anthropic-ai/claude-code'));
    console.log(pc.dim('  Then run: bash scripts/setup-pr-monitor.sh'));
    return {
      registered: false,
      error: 'Claude Code CLI not installed. Run `bash scripts/setup-pr-monitor.sh` after installing.',
    };
  }

  try {
    console.log(pc.blue('Registering PR health monitor schedule...'));

    execSync(
      `claude schedule create --name "pr-health-monitor" --cron "0 */2 * * *" --prompt "You are the PR health monitor. Check all open PRs in this repository for merge conflicts, CI failures, unaddressed review comments, and staleness. Remediate issues where possible. Use the pr-health-monitor agent." --description "Monitor open PRs for conflicts, CI failures, and review comments every 2 hours"`,
      { stdio: 'pipe' },
    );

    console.log(pc.green('PR health monitor scheduled (every 2 hours).'));
    return { registered: true, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log(pc.yellow(`Could not register schedule: ${message}`));
    console.log(pc.dim('  Run manually: bash scripts/setup-pr-monitor.sh'));
    return { registered: false, error: message };
  }
}
