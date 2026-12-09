import React from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import type { ContactSettings, SocialLink } from '../../types/portfolio';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { AuroraGlow } from '../../components/animations/AuroraGlow';
import { BlurText } from '../../components/animations/BlurText';
import { FocusChunks } from '../../components/animations/FocusChunks';
import { Magnet } from '../../components/animations/Magnet';
import { SocialPlatformIcon } from '../../components/common/SocialPlatformIcon';

interface ContactSectionProps {
  contact: ContactSettings;
  socialLinks: SocialLink[];
  preselectedSubject?: string;
}

export function ContactSection({
  contact,
  socialLinks,
  preselectedSubject = '',
}: ContactSectionProps) {
  const activeSocials = [...socialLinks]
    .filter((s) => s.visible && s.url.trim())
    .sort((a, b) => a.order - b.order);

  const collaborateSubject = encodeURIComponent(
    preselectedSubject || 'Creative Collaboration Inquiry — Estiak Hasan'
  );
  const collaborateHref = `mailto:${contact.email}?subject=${collaborateSubject}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090807] py-28 lg:py-36"
    >
      <AuroraGlow variant="contact" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
        <AnimatedContent>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#FF6B24]">
            Direct Contact
          </p>

          <BlurText
            text={contact.heading}
            as="h2"
            className="mx-auto mt-4 text-balance font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#F8F4F0]"
          />

          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-[#A69A92]">
            <FocusChunks text={contact.subheading} padding={3} />
          </p>

          {contact.collaborateNote && (
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#A69A92]/80">
              <FocusChunks text={contact.collaborateNote} padding={3} />
            </p>
          )}
        </AnimatedContent>

        {/* Direct Details */}
        <AnimatedContent delay={0.12}>
          <div className="mt-12 grid grid-cols-1 gap-4 border-y border-white/[0.09] py-8 sm:grid-cols-2">
            <a
              href={`tel:${contact.phone}`}
              className="group flex flex-col items-center justify-center gap-1.5 p-4 transition-colors hover:bg-[#15100E]/70"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#A69A92]">Phone</span>
              <span className="font-mono-tabular text-lg sm:text-xl font-medium text-[#F8F4F0] transition-colors group-hover:text-[#FF6B24]">
                {contact.phone}
              </span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="group flex flex-col items-center justify-center gap-1.5 border-t border-white/[0.08] p-4 transition-colors hover:bg-[#15100E]/70 sm:border-l sm:border-t-0"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-[#A69A92]">Email</span>
              <span className="break-all text-lg sm:text-xl font-medium text-[#F8F4F0] transition-colors group-hover:text-[#FF6B24]">
                {contact.email}
              </span>
            </a>
          </div>
        </AnimatedContent>

        {/* Action Buttons */}
        <AnimatedContent delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnet>
              <a
                href={collaborateHref}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FF6B24] px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#090807] transition-colors hover:bg-[#ff7f42] whitespace-nowrap"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnet>

            <a
              href={`tel:${contact.phone}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-[#15100E] px-6 py-3.5 text-xs sm:text-sm font-medium text-[#F8F4F0] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24] whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call Now</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-[#15100E] px-6 py-3.5 text-xs sm:text-sm font-medium text-[#F8F4F0] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24] whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Send Email</span>
            </a>
          </div>
        </AnimatedContent>

        {activeSocials.length > 0 && (
          <AnimatedContent delay={0.28}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.18em] text-[#A69A92]">
              {activeSocials.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label || link.platform} profile`}
                  className="cursor-target group inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#15100E] px-5 py-2.5 text-[#E6DDD6] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24]"
                >
                  <SocialPlatformIcon
                    platform={link.platform}
                    url={link.url}
                    className="h-4 w-4 text-[#FF6B24] transition-transform duration-200 group-hover:scale-110"
                  />
                  <span>{link.label || link.platform}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </AnimatedContent>
        )}
      </div>
    </section>
  );
}
