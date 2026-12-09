import React from 'react';
import type { ProcessStep } from '../../types/portfolio';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { BlurText } from '../../components/animations/BlurText';
import { CountUp } from '../../components/animations/CountUp';
import { FocusChunks } from '../../components/animations/FocusChunks';

interface ProcessSectionProps {
  steps: ProcessStep[];
  visible: boolean;
}

export function ProcessSection({ steps, visible }: ProcessSectionProps) {
  if (!visible || steps.length === 0) return null;

  const sorted = [...steps].sort((a, b) => a.order - b.order);

  return (
    <section
      id="process"
      className="relative border-t border-white/[0.08] bg-[#15100E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
              Creative Process
            </p>
            <BlurText
              text="From Concept to Final Master"
              as="h2"
              className="mt-3 text-balance font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F4F0]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#A69A92]">
            <FocusChunks
              text="A structured five-stage workflow built to carry an idea cleanly from briefing to final frame."
              padding={3}
            />
          </p>
        </div>

        <ol className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {sorted.map((step, idx) => {
            const numericVal = parseInt(step.number, 10) || idx + 1;
            return (
              <li key={step.id}>
                <AnimatedContent delay={idx * 0.05}>
                  <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="md:col-span-2">
                      <span
                        data-cursor-padding="4"
                        className="cursor-target inline-block font-mono-tabular text-2xl sm:text-3xl font-medium text-[#FF6B24]"
                      >
                        <CountUp value={numericVal} padZero />
                      </span>
                    </div>
                    <div className="md:col-span-4">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F8F4F0]">
                        <span data-cursor-padding="4" className="cursor-target inline-block">
                          {step.title}
                        </span>
                      </h3>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-sm sm:text-base leading-relaxed text-[#A69A92]">
                        <FocusChunks text={step.description} padding={3} />
                      </p>
                    </div>
                  </div>
                </AnimatedContent>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
