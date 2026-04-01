import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { spinner } from '@clack/prompts';
import type { ProjectConfig, GeneratedArtifact, GenerationSummary } from '../types.js';
import { getApplicableTemplates } from './template-registry.js';
import { renderTemplate } from './renderer.js';
import { StagingDirectory } from './staging.js';
import { resolveAllConflicts } from './conflict.js';
import { writeManifest } from './manifest.js';

export async function generateProject(
  config: ProjectConfig,
  targetDir: string,
): Promise<GenerationSummary> {
  const s = spinner();
  const staging = new StagingDirectory(targetDir);

  try {
    // 1. Filter applicable templates
    const templates = getApplicableTemplates(config);
    s.start(`Generating ${templates.length} configuration files...`);

    // 2. Render all templates to staging
    const artifacts: GeneratedArtifact[] = [];

    for (const template of templates) {
      const content = await renderTemplate(template.sourceFile, config);
      const outputPath = join(targetDir, template.outputPath);
      const stagingRelPath = template.outputPath;
      const stagingAbsPath = join(staging.path, stagingRelPath);

      // Ensure staging subdirectory exists
      mkdirSync(dirname(stagingAbsPath), { recursive: true });
      writeFileSync(stagingAbsPath, content, 'utf-8');

      artifacts.push({
        templateId: template.id,
        outputPath,
        content,
        conflictStatus: 'pending',
        isSkill: template.category === 'skill',
      });
    }

    s.stop('Templates rendered.');

    // 3. Resolve conflicts
    const resolved = await resolveAllConflicts(artifacts);

    // 4. Move approved files from staging to target
    const createdFiles: string[] = [];
    const skippedFiles: string[] = [];

    for (const artifact of resolved) {
      if (artifact.conflictStatus === 'skip') {
        skippedFiles.push(relative(targetDir, artifact.outputPath));
        continue;
      }

      const targetPath = artifact.outputPath;
      mkdirSync(dirname(targetPath), { recursive: true });
      writeFileSync(targetPath, artifact.content, 'utf-8');
      createdFiles.push(relative(targetDir, targetPath));
    }

    // 5. Write manifest for re-run detection
    writeManifest(targetDir, createdFiles, config);

    // 6. Cleanup staging
    staging.cleanup();

    return {
      createdFiles,
      skippedFiles,
      automation: {
        secretsInjected: [],
        secretsFailed: [],
        branchProtectionConfigured: false,
        branchProtectionError: null,
        scheduleRegistered: false,
        scheduleError: null,
      },
      manualSteps: [],
    };
  } catch (error) {
    staging.cleanup();
    throw error;
  }
}
