import pc from 'picocolors';

const MIN_NODE_VERSION = 18;

export function checkNodeVersion(): void {
  const current = process.versions.node;
  const major = parseInt(current.split('.')[0], 10);

  if (major < MIN_NODE_VERSION) {
    console.error(
      pc.red(`Error: Node.js v${MIN_NODE_VERSION}+ required (found v${current})`),
    );
    process.exit(1);
  }
}
