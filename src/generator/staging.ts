import { mkdtempSync, rmSync, renameSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { randomUUID } from 'node:crypto';

export class StagingDirectory {
  readonly path: string;
  private cleanupHandlers: Array<() => void> = [];

  constructor(targetDir: string) {
    this.path = mkdtempSync(join(targetDir, `.guardian-tmp-${randomUUID().slice(0, 8)}-`));
    this.registerCleanupHandlers();
  }

  private registerCleanupHandlers(): void {
    const handler = () => {
      this.cleanup();
      process.exit(1);
    };

    process.on('SIGINT', handler);
    process.on('SIGTERM', handler);
    this.cleanupHandlers.push(() => {
      process.removeListener('SIGINT', handler);
      process.removeListener('SIGTERM', handler);
    });
  }

  /**
   * Move a file from staging to the target directory.
   * Uses renameSync for atomic same-filesystem moves.
   */
  moveToTarget(stagingRelPath: string, targetPath: string): void {
    const sourcePath = join(this.path, stagingRelPath);
    const targetDir = dirname(targetPath);

    if (!existsSync(targetDir)) {
      mkdirSync(targetDir, { recursive: true });
    }

    renameSync(sourcePath, targetPath);
  }

  /**
   * Remove the staging directory and all contents.
   */
  cleanup(): void {
    try {
      if (existsSync(this.path)) {
        rmSync(this.path, { recursive: true, force: true });
      }
    } catch {
      // Best-effort cleanup
    }

    // Remove process handlers
    for (const unregister of this.cleanupHandlers) {
      unregister();
    }
    this.cleanupHandlers = [];
  }
}
