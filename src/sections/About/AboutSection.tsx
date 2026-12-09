import React from 'react';
import type { AboutSettings } from '../../types/portfolio';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { BlurText } from '../../components/animations/BlurText';
import { FocusChunks } from '../../components/animations/FocusChunks';
import { MediaFrame } from '../../components/common/MediaFrame';

interface AboutSectionProps {
  about: AboutSettings;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-[#15100E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Heading + Studio Craft Visual */}
          <div className="lg:col-span-5">
            <AnimatedContent>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
                <span data-cursor-padding="3" className="cursor-target inline-block">
                  About Me
                </span>
              </p>
              <BlurText
                text={about.heading}
                as="h2"
                className="mt-3 text-balance font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F4F0]"
              />
            </AnimatedContent>

            <AnimatedContent delay={0.12} className="mt-8">
              <MediaFrame
                src={about.image}
                alt={about.imageAlt || 'Estiak Hasan behind the lens'}
                title="Estiak Hasan"
                category="Visual Storytelling"
                aspectClass="aspect-[4/3]"
                variant="portrait"
                className="border border-white/[0.09]"
              />
            </AnimatedContent>
          </div>

          {/* Right Column: Narrative, Philosophy, Approach, Expertise */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <AnimatedContent delay={0.1}>
              <p className="text-lg sm:text-xl leading-relaxed text-[#F8F4F0]/95">
                <FocusChunks text={about.intro} padding={3} />
              </p>
            </AnimatedContent>

            <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              <AnimatedContent delay={0.16}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
                  <span data-cursor-padding="3" className="cursor-target inline-block">
                    Creative Philosophy
                  </span>
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A69A92]">
                  <FocusChunks text={about.philosophy} padding={3} />
                </p>
              </AnimatedContent>

              <AnimatedContent delay={0.22}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
                  <span data-cursor-padding="3" className="cursor-target inline-block">
                    Professional Approach
                  </span>
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A69A92]">
                  <FocusChunks text={about.approach} padding={3} />
                </p>
              </AnimatedContent>
            </div>

            {about.expertise.length > 0 && (
              <AnimatedContent delay={0.26} className="border-t border-white/[0.08] pt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A69A92]">
                  <span data-cursor-padding="3" className="cursor-target inline-block">
                    Areas of Expertise
                  </span>
                </h3>
                <ul className="mt-4 divide-y divide-white/[0.07]">
                  {about.expertise.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-center justify-between py-3.5 text-sm sm:text-base text-[#F8F4F0]"
                    >
                      <span data-cursor-padding="4" className="cursor-target inline-block">
                        {item}
                      </span>
                      <span
                        data-cursor-padding="3"
                        className="cursor-target font-mono-tabular text-xs text-[#FF6B24]"
                      >
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </AnimatedContent>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
