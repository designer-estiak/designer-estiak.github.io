import React from 'react';
import { Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';
import { SocialPlatformIcon } from '../../components/common/SocialPlatformIcon';

interface SocialLinksModuleProps {
  socialLinks: SocialLink[];
  onChange: (next: SocialLink[]) => void;
}

export function SocialLinksModule({ socialLinks, onChange }: SocialLinksModuleProps) {
  const addLink = () => {
    onChange([
      ...socialLinks,
      {
        id: `soc-${Date.now().toString(36)}`,
        platform: 'Website',
        label: 'Website',
        url: '',
        visible: true,
        order: socialLinks.length + 1,
      },
    ]);
  };

  const update = (id: string, patch: Partial<SocialLink>) => {
    onChange(socialLinks.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
            Social Links
          </h2>
          <p className="mt-1 text-sm text-[#A69A92]">
            Only links with a non-empty URL and visibility enabled appear on the public portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={addLink}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42] shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Social Link</span>
        </button>
      </div>

      <div className="space-y-3">
        {[...socialLinks]
          .sort((a, b) => a.order - b.order)
          .map((link) => (
            <div
              key={link.id}
              className="grid grid-cols-1 gap-3 border border-white/[0.09] bg-[#15100E] p-4 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-3 flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#FF6B24]">
                  <SocialPlatformIcon platform={link.platform} url={link.url} className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={link.platform}
                  onChange={(e) =>
                    update(link.id, { platform: e.target.value, label: e.target.value })
                  }
                  placeholder="Platform (e.g. Instagram)"
                  aria-label="Social platform name"
                  className="w-full border border-white/[0.12] bg-[#090807] px-3 py-2 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-7">
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => update(link.id, { url: e.target.value })}
                  placeholder="https://instagram.com/..."
                  aria-label={`${link.platform} URL`}
                  className="w-full border border-white/[0.12] bg-[#090807] px-3 py-2 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => update(link.id, { visible: !link.visible })}
                  aria-label={`Toggle visibility for ${link.platform}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807]"
                >
                  {link.visible ? (
                    <Eye className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-amber-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onChange(socialLinks.filter((s) => s.id !== link.id))}
                  aria-label={`Remove ${link.platform}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
