import type { GitHubConfig, GitHubRepoInfo, PortfolioData } from '../types/portfolio';
import { base64ToUtf8, utf8ToBase64 } from '../utils/portfolioLogic';

const GITHUB_API_BASE = 'https://api.github.com';

export class GitHubApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
  }
}

function buildHeaders(token: string): HeadersInit {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token.trim()}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const json = (await response.json()) as { message?: string };
    if (response.status === 401) {
      return 'Authentication failed (401). Please check that your Fine-grained Personal Access Token is valid and not expired.';
    }
    if (response.status === 403) {
      return 'Permission denied (403). Ensure your token grants Contents: Read and write permission on this repository.';
    }
    if (response.status === 404) {
      return 'Repository, branch, or file path not found (404). Verify the owner, repository name, and branch.';
    }
    if (response.status === 409) {
      return 'File conflict (409). The repository was updated elsewhere—refresh data from GitHub and try saving again.';
    }
    return json.message || `GitHub API returned status ${response.status}.`;
  } catch {
    return `GitHub API returned status ${response.status}.`;
  }
}

export async function verifyRepositoryAccess(
  config: GitHubConfig,
  token: string
): Promise<GitHubRepoInfo> {
  const owner = encodeURIComponent(config.owner.trim());
  const repo = encodeURIComponent(config.repo.trim());

  const res = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}`, {
    headers: buildHeaders(token),
  });

  if (!res.ok) {
    throw new GitHubApiError(await parseErrorMessage(res), res.status);
  }

  const data = (await res.json()) as {
    full_name: string;
    default_branch: string;
    private: boolean;
    permissions?: { push?: boolean; pull?: boolean; admin?: boolean };
    html_url: string;
  };

  return {
    fullName: data.full_name,
    defaultBranch: data.default_branch,
    private: data.private,
    permissions: data.permissions,
    htmlUrl: data.html_url,
  };
}

export async function fetchGitHubFile(
  config: GitHubConfig,
  token: string,
  path: string
): Promise<{ content: string; sha: string }> {
  const owner = encodeURIComponent(config.owner.trim());
  const repo = encodeURIComponent(config.repo.trim());
  const cleanPath = path.replace(/^\/+/, '');
  const branch = encodeURIComponent(config.branch.trim());

  const res = await fetch(
    `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${cleanPath}?ref=${branch}`,
    {
      headers: buildHeaders(token),
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    throw new GitHubApiError(await parseErrorMessage(res), res.status);
  }

  const data = (await res.json()) as { content?: string; sha: string; encoding?: string };
  if (!data.content || !data.sha) {
    throw new GitHubApiError('Unexpected response from GitHub Contents API.', 500);
  }

  return {
    content: base64ToUtf8(data.content),
    sha: data.sha,
  };
}

export async function putGitHubFile(
  config: GitHubConfig,
  token: string,
  params: {
    path: string;
    base64Content: string;
    message: string;
    sha?: string;
  }
): Promise<{ sha: string; commitUrl: string }> {
  const owner = encodeURIComponent(config.owner.trim());
  const repo = encodeURIComponent(config.repo.trim());
  const cleanPath = params.path.replace(/^\/+/, '');

  const body: Record<string, string> = {
    message: params.message,
    content: params.base64Content,
    branch: config.branch.trim(),
  };
  if (params.sha) {
    body.sha = params.sha;
  }

  const res = await fetch(
    `${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/${cleanPath}`,
    {
      method: 'PUT',
      headers: {
        ...buildHeaders(token),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    throw new GitHubApiError(await parseErrorMessage(res), res.status);
  }

  const json = (await res.json()) as {
    content?: { sha?: string };
    commit?: { html_url?: string };
  };

  return {
    sha: json.content?.sha || '',
    commitUrl: json.commit?.html_url || '',
  };
}

export async function fetchPortfolioFromGitHub(
  config: GitHubConfig,
  token: string
): Promise<{ data: PortfolioData; sha: string }> {
  const { content, sha } = await fetchGitHubFile(config, token, config.dataPath);
  const parsed = JSON.parse(content) as PortfolioData;
  return { data: parsed, sha };
}

export async function savePortfolioToGitHub(
  config: GitHubConfig,
  token: string,
  data: PortfolioData,
  currentSha: string | null,
  commitMessage: string
): Promise<{ sha: string; commitUrl: string; savedData: PortfolioData }> {
  let activeSha = currentSha;

  // Ensure we have the latest SHA if not yet loaded
  if (!activeSha) {
    try {
      const existing = await fetchGitHubFile(config, token, config.dataPath);
      activeSha = existing.sha;
    } catch (err) {
      if (err instanceof GitHubApiError && err.status === 404) {
        activeSha = null;
      } else {
        throw err;
      }
    }
  }

  const updatedPayload: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  const formattedJson = `${JSON.stringify(updatedPayload, null, 2)}\n`;
  const base64Content = utf8ToBase64(formattedJson);

  const result = await putGitHubFile(config, token, {
    path: config.dataPath,
    base64Content,
    message: commitMessage,
    sha: activeSha || undefined,
  });

  return {
    sha: result.sha,
    commitUrl: result.commitUrl,
    savedData: updatedPayload,
  };
}

export async function uploadImageAssetToGitHub(
  config: GitHubConfig,
  token: string,
  params: {
    filename: string;
    base64Data: string;
    commitMessage?: string;
  }
): Promise<{ repoPath: string; publicRelativePath: string; sha: string; commitUrl: string }> {
  const uploadsDir = config.uploadsDir.replace(/^\/+|\/+$/g, '');
  const repoPath = `${uploadsDir}/${params.filename}`;
  const publicRelativePath = repoPath.startsWith('public/')
    ? repoPath.slice('public/'.length)
    : repoPath;

  const result = await putGitHubFile(config, token, {
    path: repoPath,
    base64Content: params.base64Data,
    message: params.commitMessage || `Upload media asset ${params.filename}`,
  });

  return {
    repoPath,
    publicRelativePath,
    sha: result.sha,
    commitUrl: result.commitUrl,
  };
}
