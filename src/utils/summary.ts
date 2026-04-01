import { note, log } from '@clack/prompts';
import pc from 'picocolors';
import type { GenerationSummary } from '../types.js';

export function displaySummary(summary: GenerationSummary): void {
  const lines: string[] = [];

  // Created files
  lines.push(pc.bold(`Created ${summary.createdFiles.length} files:`));
  for (const file of summary.createdFiles) {
    lines.push(`  ${pc.green('+')} ${file}`);
  }

  // Skipped files
  if (summary.skippedFiles.length > 0) {
    lines.push('');
    lines.push(pc.bold(`Skipped ${summary.skippedFiles.length} files (already exist):`));
    for (const file of summary.skippedFiles) {
      lines.push(`  ${pc.yellow('~')} ${file}`);
    }
  }

  // Automated actions
  const { automation } = summary;
  const automatedActions = [
    ...automation.secretsInjected.map((s) => `${s} injected into CI secrets`),
    ...(automation.branchProtectionConfigured ? ['Branch protection configured on main'] : []),
    ...(automation.scheduleRegistered ? ['PR health monitor schedule registered (every 2 hours)'] : []),
  ];

  if (automatedActions.length > 0) {
    lines.push('');
    lines.push(pc.bold('Automated:'));
    for (const action of automatedActions) {
      lines.push(`  ${pc.green('✓')} ${action}`);
    }
  }

  // Failed automations
  if (automation.secretsFailed.length > 0 || automation.branchProtectionError) {
    lines.push('');
    lines.push(pc.bold('Automation failed (see GUARDIAN_SETUP.md):'));
    for (const s of automation.secretsFailed) {
      lines.push(`  ${pc.red('✗')} ${s}`);
    }
    if (automation.branchProtectionError) {
      lines.push(`  ${pc.red('✗')} Branch protection: ${automation.branchProtectionError}`);
    }
    if (automation.scheduleError) {
      lines.push(`  ${pc.red('✗')} PR monitor schedule: ${automation.scheduleError}`);
    }
  }

  // Manual steps
  if (summary.manualSteps.length > 0) {
    lines.push('');
    lines.push(pc.bold(`Remaining manual steps (${summary.manualSteps.length}):`));
    for (const step of summary.manualSteps) {
      lines.push(`  ${pc.yellow('→')} ${step}`);
    }
  }

  lines.push('');
  lines.push(`See ${pc.cyan('GUARDIAN_SETUP.md')} for details.`);

  note(lines.join('\n'), 'Guardian AI setup complete!');
}
