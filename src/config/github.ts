import type { GitHubConfig } from '../types/portfolio';

/**
 * Non-secret GitHub repository configuration for the owner-operated static CMS.
 * NEVER place a Personal Access Token in this file or any bundled environment variable.
 * The owner provides a Fine-grained Personal Access Token manually in the Admin UI,
 * where it is held strictly in React memory for the current session.
 */
export const DEFAULT_GITHUB_CONFIG: GitHubConfig = {
  owner: 'designer-estiak',
  repo: 'designer-estiak.github.io',
  branch: 'main',
  dataPath: 'public/data/portfolio.json',
  uploadsDir: 'public/uploads',
};

const NON_SECRET_REPO_STORAGE_KEY = 'eh_cms_repo_config_v1';

export function loadStoredGitHubConfig(): GitHubConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_GITHUB_CONFIG;
  }
  try {
    const raw = window.localStorage.getItem(NON_SECRET_REPO_STORAGE_KEY);
    if (!raw) return DEFAULT_GITHUB_CONFIG;
    const parsed = JSON.parse(raw) as Partial<GitHubConfig>;
    return {
      owner: parsed.owner?.trim() || DEFAULT_GITHUB_CONFIG.owner,
      repo: parsed.repo?.trim() || DEFAULT_GITHUB_CONFIG.repo,
      branch: parsed.branch?.trim() || DEFAULT_GITHUB_CONFIG.branch,
      dataPath: parsed.dataPath?.trim() || DEFAULT_GITHUB_CONFIG.dataPath,
      uploadsDir: parsed.uploadsDir?.trim() || DEFAULT_GITHUB_CONFIG.uploadsDir,
    };
  } catch {
    return DEFAULT_GITHUB_CONFIG;
  }
}

export function saveStoredGitHubConfig(config: GitHubConfig): void {
  if (typeof window === 'undefined') return;
  try {
    // Only non-secret repository coordinates are persisted; never tokens.
    const safeConfig: GitHubConfig = {
      owner: config.owner.trim(),
      repo: config.repo.trim(),
      branch: config.branch.trim() || 'main',
      dataPath: config.dataPath.trim() || DEFAULT_GITHUB_CONFIG.dataPath,
      uploadsDir: config.uploadsDir.trim() || DEFAULT_GITHUB_CONFIG.uploadsDir,
    };
    window.localStorage.setItem(NON_SECRET_REPO_STORAGE_KEY, JSON.stringify(safeConfig));
  } catch {
    // Ignore storage quota errors
  }
}
