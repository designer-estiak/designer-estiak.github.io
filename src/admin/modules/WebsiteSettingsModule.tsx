import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Copy, Check, Globe } from 'lucide-react';
import type { PortfolioData, ProcessStep, WebsiteSettings } from '../../types/portfolio';
import { DEFAULT_PORTFOLIO_DATA } from '../../services/portfolioService';
import { resolveAssetUrl } from '../../utils/portfolioLogic';
import {
  buildRobotsTxt,
  buildSitemapXml,
  evaluateSeoHealth,
  resolveCanonicalUrl,
} from '../../utils/seo';

interface WebsiteSettingsModuleProps {
  website: WebsiteSettings;
  processSteps: ProcessStep[];
  portfolioData?: PortfolioData;
  onChangeWebsite: (next: WebsiteSettings) => void;
  onChangeProcess: (next: ProcessStep[]) => void;
}

export function WebsiteSettingsModule({
  website,
  processSteps,
  portfolioData,
  onChangeWebsite,
  onChangeProcess,
}: WebsiteSettingsModuleProps) {
  const [copiedKey, setCopiedKey] = useState<'sitemap' | 'robots' | null>(null);

  const mergedData: PortfolioData = useMemo(
    () =>
      portfolioData
        ? { ...portfolioData, website }
        : { ...DEFAULT_PORTFOLIO_DATA, website },
    [portfolioData, website]
  );

  const seoHealth = useMemo(() => evaluateSeoHealth(mergedData), [mergedData]);

  const previewUrl = useMemo(
    () =>
      resolveCanonicalUrl(
        website.canonicalUrl,
        typeof window !== 'undefined' ? window.location.origin : 'https://estiakhasan.com',
        typeof window !== 'undefined' ? window.location.pathname : '/'
      ),
    [website.canonicalUrl]
  );

  const ogPreviewSrc = useMemo(
    () =>
      resolveAssetUrl(
        website.ogImage || mergedData.profile.heroImage,
        import.meta.env.BASE_URL || './'
      ),
    [website.ogImage, mergedData.profile.heroImage]
  );

  const copySnippet = async (kind: 'sitemap' | 'robots', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(kind);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const updateStep = (id: string, patch: Partial<ProcessStep>) => {
    onChangeProcess(processSteps.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const titleLen = website.seoTitle.trim().length;
  const descLen = website.seoDescription.trim().length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
          Website Settings, SEO &amp; Process
        </h2>
        <p className="mt-1 text-sm text-[#A69A92]">
          Configure Google SERP metadata, canonical URL, OpenGraph cards, Schema.org structured data, and your five-step creative workflow.
        </p>
      </div>

      {/* SEO & Visibility */}
      <div className="space-y-5 border border-white/[0.09] bg-[#15100E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
            Search &amp; Social SEO Configuration
          </h3>
          <span className="border border-[#FF6B24]/40 bg-[#FF6B24]/10 px-3 py-1 font-mono-tabular text-xs font-semibold text-[#FF6B24]">
            SEO Readiness: {seoHealth.score}%
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Page Title (&lt;title&gt;)
              </label>
              <span
                className={`font-mono-tabular text-[11px] ${
                  titleLen >= 30 && titleLen <= 60 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {titleLen}/60 chars
              </span>
            </div>
            <input
              type="text"
              value={website.seoTitle}
              onChange={(e) => onChangeWebsite({ ...website, seoTitle: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Canonical Production URL (HTTPS)
            </label>
            <input
              type="url"
              placeholder="https://estiakhasan.com/"
              value={website.canonicalUrl}
              onChange={(e) => onChangeWebsite({ ...website, canonicalUrl: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Meta Description
            </label>
            <span
              className={`font-mono-tabular text-[11px] ${
                descLen >= 120 && descLen <= 160 ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {descLen}/160 chars
            </span>
          </div>
          <textarea
            rows={2}
            value={website.seoDescription}
            onChange={(e) => onChangeWebsite({ ...website, seoDescription: e.target.value })}
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              OpenGraph Social Share Image Path / URL
            </label>
            <input
              type="text"
              value={website.ogImage}
              onChange={(e) => onChangeWebsite({ ...website, ogImage: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Footer Tagline
            </label>
            <input
              type="text"
              value={website.footerTagline}
              onChange={(e) => onChangeWebsite({ ...website, footerTagline: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>
        </div>

        {/* Live Google Search & Social Card Previews */}
        <div className="grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-5 lg:grid-cols-2">
          <div className="border border-white/[0.08] bg-[#090807] p-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A69A92]">
              <Globe className="h-3.5 w-3.5 text-[#FF6B24]" />
              <span>Google Search Snippet Preview</span>
            </p>
            <div className="mt-3 space-y-1">
              <p className="truncate text-xs text-[#A69A92]">{previewUrl}</p>
              <p className="text-base font-medium leading-snug text-[#8ab4f8]">
                {website.seoTitle || 'Estiak Hasan'}
              </p>
              <p className="line-clamp-2 text-xs leading-relaxed text-[#bdc1c6]">
                {website.seoDescription}
              </p>
            </div>
          </div>

          <div className="border border-white/[0.08] bg-[#090807] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A69A92]">
              Social Link Card Preview (OpenGraph / X)
            </p>
            <div className="mt-3 flex items-center gap-3.5">
              {ogPreviewSrc ? (
                <img
                  src={ogPreviewSrc}
                  alt="Social card thumbnail"
                  className="h-16 w-24 shrink-0 border border-white/[0.1] object-cover"
                />
              ) : (
                <div className="h-16 w-24 shrink-0 border border-white/[0.1] bg-[#15100E]" />
              )}
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#F8F4F0]">
                  {website.seoTitle}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-[#A69A92]">
                  {website.seoDescription}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SEO Audit Checklist + Crawl Files Generator */}
        <div className="grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
          {seoHealth.checks.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-2.5 border border-white/[0.06] bg-[#090807] px-3.5 py-2.5"
            >
              {item.passed ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#F8F4F0]">{item.label}</p>
                <p className="truncate text-[11px] text-[#A69A92]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() =>
              void copySnippet(
                'sitemap',
                buildSitemapXml(previewUrl, mergedData.updatedAt)
              )
            }
            className="inline-flex items-center gap-2 border border-white/[0.14] bg-[#090807] px-3.5 py-2 text-xs font-medium text-[#F8F4F0] hover:border-[#FF6B24]"
          >
            {copiedKey === 'sitemap' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#FF6B24]" />
            )}
            <span>Copy Production sitemap.xml</span>
          </button>

          <button
            type="button"
            onClick={() => void copySnippet('robots', buildRobotsTxt(previewUrl))}
            className="inline-flex items-center gap-2 border border-white/[0.14] bg-[#090807] px-3.5 py-2 text-xs font-medium text-[#F8F4F0] hover:border-[#FF6B24]"
          >
            {copiedKey === 'robots' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#FF6B24]" />
            )}
            <span>Copy Production robots.txt</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
          {(
            [
              { key: 'showPreloader', label: 'Enable Intro Preloader Animation' },
              { key: 'showProductsSection', label: 'Show Product Showcase Section' },
              { key: 'showProcessSection', label: 'Show Creative Process Section' },
              { key: 'showTestimonialsSection', label: 'Show Testimonials Section' },
            ] as const
          ).map((toggle) => (
            <label
              key={toggle.key}
              className="inline-flex items-center gap-2.5 text-sm text-[#F8F4F0] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={website[toggle.key]}
                onChange={(e) =>
                  onChangeWebsite({ ...website, [toggle.key]: e.target.checked })
                }
                className="h-4 w-4 accent-[#FF6B24]"
              />
              <span>{toggle.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Creative Process Steps */}
      <div className="space-y-4 border border-white/[0.09] bg-[#15100E] p-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
          Creative Process Steps (01–05)
        </h3>

        <div className="space-y-4">
          {[...processSteps]
            .sort((a, b) => a.order - b.order)
            .map((step) => (
              <div
                key={step.id}
                className="grid grid-cols-1 gap-3 border border-white/[0.08] bg-[#090807] p-4 sm:grid-cols-12"
              >
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={step.number}
                    onChange={(e) => updateStep(step.id, { number: e.target.value })}
                    aria-label="Step number"
                    className="w-full border border-white/[0.12] bg-[#15100E] px-3 py-2 font-mono-tabular text-sm text-[#FF6B24] focus:border-[#FF6B24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => updateStep(step.id, { title: e.target.value })}
                    aria-label="Step title"
                    className="w-full border border-white/[0.12] bg-[#15100E] px-3 py-2 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-6">
                  <input
                    type="text"
                    value={step.description}
                    onChange={(e) => updateStep(step.id, { description: e.target.value })}
                    aria-label="Step description"
                    className="w-full border border-white/[0.12] bg-[#15100E] px-3 py-2 text-sm text-[#A69A92] focus:border-[#FF6B24] focus:outline-none"
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
