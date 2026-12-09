import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Eye,
  FolderKanban,
  Globe,
  Image,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Phone,
  RefreshCw,
  Save,
  Share2,
  User,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  loadStoredGitHubConfig,
  saveStoredGitHubConfig,
} from '../../config/github';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  fetchPortfolioFromGitHub,
  savePortfolioToGitHub,
  verifyRepositoryAccess,
} from '../../services/githubApi';
import type { GitHubConfig, GitHubRepoInfo, PortfolioData } from '../../types/portfolio';
import { GitHubAuthScreen } from '../../admin/components/GitHubAuthScreen';
import { ContactModule } from '../../admin/modules/ContactModule';
import { GalleryModule } from '../../admin/modules/GalleryModule';
import { OverviewModule, type AdminModuleId } from '../../admin/modules/OverviewModule';
import { ProductsModule } from '../../admin/modules/ProductsModule';
import { ProfileModule } from '../../admin/modules/ProfileModule';
import { ProjectsModule } from '../../admin/modules/ProjectsModule';
import { ServicesModule } from '../../admin/modules/ServicesModule';
import { SocialLinksModule } from '../../admin/modules/SocialLinksModule';
import { TestimonialsModule } from '../../admin/modules/TestimonialsModule';
import { WebsiteSettingsModule } from '../../admin/modules/WebsiteSettingsModule';

const SIDEBAR_ITEMS: Array<{
  id: AdminModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'projects', label: 'Portfolio Projects', icon: FolderKanban },
  { id: 'products', label: 'Product Showcase', icon: Package },
  { id: 'gallery', label: 'Gallery Management', icon: Image },
  { id: 'services', label: 'Services Management', icon: Briefcase },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'contact', label: 'Contact Settings', icon: Phone },
  { id: 'socials', label: 'Social Links', icon: Share2 },
  { id: 'website', label: 'Website Settings', icon: Globe },
];

export function AdminPage() {
  const navigate = useNavigate();
  const { data: publishedData, applyLocalPreview } = usePortfolio();

  const [githubConfig, setGithubConfig] = useState<GitHubConfig>(() => loadStoredGitHubConfig());
  // Token is strictly held in React memory state — never persisted in localStorage or logged.
  const [token, setToken] = useState<string | null>(null);
  const [connectedRepo, setConnectedRepo] = useState<GitHubRepoInfo | null>(null);
  const [currentSha, setCurrentSha] = useState<string | null>(null);
  const [isSandbox, setIsSandbox] = useState(false);

  const [authConnecting, setAuthConnecting] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeModule, setActiveModule] = useState<AdminModuleId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [draft, setDraft] = useState<PortfolioData>(publishedData);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [commitUrl, setCommitUrl] = useState('');
  const [saveError, setSaveError] = useState('');

  const updateDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setDraft((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setSaveMessage('');
    setSaveError('');
  };

  const handleConnectGitHub = async (config: GitHubConfig, pat: string) => {
    setAuthConnecting(true);
    setAuthError('');
    try {
      const repoInfo = await verifyRepositoryAccess(config, pat);
      saveStoredGitHubConfig(config);
      setGithubConfig(config);

      let loadedData = publishedData;
      let sha: string | null = null;
      try {
        const remote = await fetchPortfolioFromGitHub(config, pat);
        loadedData = remote.data;
        sha = remote.sha;
      } catch {
        // If portfolio.json does not yet exist in the target branch, allow seeding it on save.
        sha = null;
      }

      setToken(pat);
      setConnectedRepo(repoInfo);
      setCurrentSha(sha);
      setDraft(loadedData);
      setIsSandbox(false);
      setHasUnsavedChanges(false);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to connect to GitHub.');
    } finally {
      setAuthConnecting(false);
    }
  };

  const handleEnterSandbox = () => {
    setToken(null);
    setConnectedRepo(null);
    setCurrentSha(null);
    setDraft(publishedData);
    setIsSandbox(true);
    setHasUnsavedChanges(false);
    setSaveMessage('');
    setSaveError('');
  };

  const handleLogout = () => {
    // Wipe token and session state from memory immediately
    setToken(null);
    setConnectedRepo(null);
    setCurrentSha(null);
    setIsSandbox(false);
    setSaveMessage('');
    setCommitUrl('');
    setSaveError('');
  };

  const handleRefreshFromGitHub = async () => {
    if (!token) return;
    setRefreshing(true);
    setSaveError('');
    setSaveMessage('');
    try {
      const remote = await fetchPortfolioFromGitHub(githubConfig, token);
      setDraft(remote.data);
      setCurrentSha(remote.sha);
      setHasUnsavedChanges(false);
      applyLocalPreview(remote.data, false);
      setSaveMessage('Synced latest portfolio.json from GitHub.');
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to refresh from GitHub.');
    } finally {
      setRefreshing(false);
    }
  };

  const handlePublishToGitHub = async () => {
    setSaveError('');
    setSaveMessage('');
    setCommitUrl('');

    if (!token) {
      setSaveError(
        'Connect your GitHub Personal Access Token first to publish changes to the repository.'
      );
      return;
    }

    setSaving(true);
    try {
      const res = await savePortfolioToGitHub(
        githubConfig,
        token,
        draft,
        currentSha,
        'Update portfolio content via Admin CMS'
      );
      setCurrentSha(res.sha);
      setDraft(res.savedData);
      setHasUnsavedChanges(false);
      applyLocalPreview(res.savedData, false);
      setCommitUrl(res.commitUrl);
      setSaveMessage(
        'Published to GitHub repository. GitHub Actions will rebuild and deploy GitHub Pages shortly.'
      );
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to publish to GitHub.');
    } finally {
      setSaving(false);
    }
  };

  const handlePreviewSite = () => {
    applyLocalPreview(draft, true);
    navigate('/');
  };

  if (!token && !isSandbox) {
    return (
      <GitHubAuthScreen
        initialConfig={githubConfig}
        connecting={authConnecting}
        error={authError}
        onConnect={handleConnectGitHub}
        onEnterSandbox={handleEnterSandbox}
      />
    );
  }

  const activeItem = SIDEBAR_ITEMS.find((i) => i.id === activeModule);

  return (
    <div className="min-h-screen bg-[#090807] text-[#F8F4F0] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-white/[0.09] bg-[#15100E]">
        <div className="border-b border-white/[0.08] px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B24]">
            Admin CMS
          </p>
          <p className="mt-1 text-sm font-semibold tracking-wide text-[#F8F4F0]">
            {draft.profile.brandName}
          </p>
        </div>

        <nav aria-label="Admin modules" className="flex-1 space-y-1 p-3 overflow-y-auto">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveModule(item.id)}
                className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                  active
                    ? 'bg-[#FF6B24] text-[#090807] font-semibold'
                    : 'text-[#A69A92] hover:bg-[#1B1411] hover:text-[#F8F4F0]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.08] p-4 space-y-2">
          <button
            type="button"
            onClick={handlePreviewSite}
            className="flex w-full items-center justify-center gap-2 border border-white/[0.14] bg-[#090807] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0] hover:border-[#FF6B24]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview Live Site</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 border border-white/[0.08] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92] hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isSandbox ? 'Connect GitHub' : 'Disconnect Token'}</span>
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] bg-[#090807]/95 px-5 py-3.5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#15100E] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#A69A92]">
                <span>CMS</span>
                <span aria-hidden="true">/</span>
                <span className="truncate text-[#F8F4F0]">{activeItem?.label}</span>
                {hasUnsavedChanges && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#FF6B24]">Unsaved Draft</span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-[#A69A92] truncate">
                {isSandbox
                  ? 'Sandbox Mode (Local Preview Only — Connect GitHub Token to Publish)'
                  : `${connectedRepo?.fullName || `${githubConfig.owner}/${githubConfig.repo}`} (${githubConfig.branch})`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePreviewSite}
              className="inline-flex min-h-[40px] items-center gap-2 border border-white/[0.14] bg-[#15100E] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0] hover:border-[#FF6B24] lg:hidden"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>

            {token && (
              <button
                type="button"
                onClick={() => void handleRefreshFromGitHub()}
                disabled={refreshing}
                aria-label="Sync from GitHub"
                className="inline-flex min-h-[40px] items-center gap-2 border border-white/[0.14] bg-[#15100E] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0] hover:border-[#FF6B24] disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Sync</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void handlePublishToGitHub()}
              disabled={saving}
              className="inline-flex min-h-[40px] items-center gap-2 bg-[#FF6B24] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#090807] transition-colors hover:bg-[#ff7f42] disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  <span>Save &amp; Publish to GitHub</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-white/[0.09] bg-[#15100E] p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveModule(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2.5 text-left text-xs ${
                      active
                        ? 'bg-[#FF6B24] text-[#090807] font-semibold'
                        : 'bg-[#090807] text-[#A69A92]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex w-full items-center justify-center gap-2 border border-white/[0.1] py-2 text-xs uppercase tracking-[0.14em] text-[#A69A92]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isSandbox ? 'Connect GitHub' : 'Disconnect Token'}</span>
            </button>
          </div>
        )}

        {/* Status Banners */}
        {(saveMessage || saveError) && (
          <div className="px-5 pt-5 lg:px-8">
            {saveMessage && (
              <div className="flex flex-wrap items-center justify-between gap-3 border border-emerald-500/35 bg-emerald-950/35 px-4 py-3 text-xs text-emerald-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{saveMessage}</span>
                </div>
                {commitUrl && (
                  <a
                    href={commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline"
                  >
                    <span>View Commit</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}

            {saveError && (
              <div
                role="alert"
                className="border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-300"
              >
                {saveError}
              </div>
            )}
          </div>
        )}

        {/* Active Module Viewport */}
        <main className="flex-1 p-5 lg:p-8 max-w-6xl w-full">
          {activeModule === 'overview' && (
            <OverviewModule
              data={draft}
              connectedRepo={connectedRepo}
              githubConfig={githubConfig}
              isSandbox={isSandbox}
              onSelectModule={setActiveModule}
            />
          )}

          {activeModule === 'profile' && (
            <ProfileModule
              profile={draft.profile}
              about={draft.about}
              githubConfig={githubConfig}
              token={token}
              onChangeProfile={(profile) => updateDraft((prev) => ({ ...prev, profile }))}
              onChangeAbout={(about) => updateDraft((prev) => ({ ...prev, about }))}
            />
          )}

          {activeModule === 'projects' && (
            <ProjectsModule
              projects={draft.projects}
              githubConfig={githubConfig}
              token={token}
              onChange={(projects) => updateDraft((prev) => ({ ...prev, projects }))}
            />
          )}

          {activeModule === 'products' && (
            <ProductsModule
              products={draft.products}
              githubConfig={githubConfig}
              token={token}
              onChange={(products) => updateDraft((prev) => ({ ...prev, products }))}
            />
          )}

          {activeModule === 'gallery' && (
            <GalleryModule
              gallery={draft.gallery}
              githubConfig={githubConfig}
              token={token}
              onChange={(gallery) => updateDraft((prev) => ({ ...prev, gallery }))}
            />
          )}

          {activeModule === 'services' && (
            <ServicesModule
              services={draft.services}
              githubConfig={githubConfig}
              token={token}
              onChange={(services) => updateDraft((prev) => ({ ...prev, services }))}
            />
          )}

          {activeModule === 'testimonials' && (
            <TestimonialsModule
              testimonials={draft.testimonials}
              githubConfig={githubConfig}
              token={token}
              onChange={(testimonials) => updateDraft((prev) => ({ ...prev, testimonials }))}
            />
          )}

          {activeModule === 'contact' && (
            <ContactModule
              contact={draft.contact}
              onChange={(contact) => updateDraft((prev) => ({ ...prev, contact }))}
            />
          )}

          {activeModule === 'socials' && (
            <SocialLinksModule
              socialLinks={draft.socialLinks}
              onChange={(socialLinks) => updateDraft((prev) => ({ ...prev, socialLinks }))}
            />
          )}

          {activeModule === 'website' && (
            <WebsiteSettingsModule
              website={draft.website}
              processSteps={draft.process}
              portfolioData={draft}
              onChangeWebsite={(website) => updateDraft((prev) => ({ ...prev, website }))}
              onChangeProcess={(process) => updateDraft((prev) => ({ ...prev, process }))}
            />
          )}
        </main>
      </div>
    </div>
  );
}
