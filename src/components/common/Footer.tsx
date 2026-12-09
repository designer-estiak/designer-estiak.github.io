import React from 'react';
import { Link } from 'react-router-dom';
import type { ContactSettings, SocialLink, WebsiteSettings } from '../../types/portfolio';
import { SocialPlatformIcon } from './SocialPlatformIcon';

interface FooterProps {
  brandName: string;
  contact: ContactSettings;
  socialLinks: SocialLink[];
  website: WebsiteSettings;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({
  brandName,
  contact,
  socialLinks,
  website,
  onNavigateSection,
}: FooterProps) {
  const year = new Date().getFullYear();
  const activeSocials = [...socialLinks]
    .filter((s) => s.visible && s.url.trim())
    .sort((a, b) => a.order - b.order);

  return (
    <footer className="border-t border-white/[0.08] bg-[#090807] py-14 text-sm text-[#A69A92]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#F8F4F0]">
              {brandName}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#FF6B24]">
              {website.footerTagline}
            </p>
            <div className="mt-5 flex flex-col gap-1 text-xs text-[#A69A92]">
              <a href={`tel:${contact.phone}`} className="hover:text-[#F8F4F0] transition-colors">
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="hover:text-[#F8F4F0] transition-colors">
                {contact.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.16em]">
            {['home', 'about', 'portfolio', 'products', 'services', 'contact'].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => onNavigateSection(sec)}
                className="text-[#A69A92] transition-colors hover:text-[#F8F4F0]"
              >
                {sec}
              </button>
            ))}
          </div>

          {activeSocials.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.14em]">
              {activeSocials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label || s.platform} profile`}
                  className="cursor-target group inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#15100E] px-3 py-1.5 text-[#A69A92] transition-colors hover:border-[#FF6B24]/60 hover:text-[#FF6B24] whitespace-nowrap"
                >
                  <SocialPlatformIcon
                    platform={s.platform}
                    url={s.url}
                    className="h-3.5 w-3.5 text-[#FF6B24] transition-transform duration-200 group-hover:scale-110"
                  />
                  <span>{s.label || s.platform}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
            <p className="tabular-nums">
              &copy; {year} {brandName}. All rights reserved.
            </p>
            <span className="hidden text-white/20 sm:inline" aria-hidden="true">
              ·
            </span>
            <p className="text-[#A69A92]/85">
              Site developed by{' '}
              <a
                href="https://apon-the-bot.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target inline-block text-[#F8F4F0] transition-colors hover:text-[#FF6B24]"
              >
                MD. Amanullah Sheikh Apon
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
