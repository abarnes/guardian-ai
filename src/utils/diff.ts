import { createTwoFilesPatch } from 'diff';
import pc from 'picocolors';

export function formatDiff(existingContent: string, newContent: string, filePath: string): string {
  const patch = createTwoFilesPatch(
    `a/${filePath}`,
    `b/${filePath}`,
    existingContent,
    newContent,
  );

  return patch
    .split('\n')
    .map((line) => {
      if (line.startsWith('+') && !line.startsWith('+++')) {
        return pc.green(line);
      }
      if (line.startsWith('-') && !line.startsWith('---')) {
        return pc.red(line);
      }
      if (line.startsWith('@@')) {
        return pc.cyan(line);
      }
      return line;
    })
    .join('\n');
}
