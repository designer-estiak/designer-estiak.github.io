import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../../types/portfolio';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { BlurText } from '../../components/animations/BlurText';
import { FocusChunks } from '../../components/animations/FocusChunks';
import { SpotlightCard } from '../../components/animations/SpotlightCard';
import { MediaFrame } from '../../components/common/MediaFrame';

interface ServicesSectionProps {
  services: ServiceItem[];
  onInquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ services, onInquireService }: ServicesSectionProps) {
  const published = [...services]
    .filter((s) => s.published)
    .sort((a, b) => a.order - b.order);

  if (published.length === 0) return null;

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.08] bg-[#090807] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
              Disciplines
            </p>
            <BlurText
              text="Crafted Visual Services"
              as="h2"
              className="mt-3 text-balance font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F4F0]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#A69A92]">
            <FocusChunks
              text="Focused direction across motion, still photography, and graphic design systems."
              padding={3}
            />
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {published.map((service, index) => (
            <AnimatedContent key={service.id} delay={index * 0.08}>
              <SpotlightCard className="group flex h-full flex-col">
                <div className="overflow-hidden border-b border-white/[0.08]">
                  <MediaFrame
                    src={service.coverImage}
                    alt={`${service.title} service`}
                    title={service.title}
                    category={service.subtitle}
                    aspectClass="aspect-[16/10]"
                    variant="service"
                    imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#A69A92]">
                      <span className="uppercase tracking-[0.18em]">{service.subtitle}</span>
                      <span className="font-mono-tabular text-[#FF6B24]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F8F4F0]">
                      <span data-cursor-padding="4" className="cursor-target inline-block">
                        {service.title}
                      </span>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A69A92]">
                      <FocusChunks text={service.description} padding={3} />
                    </p>

                    {service.deliverables.length > 0 && (
                      <ul className="mt-6 space-y-2 border-t border-white/[0.07] pt-5 text-sm text-[#F8F4F0]/90">
                        {service.deliverables.map((item, idx) => (
                          <li key={`${service.id}-del-${idx}`} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF6B24]" aria-hidden="true" />
                            <span data-cursor-padding="3" className="cursor-target inline-block">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="mt-8 inline-flex min-h-[40px] items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F4F0] transition-colors hover:text-[#FF6B24]"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF6B24] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
