import { existsSync, readFileSync } from 'node:fs';
import { select, log } from '@clack/prompts';
import { formatDiff } from '../utils/diff.js';
import type { GeneratedArtifact } from '../types.js';

export type ConflictResolution = 'overwrite' | 'skip';

export async function resolveConflict(
  artifact: GeneratedArtifact,
): Promise<ConflictResolution> {
  if (!existsSync(artifact.outputPath)) {
    return 'overwrite';
  }

  const existingContent = readFileSync(artifact.outputPath, 'utf-8');

  // If content is identical, skip silently
  if (existingContent === artifact.content) {
    return 'skip';
  }

  let resolution: ConflictResolution | 'diff' = 'diff';

  while (resolution === 'diff') {
    const answer = await select({
      message: `File already exists: ${artifact.outputPath}`,
      options: [
        { value: 'overwrite' as const, label: 'Overwrite', hint: 'Replace with Guardian config' },
        { value: 'skip' as const, label: 'Skip', hint: 'Keep existing file' },
        { value: 'diff' as const, label: 'View diff', hint: 'See what would change' },
      ],
    });

    if (answer === 'diff') {
      const diffOutput = formatDiff(existingContent, artifact.content, artifact.outputPath);
      log.info(diffOutput);
    } else {
      resolution = answer as ConflictResolution;
    }
  }

  return resolution;
}

export async function resolveAllConflicts(
  artifacts: GeneratedArtifact[],
): Promise<GeneratedArtifact[]> {
  const resolved: GeneratedArtifact[] = [];

  for (const artifact of artifacts) {
    const resolution = await resolveConflict(artifact);
    resolved.push({
      ...artifact,
      conflictStatus: resolution === 'overwrite' ? 'overwrite' : 'skip',
    });
  }

  return resolved;
}
