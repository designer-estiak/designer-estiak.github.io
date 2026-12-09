import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { GitHubConfig, ServiceItem } from '../../types/portfolio';
import { ImageUploader } from '../components/ImageUploader';

interface ServicesModuleProps {
  services: ServiceItem[];
  githubConfig: GitHubConfig;
  token: string | null;
  onChange: (next: ServiceItem[]) => void;
}

export function ServicesModule({
  services,
  githubConfig,
  token,
  onChange,
}: ServicesModuleProps) {
  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    onChange(services.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
          Services Management
        </h2>
        <p className="mt-1 text-sm text-[#A69A92]">
          Customize descriptions, deliverables, cover imagery, and visibility for your creative disciplines.
        </p>
      </div>

      <div className="space-y-6">
        {[...services]
          .sort((a, b) => a.order - b.order)
          .map((srv) => (
            <div key={srv.id} className="space-y-5 border border-white/[0.09] bg-[#15100E] p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="text-lg font-semibold text-[#F8F4F0]">{srv.title}</h3>
                <button
                  type="button"
                  onClick={() => updateService(srv.id, { published: !srv.published })}
                  className="inline-flex items-center gap-2 border border-white/[0.12] bg-[#090807] px-3 py-1.5 text-xs text-[#F8F4F0]"
                >
                  {srv.published ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Published</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-amber-400" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                    Service Title
                  </label>
                  <input
                    type="text"
                    value={srv.title}
                    onChange={(e) => updateService(srv.id, { title: e.target.value })}
                    className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={srv.subtitle}
                    onChange={(e) => updateService(srv.id, { subtitle: e.target.value })}
                    className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => updateService(srv.id, { description: e.target.value })}
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                  Deliverables (one per line)
                </label>
                <textarea
                  rows={3}
                  value={srv.deliverables.join('\n')}
                  onChange={(e) =>
                    updateService(srv.id, {
                      deliverables: e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
                />
              </div>

              <ImageUploader
                label={`${srv.title} Cover Image (Optional)`}
                value={srv.coverImage}
                onChange={(next) => updateService(srv.id, { coverImage: next })}
                githubConfig={githubConfig}
                token={token}
                prefix={`service-${srv.id}`}
              />
            </div>
          ))}
      </div>
    </div>
  );
}
