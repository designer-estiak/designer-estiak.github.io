import React, { useState } from 'react';
import { ArrowLeft, Eye, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { GitHubConfig } from '../../types/portfolio';

interface GitHubAuthScreenProps {
  initialConfig: GitHubConfig;
  connecting: boolean;
  error: string;
  onConnect: (config: GitHubConfig, token: string) => Promise<void>;
  onEnterSandbox: () => void;
}

export function GitHubAuthScreen({
  initialConfig,
  connecting,
  error,
  onConnect,
  onEnterSandbox,
}: GitHubAuthScreenProps) {
  const [owner, setOwner] = useState(initialConfig.owner);
  const [repo, setRepo] = useState(initialConfig.repo);
  const [branch, setBranch] = useState(initialConfig.branch);
  const [dataPath, setDataPath] = useState(initialConfig.dataPath);
  const [token, setToken] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (!owner.trim() || !repo.trim() || !branch.trim()) {
      setLocalError('Repository owner, repository name, and branch are required.');
      return;
    }
    if (!token.trim()) {
      setLocalError('Enter your Fine-grained GitHub Personal Access Token to connect.');
      return;
    }

    await onConnect(
      {
        owner: owner.trim(),
        repo: repo.trim(),
        branch: branch.trim(),
        dataPath: dataPath.trim() || 'public/data/portfolio.json',
        uploadsDir: initialConfig.uploadsDir,
      },
      token.trim()
    );
  };

  return (
    <div className="min-h-screen bg-[#090807] text-[#F8F4F0] flex flex-col justify-center px-6 py-12">
      <div className="mx-auto w-full max-w-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A69A92] hover:text-[#FF6B24] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="mt-6 border border-white/[0.1] bg-[#15100E] p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#FF6B24]/40 bg-[#090807] text-[#FF6B24]">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
                Estiak Hasan CMS
              </p>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F8F4F0]">
                Connect GitHub Repository
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A69A92]">
            Manage projects, products, gallery assets, and site copy directly via the GitHub
            Contents API. Your Fine-grained Personal Access Token stays strictly in browser memory
            for this session and is never saved to localStorage.
          </p>

          <form onSubmit={(e) => void handleSubmit(e)} className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gh-owner"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]"
                >
                  GitHub Owner
                </label>
                <input
                  id="gh-owner"
                  type="text"
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  placeholder="username"
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gh-repo"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]"
                >
                  Repository Name
                </label>
                <input
                  id="gh-repo"
                  type="text"
                  value={repo}
                  onChange={(e) => setRepo(e.target.value)}
                  placeholder="portfolio"
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gh-branch"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]"
                >
                  Branch
                </label>
                <input
                  id="gh-branch"
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="main"
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gh-datapath"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]"
                >
                  Data JSON Path
                </label>
                <input
                  id="gh-datapath"
                  type="text"
                  value={dataPath}
                  onChange={(e) => setDataPath(e.target.value)}
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="gh-token"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]"
              >
                Fine-grained Personal Access Token
              </label>
              <input
                id="gh-token"
                type="password"
                autoComplete="off"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="github_pat_..."
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#A69A92]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#FF6B24]" />
                <span>
                  Scope token strictly to this single repository with Contents: Read and write.
                </span>
              </p>
            </div>

            {(localError || error) && (
              <div
                role="alert"
                className="border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-300"
              >
                {localError || error}
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                disabled={connecting}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#FF6B24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090807] transition-colors hover:bg-[#ff7f42] disabled:opacity-60"
              >
                {connecting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying Repository...</span>
                  </>
                ) : (
                  <span>Connect &amp; Load Data</span>
                )}
              </button>

              <button
                type="button"
                onClick={onEnterSandbox}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/[0.14] bg-[#090807] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24]"
              >
                <Eye className="h-4 w-4" />
                <span>Local Sandbox Preview</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
