import { accessSync, constants } from 'node:fs';
import pc from 'picocolors';

export function checkWritePermissions(targetDir: string): void {
  try {
    accessSync(targetDir, constants.W_OK);
  } catch {
    console.error(pc.red(`Error: No write permission for ${targetDir}`));
    process.exit(1);
  }
}
