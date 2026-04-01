import { confirm } from '@clack/prompts';

export async function selectSpeckit(): Promise<boolean> {
  return (await confirm({
    message: 'Enable spec-driven design tooling (speckit)?',
    initialValue: true,
  })) as boolean;
}
