import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProfileSettings } from '../../types/portfolio';
import { resolveAssetUrl } from '../../utils/portfolioLogic';
import { FocusChunks } from '../animations/FocusChunks';
import { Magnet } from '../animations/Magnet';
import { smoothScrollTo } from '../animations/SmoothScroll';
import TechText from '../animations/TechText';

interface HeroProps {
  profile: ProfileSettings;
  onExploreWork: () => void;
  onCollaborate: () => void;
}

const DEFAULT_LOCAL_PORTRAIT = 'assets/aistudio/Cinematic_Orange-Lit_Photographer_Portrait_5c5d4b68.png';

export function Hero({ profile, onExploreWork, onCollaborate }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const portraitSrc = resolveAssetUrl(
    profile.heroImage || DEFAULT_LOCAL_PORTRAIT,
    import.meta.env.BASE_URL || './'
  );

  // Split fullName cleanly so first word renders in italic orange and last name in italic ivory
  const parts = (profile.fullName || 'Estiak Hasan').trim().split(/\s+/);
  const firstNameDisplay = profile.firstName || parts[0] || 'Estiak';
  const lastNameDisplay = parts.slice(1).join(' ') || 'Hasan';

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#090807] lg:justify-center"
    >
      {/* Full-Bleed Atmospheric Portrait Stage (Locked to portrait bounds on every viewport) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-14 h-[82vh] min-h-[560px] w-full overflow-hidden lg:inset-y-0 lg:top-0 lg:left-0 lg:h-full lg:w-[60%]"
      >
        {!imgError ? (
          <img
            src={portraitSrc}
            alt={profile.heroImageAlt || `${profile.fullName} portrait`}
            loading="eager"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[center_10%] lg:object-[48%_18%]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#15100E]">
            <span className="font-serif-editorial italic text-4xl text-[#FF6B24]">
              {profile.fullName}
            </span>
          </div>
        )}

        {/* Blurred ESTIAK background wordmark locked strictly behind/inside the portrait image bounds */}
        <div
          aria-hidden="true"
          data-testid="hero-bg-watermark"
          className="pointer-events-none absolute inset-x-0 top-[4%] bottom-[52%] z-[1] flex select-none items-center justify-center overflow-hidden mix-blend-screen lg:top-[8%] lg:bottom-[34%]"
          style={{
            maskImage:
              'radial-gradient(ellipse 84% 78% at 50% 44%, rgba(0,0,0,1) 24%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 78% at 50% 44%, rgba(0,0,0,1) 24%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0) 100%)',
          }}
        >
          <span
            className="font-serif-editorial block whitespace-nowrap text-[22vw] font-semibold uppercase leading-none tracking-[0.08em] text-[#F8F4F0]/[0.14] blur-[3px] lg:text-[clamp(6.5rem,11.5vw,11.5rem)] lg:text-[#F8F4F0]/[0.13] lg:blur-[4px]"
            style={{
              textShadow: '0 0 65px rgba(255, 107, 36, 0.28)',
            }}
          >
            {firstNameDisplay}
          </span>
        </div>

        {/* Seamless obsidian gradient blend into right typography zone and top/bottom edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] lg:hidden"
          style={{
            background:
              'linear-gradient(to bottom, #090807 0%, rgba(9,8,7,0.22) 10%, transparent 25%, rgba(9,8,7,0.26) 44%, rgba(9,8,7,0.74) 64%, rgba(9,8,7,0.92) 85%, #090807 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] hidden lg:block"
          style={{
            background:
              'linear-gradient(to right, rgba(9,8,7,0.12) 0%, rgba(9,8,7,0.02) 45%, rgba(9,8,7,0.82) 82%, #090807 100%), linear-gradient(to bottom, rgba(9,8,7,0.72) 0%, transparent 18%, transparent 84%, #090807 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Filmstrip Silhouette Accent in Right Background (matches reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 520"
        fill="none"
        className="pointer-events-none absolute right-0 top-10 z-[4] hidden h-[520px] w-[420px] opacity-[0.16] lg:block"
      >
        <path
          d="M440 20 C360 110, 290 220, 220 350 C175 430, 150 485, 130 530"
          stroke="#C94A1C"
          strokeWidth="62"
          strokeDasharray="16 14"
        />
        <path
          d="M405 -5 C325 85, 255 195, 185 325"
          stroke="#FF6B24"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <path
          d="M475 45 C395 135, 325 245, 255 375"
          stroke="#FF6B24"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
      </svg>

      {/* Bottom-left Vertical Scroll Down Indicator (matches reference) */}
      <motion.button
        type="button"
        onClick={() => smoothScrollTo('about')}
        aria-label="Scroll down to About section"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.85 }}
        className="cursor-target absolute bottom-8 left-7 z-20 hidden flex-col items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#A69A92] transition-colors hover:text-[#FF6B24] lg:flex"
      >
        <span className="h-12 w-px bg-white/20" aria-hidden="true" />
        <span style={{ writingMode: 'vertical-rl' }} className="rotate-180">
          Scroll Down
        </span>
        <span className="flex h-6 w-3.5 items-start justify-center rounded-full border border-[#FF6B24]/70 p-1">
          <span className="h-1.5 w-0.5 rounded-full bg-[#FF6B24]" />
        </span>
      </motion.button>

      {/* Foreground Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-[38vh] sm:pt-[42vh] lg:px-10 lg:py-24">
        <div className="lg:ml-auto lg:w-[50%] lg:pl-6">
          {/* Editorial Serif Display Headline */}
          <h1 className="font-serif-editorial text-[clamp(2.85rem,5.8vw,5.15rem)] font-medium leading-[1.03] tracking-tight text-[#F8F4F0]">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              <span data-cursor-padding="4" className="cursor-target inline-block">
                Hi,
              </span>{' '}
              <span data-cursor-padding="4" className="cursor-target inline-block">
                I&apos;m
              </span>
            </motion.span>
            <span className="sr-only">
              {firstNameDisplay} {lastNameDisplay}.
            </span>
          </h1>

          {/* Interactive TechText — strictly on the "Estiak Hasan." name (excluded from TargetCursor) */}
          <div
            data-testid="hero-tech-text"
            className="relative z-10 -ml-[5%] -mt-0.5 -mb-2 h-[90px] w-[108%] sm:-mt-2 sm:-mb-3 sm:h-[116px] lg:-mt-4 lg:-mb-4 lg:h-[142px]"
          >
            <TechText
              text={`${firstNameDisplay} ${lastNameDisplay}.`}
              fontFamily='"Playfair Display", Georgia, serif'
              fontStyle="italic"
              fontWeight={600}
              fontSize={86}
              letterSpacing={-0.015}
              align="left"
              color="#FF6B24"
              wordColors={['#FF6B24', '#F8F4F0']}
              accentColor="#FF6B24"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              strokeWidth={1.5}
              specks={15}
              selection={true}
              labels={true}
              draggable={true}
              bounce={0.4}
              clickKick={true}
              intro="none"
              introDuration={2}
              guides={false}
              sweep={true}
              speed={1}
            />
          </div>

          {/* Disciplines Row with Vertical Orange Separators */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#E6DDD6]"
          >
            {profile.professions.map((prof, idx) => (
              <React.Fragment key={prof}>
                <span data-cursor-padding="3" className="cursor-target inline-block">
                  {prof}
                </span>
                {idx < profile.professions.length - 1 && (
                  <span className="text-[#FF6B24]" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          {/* Supporting Narrative broken into natural focus phrase chunks */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#B5AAA2]"
          >
            <FocusChunks text={profile.heroIntro} padding={3} />
          </motion.p>

          {/* Pill CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnet>
              <button
                type="button"
                onClick={onExploreWork}
                data-cursor-label="FOCUS // WORK"
                className="cursor-target inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#FF6B24] px-7 py-3 text-xs sm:text-sm font-semibold text-[#090807] transition-all duration-200 hover:bg-[#ff7f42] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F4F0]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={onCollaborate}
              data-cursor-label="SHOOT BRIEF"
              className="cursor-target inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/30 bg-[#090807]/65 px-7 py-3 text-xs sm:text-sm font-medium text-[#F8F4F0] backdrop-blur-sm transition-colors duration-200 hover:border-[#FF6B24] hover:text-[#FF6B24] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
            >
              <Mail className="h-4 w-4" />
              <span>Let&apos;s Collaborate</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
