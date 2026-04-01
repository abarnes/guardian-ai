import { execSync } from 'node:child_process';
import pc from 'picocolors';
import type { ProjectConfig, CredentialSet } from '../types.js';
import { CIPlatform } from '../types.js';

interface SecretEntry {
  name: string;
  value: string;
}

interface SecretsResult {
  injected: string[];
  failed: string[];
}

function buildSecretList(credentials: CredentialSet): SecretEntry[] {
  const secrets: SecretEntry[] = [];

  if (credentials.sonarToken) {
    secrets.push({ name: 'SONAR_TOKEN', value: credentials.sonarToken });
  }
  if (credentials.coderabbitApiKey) {
    secrets.push({ name: 'CODERABBIT_API_KEY', value: credentials.coderabbitApiKey });
  }
  if (credentials.codacyApiToken) {
    secrets.push({ name: 'CODACY_API_TOKEN', value: credentials.codacyApiToken });
  }
  if (credentials.deepsourceToken) {
    secrets.push({ name: 'DEEPSOURCE_DSN', value: credentials.deepsourceToken });
  }
  if (credentials.qodanaToken) {
    secrets.push({ name: 'QODANA_TOKEN', value: credentials.qodanaToken });
  }

  return secrets;
}

function injectGitHubSecret(name: string, value: string): void {
  execSync(`gh secret set ${name} --body ${JSON.stringify(value)}`, { stdio: 'pipe' });
}

function injectGitLabSecret(name: string, value: string): void {
  execSync(`glab variable set ${name} --masked --value ${JSON.stringify(value)}`, { stdio: 'pipe' });
}

function injectAzureSecret(name: string, value: string): void {
  execSync(
    `az pipelines variable create --name ${name} --value ${JSON.stringify(value)} --secret true`,
    { stdio: 'pipe' },
  );
}

function injectBitbucketSecret(name: string, value: string): void {
  // Bitbucket Cloud REST API — requires BITBUCKET_USERNAME and BITBUCKET_APP_PASSWORD env vars
  const username = process.env.BITBUCKET_USERNAME;
  const appPassword = process.env.BITBUCKET_APP_PASSWORD;
  const repoSlug = process.env.BITBUCKET_REPO_SLUG;
  const workspace = process.env.BITBUCKET_WORKSPACE;

  if (!username || !appPassword || !repoSlug || !workspace) {
    throw new Error(
      'Bitbucket automation requires BITBUCKET_USERNAME, BITBUCKET_APP_PASSWORD, BITBUCKET_WORKSPACE, and BITBUCKET_REPO_SLUG environment variables.',
    );
  }

  const url = `https://api.bitbucket.org/2.0/repositories/${workspace}/${repoSlug}/pipelines_config/variables/`;
  const payload = JSON.stringify({ key: name, value, secured: true });

  execSync(
    `curl -s -X POST -u "${username}:${appPassword}" -H "Content-Type: application/json" -d '${payload}' "${url}"`,
    { stdio: 'pipe' },
  );
}

export function injectSecrets(config: ProjectConfig): SecretsResult {
  const result: SecretsResult = { injected: [], failed: [] };
  const secrets = buildSecretList(config.credentials);

  if (secrets.length === 0) {
    console.log(pc.dim('No credentials to inject as CI secrets.'));
    return result;
  }

  console.log(pc.blue(`Injecting ${secrets.length} secret(s) into ${config.ciPlatform}...`));

  for (const secret of secrets) {
    try {
      switch (config.ciPlatform) {
        case CIPlatform.GitHubActions:
          injectGitHubSecret(secret.name, secret.value);
          break;
        case CIPlatform.GitLabCI:
          injectGitLabSecret(secret.name, secret.value);
          break;
        case CIPlatform.AzureDevOps:
          injectAzureSecret(secret.name, secret.value);
          break;
        case CIPlatform.BitbucketPipelines:
          injectBitbucketSecret(secret.name, secret.value);
          break;
      }

      result.injected.push(secret.name);
      console.log(pc.green(`  ✓ ${secret.name}`));
    } catch (error) {
      result.failed.push(secret.name);
      const message = error instanceof Error ? error.message : String(error);
      console.log(pc.red(`  ✗ ${secret.name}: ${message}`));
    }
  }

  return result;
}
