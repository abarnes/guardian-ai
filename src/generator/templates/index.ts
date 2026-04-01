import { registerTemplates } from '../template-registry.js';
import { setupTemplates } from './setup.js';
import { languageTemplates } from './language.js';
import { ciTemplates } from './ci.js';
import { hooksTemplates } from './hooks.js';
import { aiInstructionsTemplates } from './ai-instructions.js';
import { skillsTemplates } from './skills.js';
import { speckitTemplates } from './speckit.js';
import { pmTemplates } from './pm.js';
import { prAutomationTemplates } from './pr-automation.js';

export function registerAllTemplates(): void {
  registerTemplates(setupTemplates);
  registerTemplates(languageTemplates);
  registerTemplates(ciTemplates);
  registerTemplates(hooksTemplates);
  registerTemplates(aiInstructionsTemplates);
  registerTemplates(skillsTemplates);
  registerTemplates(speckitTemplates);
  registerTemplates(pmTemplates);
  registerTemplates(prAutomationTemplates);
}
