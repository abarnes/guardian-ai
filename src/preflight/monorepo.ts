import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import pc from 'picocolors';

export function detectMonorepo(targetDir: string): boolean {
  let dir = dirname(targetDir);

  // Walk up parent directories looking for monorepo indicators
  while (dir !== dirname(dir)) {
    // Check for package.json with workspaces
    const pkgPath = join(dir, 'package.json');
    if (existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
        if (pkg.workspaces) {
          console.warn(
            pc.yellow(
              `Monorepo detected (workspaces in ${pkgPath}). CI pipeline generation will be skipped — integrate into the root pipeline manually.`,
            ),
          );
          return true;
        }
      } catch {
        // Ignore parse errors
      }
    }

    // Check for pnpm-workspace.yaml
    if (existsSync(join(dir, 'pnpm-workspace.yaml'))) {
      console.warn(
        pc.yellow(
          `Monorepo detected (pnpm-workspace.yaml in ${dir}). CI pipeline generation will be skipped — integrate into the root pipeline manually.`,
        ),
      );
      return true;
    }

    dir = dirname(dir);
  }

  return false;
}
