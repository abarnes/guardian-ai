import type { TemplateDefinition, ProjectConfig } from '../types.js';
import { TemplateCategory } from '../types.js';

const registry: TemplateDefinition[] = [];

export function registerTemplate(template: TemplateDefinition): void {
  registry.push(template);
}

export function registerTemplates(templates: TemplateDefinition[]): void {
  registry.push(...templates);
}

export function getApplicableTemplates(config: ProjectConfig): TemplateDefinition[] {
  return registry.filter((t) => t.applicableWhen(config));
}

export function getTemplatesByCategory(
  config: ProjectConfig,
  category: TemplateCategory,
): TemplateDefinition[] {
  return getApplicableTemplates(config).filter((t) => t.category === category);
}

export function getAllRegisteredTemplates(): TemplateDefinition[] {
  return [...registry];
}

export function clearRegistry(): void {
  registry.length = 0;
}
