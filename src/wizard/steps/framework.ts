import { select } from '@clack/prompts';
import { Language, Framework } from '../../types.js';
import { getDefaultFramework } from '../defaults.js';

interface FrameworkOption {
  value: Framework;
  label: string;
  hint?: string;
}

const FRAMEWORK_OPTIONS: Record<Language, FrameworkOption[]> = {
  [Language.JavaScript]: [
    { value: Framework.React, label: 'React' },
    { value: Framework.Angular, label: 'Angular' },
    { value: Framework.Vue, label: 'Vue' },
    { value: Framework.Express, label: 'Express' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic JS config' },
  ],
  [Language.TypeScript]: [
    { value: Framework.React, label: 'React' },
    { value: Framework.NextJS, label: 'Next.js' },
    { value: Framework.Angular, label: 'Angular' },
    { value: Framework.NestJS, label: 'NestJS' },
    { value: Framework.Express, label: 'Express' },
    { value: Framework.Vue, label: 'Vue' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic TS config' },
  ],
  [Language.Python]: [
    { value: Framework.FastAPI, label: 'FastAPI' },
    { value: Framework.Django, label: 'Django' },
    { value: Framework.Flask, label: 'Flask' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic Python config' },
  ],
  [Language.Java]: [
    { value: Framework.SpringBoot, label: 'Spring Boot' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic Java config' },
  ],
  [Language.Kotlin]: [
    { value: Framework.SpringBoot, label: 'Spring Boot' },
    { value: Framework.Android, label: 'Android' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic Kotlin config' },
  ],
  [Language.Go]: [
    { value: Framework.None, label: 'Standard library / Other', hint: 'Generic Go config' },
  ],
  [Language.PHP]: [
    { value: Framework.Laravel, label: 'Laravel' },
    { value: Framework.Symfony, label: 'Symfony' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic PHP config' },
  ],
  [Language.Swift]: [
    { value: Framework.SwiftUI, label: 'SwiftUI' },
    { value: Framework.UIKit, label: 'UIKit' },
    { value: Framework.None, label: 'Other / None', hint: 'Library, CLI, or other' },
  ],
  [Language.ReactNative]: [
    { value: Framework.Expo, label: 'Expo' },
    { value: Framework.ReactNativeCLI, label: 'React Native CLI' },
  ],
  [Language.Ruby]: [
    { value: Framework.Rails, label: 'Rails' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic Ruby config' },
  ],
  [Language.Dart]: [
    { value: Framework.Flutter, label: 'Flutter' },
    { value: Framework.None, label: 'Other / None', hint: 'Generic Dart config' },
  ],
};

export async function selectFramework(language: Language): Promise<Framework> {
  const options = FRAMEWORK_OPTIONS[language];

  if (options.length === 1) {
    return options[0].value;
  }

  return (await select({
    message: 'What framework are you using?',
    initialValue: getDefaultFramework(language),
    options,
  })) as Framework;
}
