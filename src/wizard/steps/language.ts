import { select } from '@clack/prompts';
import { Language } from '../../types.js';
import { DEFAULT_LANGUAGE } from '../defaults.js';

export async function selectLanguage(): Promise<Language> {
  return (await select({
    message: 'What language is your project?',
    initialValue: DEFAULT_LANGUAGE,
    options: [
      { value: Language.TypeScript, label: 'TypeScript' },
      { value: Language.JavaScript, label: 'JavaScript' },
      { value: Language.Python, label: 'Python' },
      { value: Language.Java, label: 'Java' },
      { value: Language.Kotlin, label: 'Kotlin' },
      { value: Language.Go, label: 'Go' },
      { value: Language.PHP, label: 'PHP' },
      { value: Language.Swift, label: 'Swift' },
      { value: Language.ReactNative, label: 'React Native' },
      { value: Language.Ruby, label: 'Ruby' },
      { value: Language.Dart, label: 'Dart' },
    ],
  })) as Language;
}
