import { describe, it, expect, vi, afterEach } from 'vitest';
import { checkNodeVersion } from '../../../src/preflight/node-version.js';

describe('checkNodeVersion', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should pass when Node.js version is >= 18', () => {
    expect(() => checkNodeVersion()).not.toThrow();
  });

  it('should exit with error when Node.js version is < 18', () => {
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation(() => {
      throw new Error('process.exit called');
    });
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Mock process.versions.node
    const originalVersions = process.versions;
    Object.defineProperty(process, 'versions', {
      value: { ...originalVersions, node: '16.14.0' },
      configurable: true,
    });

    expect(() => checkNodeVersion()).toThrow('process.exit called');
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(errorSpy).toHaveBeenCalled();

    // Restore
    Object.defineProperty(process, 'versions', {
      value: originalVersions,
      configurable: true,
    });
  });
});
