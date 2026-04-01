import { describe, it, expect, vi, afterEach } from 'vitest';
import { detectMonorepo } from '../../../src/preflight/monorepo.js';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

describe('detectMonorepo', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return false for a standalone project', () => {
    const dir = mkdtempSync(join(tmpdir(), 'guardian-test-'));
    const subDir = join(dir, 'my-project');
    mkdirSync(subDir);

    expect(detectMonorepo(subDir)).toBe(false);
    rmSync(dir, { recursive: true });
  });

  it('should detect workspaces in parent package.json', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const dir = mkdtempSync(join(tmpdir(), 'guardian-test-'));
    const subDir = join(dir, 'packages', 'my-package');
    mkdirSync(subDir, { recursive: true });

    writeFileSync(
      join(dir, 'package.json'),
      JSON.stringify({ name: 'monorepo', workspaces: ['packages/*'] }),
    );

    expect(detectMonorepo(subDir)).toBe(true);
    rmSync(dir, { recursive: true });
  });

  it('should detect pnpm-workspace.yaml in parent', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const dir = mkdtempSync(join(tmpdir(), 'guardian-test-'));
    const subDir = join(dir, 'packages', 'my-package');
    mkdirSync(subDir, { recursive: true });

    writeFileSync(join(dir, 'pnpm-workspace.yaml'), 'packages:\n  - packages/*\n');

    expect(detectMonorepo(subDir)).toBe(true);
    rmSync(dir, { recursive: true });
  });
});
