import React from 'react';
import type { AboutSettings, GitHubConfig, ProfileSettings } from '../../types/portfolio';
import { ImageUploader } from '../components/ImageUploader';

interface ProfileModuleProps {
  profile: ProfileSettings;
  about: AboutSettings;
  githubConfig: GitHubConfig;
  token: string | null;
  onChangeProfile: (next: ProfileSettings) => void;
  onChangeAbout: (next: AboutSettings) => void;
}

export function ProfileModule({
  profile,
  about,
  githubConfig,
  token,
  onChangeProfile,
  onChangeAbout,
}: ProfileModuleProps) {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
          Profile &amp; About Settings
        </h2>
        <p className="mt-1 text-sm text-[#A69A92]">
          Configure hero portrait, professions, availability text, and About section narrative.
        </p>
      </div>

      {/* Hero & Identity */}
      <div className="space-y-6 border border-white/[0.09] bg-[#15100E] p-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
          Hero &amp; Identity
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Brand Name (Navbar &amp; Footer)
            </label>
            <input
              type="text"
              value={profile.brandName}
              onChange={(e) => onChangeProfile({ ...profile, brandName: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Hero First Name (Italic Orange)
            </label>
            <input
              type="text"
              value={profile.firstName}
              onChange={(e) => onChangeProfile({ ...profile, firstName: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Availability Indicator Text
            </label>
            <input
              type="text"
              value={profile.availabilityText}
              onChange={(e) =>
                onChangeProfile({ ...profile, availabilityText: e.target.value })
              }
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Professions (comma separated)
            </label>
            <input
              type="text"
              value={profile.professions.join(', ')}
              onChange={(e) =>
                onChangeProfile({
                  ...profile,
                  professions: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
            Hero Supporting Copy
          </label>
          <textarea
            rows={3}
            value={profile.heroIntro}
            onChange={(e) => onChangeProfile({ ...profile, heroIntro: e.target.value })}
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <ImageUploader
          label="Hero Portrait Asset"
          value={profile.heroImage}
          onChange={(next) => onChangeProfile({ ...profile, heroImage: next })}
          githubConfig={githubConfig}
          token={token}
          prefix="hero"
          helperText="Default path points to your attached studio portrait. Upload a new WebP portrait anytime to replace it."
        />
      </div>

      {/* About Me Section */}
      <div className="space-y-6 border border-white/[0.09] bg-[#15100E] p-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
          About Me (&ldquo;Behind the Lens.&rdquo;)
        </h3>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
            Section Heading
          </label>
          <input
            type="text"
            value={about.heading}
            onChange={(e) => onChangeAbout({ ...about, heading: e.target.value })}
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
            Personal Introduction
          </label>
          <textarea
            rows={3}
            value={about.intro}
            onChange={(e) => onChangeAbout({ ...about, intro: e.target.value })}
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Creative Philosophy
            </label>
            <textarea
              rows={4}
              value={about.philosophy}
              onChange={(e) => onChangeAbout({ ...about, philosophy: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Professional Approach
            </label>
            <textarea
              rows={4}
              value={about.approach}
              onChange={(e) => onChangeAbout({ ...about, approach: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
            Areas of Expertise (one per line)
          </label>
          <textarea
            rows={3}
            value={about.expertise.join('\n')}
            onChange={(e) =>
              onChangeAbout({
                ...about,
                expertise: e.target.value
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <ImageUploader
          label="About Supporting Image (Optional)"
          value={about.image}
          onChange={(next) => onChangeAbout({ ...about, image: next })}
          githubConfig={githubConfig}
          token={token}
          prefix="about"
        />
      </div>
    </div>
  );
}
