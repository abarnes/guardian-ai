export function indent(text: string, level: number): string {
  const spaces = ' '.repeat(level * 2);
  return text
    .split('\n')
    .map((line) => (line.trim() ? spaces + line : line))
    .join('\n');
}

export function comment(text: string, style: 'hash' | 'slash' | 'xml'): string {
  switch (style) {
    case 'hash':
      return text
        .split('\n')
        .map((line) => `# ${line}`)
        .join('\n');
    case 'slash':
      return text
        .split('\n')
        .map((line) => `// ${line}`)
        .join('\n');
    case 'xml':
      return `<!-- ${text} -->`;
  }
}

export function toYaml(obj: object, indentLevel = 0): string {
  const spaces = ' '.repeat(indentLevel * 2);
  const lines: string[] = [];

  for (const [key, value] of Object.entries(obj)) {
    if (Array.isArray(value)) {
      lines.push(`${spaces}${key}:`);
      for (const item of value) {
        if (typeof item === 'object' && item !== null) {
          lines.push(`${spaces}  - ${toYaml(item, indentLevel + 2).trim()}`);
        } else {
          lines.push(`${spaces}  - ${item}`);
        }
      }
    } else if (typeof value === 'object' && value !== null) {
      lines.push(`${spaces}${key}:`);
      lines.push(toYaml(value, indentLevel + 1));
    } else {
      lines.push(`${spaces}${key}: ${value}`);
    }
  }

  return lines.join('\n');
}

export function toJson(obj: object): string {
  return JSON.stringify(obj, null, 2);
}

export const helpers = { indent, comment, yaml: toYaml, json: toJson };
