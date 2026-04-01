import ejs from 'ejs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import type { ProjectConfig } from '../types.js';
import { helpers } from '../utils/ejs-helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATES_ROOT = join(__dirname, '..', '..', 'templates');

export interface RenderContext extends ProjectConfig {
  helpers: typeof helpers;
}

export async function renderTemplate(
  templatePath: string,
  config: ProjectConfig,
): Promise<string> {
  const absolutePath = join(TEMPLATES_ROOT, templatePath);
  const context: RenderContext = {
    ...config,
    helpers,
  };

  return new Promise((resolve, reject) => {
    ejs.renderFile(absolutePath, context, { views: [TEMPLATES_ROOT] }, (err, str) => {
      if (err) reject(err);
      else resolve(str ?? '');
    });
  });
}

export function getTemplatesRoot(): string {
  return TEMPLATES_ROOT;
}
