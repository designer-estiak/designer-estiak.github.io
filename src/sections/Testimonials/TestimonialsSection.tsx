import React from 'react';
import type { TestimonialItem } from '../../types/portfolio';
import { getPublishedTestimonials } from '../../utils/portfolioLogic';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { BlurText } from '../../components/animations/BlurText';
import { FocusChunks } from '../../components/animations/FocusChunks';
import { SpotlightCard } from '../../components/animations/SpotlightCard';
import { MediaFrame } from '../../components/common/MediaFrame';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  visible: boolean;
}

export function TestimonialsSection({ testimonials, visible }: TestimonialsSectionProps) {
  const published = getPublishedTestimonials(testimonials);

  // Strictly hide section when no published testimonials exist
  if (!visible || published.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="relative border-t border-white/[0.08] bg-[#090807] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
            Client Notes
          </p>
          <BlurText
            text="Collaborations & Feedback"
            as="h2"
            className="mt-3 text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8F4F0]"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {published.map((item, idx) => (
            <AnimatedContent key={item.id} delay={idx * 0.08}>
              <SpotlightCard className="flex h-full flex-col justify-between p-7">
                <blockquote className="text-base leading-relaxed text-[#F8F4F0]/90">
                  &ldquo;<FocusChunks text={item.text} padding={3} />&rdquo;
                </blockquote>

                <div className="mt-8 flex items-center gap-4 border-t border-white/[0.08] pt-5">
                  {item.clientImage && (
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/[0.12]">
                      <MediaFrame
                        src={item.clientImage}
                        alt={item.clientName}
                        aspectClass="aspect-square"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F8F4F0]">
                      <span data-cursor-padding="3" className="cursor-target inline-block">
                        {item.clientName}
                      </span>
                    </p>
                    <p className="truncate text-xs text-[#A69A92]">
                      {item.clientRole}
                      {item.projectRef ? ` · ${item.projectRef}` : ''}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
