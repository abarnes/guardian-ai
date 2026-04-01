#!/usr/bin/env node

import { Command } from 'commander';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { outro } from '@clack/prompts';
import pc from 'picocolors';
import { runPreflightChecks } from './preflight/index.js';
import { runWizard } from './wizard/index.js';
import { generateProject } from './generator/index.js';
import { displaySummary } from './utils/summary.js';
import { registerAllTemplates } from './generator/templates/index.js';
import { runAutomation } from './automation/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf-8'));

const program = new Command();

program
  .name('guardian-ai')
  .description('Bootstrap production-grade quality assurance pipelines for AI-assisted development')
  .version(pkg.version);

program
  .command('init')
  .description('Initialize a new project with Guardian AI quality pipeline')
  .action(async () => {
    const targetDir = resolve(process.cwd());

    try {
      // 0. Register all templates
      registerAllTemplates();

      // 1. Preflight checks
      const preflight = runPreflightChecks(targetDir);

      // 2. Interactive wizard
      const config = await runWizard(targetDir, {
        monorepoDetected: preflight.monorepoDetected,
        gitInitialized: preflight.gitInitialized,
      });

      // 3. Generate configuration files
      const summary = await generateProject(config, targetDir);

      // 4. Post-generation automation
      summary.automation = await runAutomation(config);

      // 5. Display summary
      displaySummary(summary);
      outro(pc.green('Done! Your quality pipeline is ready.'));
    } catch (error) {
      if (error instanceof Error && error.message !== 'process.exit called') {
        console.error(pc.red(`Error: ${error.message}`));
      }
      process.exit(1);
    }
  });

program.parse();
