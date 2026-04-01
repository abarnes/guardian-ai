import { describe, it, expect, vi, afterEach } from 'vitest';
import { checkWritePermissions } from '../../../src/preflight/permissions.js';
import { mkdtempSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

describe('checkWritePermissions', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should pass for a writable directory', () => {
    const dir = mkdtempSync(join(tmpdir(), 'guardian-test-'));
    expect(() => checkWritePermissions(dir)).not.toThrow();
    rmdirSync(dir);
  });

  it('should exit with error for a non-existent directory', () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('process.exit called');
    });
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => checkWritePermissions('/nonexistent/path/that/does/not/exist')).toThrow(
      'process.exit called',
    );
    expect(exitSpy).toHaveBeenCalledWith(1);
  });
});
