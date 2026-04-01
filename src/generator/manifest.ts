import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ProjectConfig } from '../types.js';

const MANIFEST_FILE = '.guardian-manifest.json';

interface GuardianManifest {
  version: string;
  generatedAt: string;
  files: string[];
  config: Partial<ProjectConfig>;
}

export function readManifest(targetDir: string): GuardianManifest | null {
  const manifestPath = join(targetDir, MANIFEST_FILE);
  if (!existsSync(manifestPath)) {
    return null;
  }
  try {
    return JSON.parse(readFileSync(manifestPath, 'utf-8'));
  } catch {
    return null;
  }
}

export function writeManifest(
  targetDir: string,
  files: string[],
  config: ProjectConfig,
): void {
  const manifest: GuardianManifest = {
    version: '1',
    generatedAt: new Date().toISOString(),
    files,
    config: {
      language: config.language,
      framework: config.framework,
      ciPlatform: config.ciPlatform,
      linter: config.linter,
      testFramework: config.testFramework,
      staticAnalysis: config.staticAnalysis,
      secretDetection: config.secretDetection,
      aiReviewTools: config.aiReviewTools,
      aiAssistants: config.aiAssistants,
      pmIntegration: config.pmIntegration,
      speckit: config.speckit,
    },
  };

  writeFileSync(join(targetDir, MANIFEST_FILE), JSON.stringify(manifest, null, 2) + '\n', 'utf-8');
}
