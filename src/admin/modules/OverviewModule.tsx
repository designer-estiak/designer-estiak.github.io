import React from 'react';
import { ArrowUpRight, FolderKanban, Image, MessageSquareQuote, Package } from 'lucide-react';
import type { GitHubConfig, GitHubRepoInfo, PortfolioData } from '../../types/portfolio';
import { computeOverviewMetrics } from '../../utils/portfolioLogic';

export type AdminModuleId =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'products'
  | 'gallery'
  | 'services'
  | 'testimonials'
  | 'contact'
  | 'socials'
  | 'website';

interface OverviewModuleProps {
  data: PortfolioData;
  connectedRepo: GitHubRepoInfo | null;
  githubConfig: GitHubConfig;
  isSandbox: boolean;
  onSelectModule: (module: AdminModuleId) => void;
}

export function OverviewModule({
  data,
  connectedRepo,
  githubConfig,
  isSandbox,
  onSelectModule,
}: OverviewModuleProps) {
  const metrics = computeOverviewMetrics(data);

  const cards = [
    {
      label: 'Total Projects',
      value: metrics.totalProjects,
      sub: `${metrics.publishedProjects} published`,
      icon: FolderKanban,
      target: 'projects' as AdminModuleId,
    },
    {
      label: 'Product Showcase',
      value: metrics.totalProducts,
      sub: `${metrics.publishedProducts} published`,
      icon: Package,
      target: 'products' as AdminModuleId,
    },
    {
      label: 'Gallery Items',
      value: metrics.totalGalleryItems,
      sub: 'Stills & frames',
      icon: Image,
      target: 'gallery' as AdminModuleId,
    },
    {
      label: 'Testimonials',
      value: metrics.totalTestimonials,
      sub: `${metrics.publishedTestimonials} published`,
      icon: MessageSquareQuote,
      target: 'testimonials' as AdminModuleId,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
          Workspace Overview
        </h2>
        <p className="mt-1 text-sm text-[#A69A92]">
          Real-time summary of your portfolio repository data.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onSelectModule(card.target)}
              className="group flex flex-col justify-between border border-white/[0.09] bg-[#15100E] p-6 text-left transition-colors hover:border-[#FF6B24]/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-[#FF6B24]" />
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-mono-tabular text-3xl font-semibold text-[#F8F4F0]">
                  {card.value}
                </span>
                <span className="text-xs text-[#A69A92] group-hover:text-[#FF6B24]">
                  {card.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Repository Connection Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-white/[0.09] bg-[#15100E] p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF6B24]">
            GitHub Repository Status
          </h3>
          <dl className="mt-4 divide-y divide-white/[0.07] text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-[#A69A92]">Mode</dt>
              <dd className="font-medium text-[#F8F4F0]">
                {isSandbox ? 'Local Sandbox (Not Connected)' : 'Connected via GitHub REST API'}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#A69A92]">Repository</dt>
              <dd className="font-mono-tabular text-[#F8F4F0]">
                {connectedRepo ? connectedRepo.fullName : `${githubConfig.owner}/${githubConfig.repo}`}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#A69A92]">Branch</dt>
              <dd className="font-mono-tabular text-[#F8F4F0]">{githubConfig.branch}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#A69A92]">Data File</dt>
              <dd className="font-mono-tabular text-[#F8F4F0]">{githubConfig.dataPath}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#A69A92]">Last Updated</dt>
              <dd className="font-mono-tabular text-[#A69A92]">
                {new Date(data.updatedAt).toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>

        <div className="border border-white/[0.09] bg-[#15100E] p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF6B24]">
            Quick Management
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { id: 'projects', title: 'Manage Projects', desc: 'Add reels, stills & design' },
                { id: 'products', title: 'Manage Products', desc: 'LUTs, presets & kits' },
                { id: 'profile', title: 'Profile & Hero', desc: 'Portrait & About copy' },
                { id: 'contact', title: 'Contact & Socials', desc: 'Phone, email & links' },
              ] as const
            ).map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => onSelectModule(action.id)}
                className="flex items-start justify-between border border-white/[0.08] bg-[#090807] p-4 text-left transition-colors hover:border-[#FF6B24]/50"
              >
                <div>
                  <p className="text-sm font-semibold text-[#F8F4F0]">{action.title}</p>
                  <p className="mt-1 text-xs text-[#A69A92]">{action.desc}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF6B24]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
