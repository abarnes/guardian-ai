const PROJECT_NAME_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;

export function validateProjectName(value: string | undefined): string | undefined {
  if (!value || !value.trim()) {
    return 'Project name is required';
  }
  if (value.length > 214) {
    return 'Project name must be 214 characters or fewer';
  }
  if (!PROJECT_NAME_REGEX.test(value)) {
    return 'Project name must start with a letter or number and contain only letters, numbers, dots, hyphens, or underscores';
  }
  return undefined;
}
