import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { LandscapeStudio3D } from './three/LandscapeStudio3D';

interface ProcessSectionProps {
  onStartConversation: () => void;
}

export function ProcessSection({ onStartConversation }: ProcessSectionProps) {
  const [activeStage, setActiveStage] = useState<number>(3);
  const current = PROCESS_STAGES[activeStage] || PROCESS_STAGES[0];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F7F5EF] border-y border-[#D8CEBD]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#D8CEBD]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#69785B]">
              The Design & Build Journey
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-[#292D29]">
              A clearer path from{' '}
              <span className="italic text-[#253C32]">idea to landscape.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#525852] leading-relaxed">
              Every project moves through four connected stages. Select a stage below to inspect how site assessment, concept planning, construction craftsmanship and ongoing horticultural care come together — both in detail and in our interactive 3D architectural model.
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Process Timeline */}
        <div className="hidden lg:block mt-12">
          <div className="relative">
            {/* Connecting baseline track */}
            <div
              className="absolute top-6 left-0 right-0 h-px bg-[#D8CEBD]"
              aria-hidden="true"
            />
            <div
              className="absolute top-6 left-0 h-px bg-[#253C32] transition-all duration-300"
              style={{ width: `${(activeStage / (PROCESS_STAGES.length - 1)) * 100}%` }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-4 gap-6 relative z-10">
              {PROCESS_STAGES.map((stage) => {
                const isSelected = stage.index === activeStage;
                const isPassed = stage.index <= activeStage;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStage(stage.index)}
                    aria-pressed={isSelected}
                    className="group text-left cursor-pointer focus-visible:outline-[#253C32] pt-0"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-12 h-12 flex items-center justify-center font-heading text-sm font-medium tabular-nums border transition-colors ${
                          isSelected
                            ? 'bg-[#253C32] text-[#F2F0E8] border-[#253C32]'
                            : isPassed
                              ? 'bg-[#F2F0E8] text-[#253C32] border-[#253C32]'
                              : 'bg-[#F7F5EF] text-[#69785B] border-[#D8CEBD] group-hover:border-[#69785B]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span
                        className={`font-heading text-lg font-medium transition-colors ${
                          isSelected ? 'text-[#253C32]' : 'text-[#525852] group-hover:text-[#292D29]'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </div>
                    <p
                      className={`mt-4 text-xs leading-relaxed pr-4 transition-colors ${
                        isSelected ? 'text-[#292D29]' : 'text-[#525852]'
                      }`}
                    >
                      {stage.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Panel (Desktop) */}
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-12 gap-10 items-stretch bg-[#F2F0E8] border border-[#D8CEBD] p-8"
          >
            <div className="col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#69785B] tabular-nums">
                  Stage {current.number} · {current.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#292D29]">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                  {current.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#D8CEBD] space-y-2.5 text-sm text-[#292D29]">
                  {current.focusPoints.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      — {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#D8CEBD]">
                <button
                  type="button"
                  onClick={onStartConversation}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#253C32] hover:underline cursor-pointer"
                >
                  <span>Begin with an onsite consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                {activeStage < PROCESS_STAGES.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveStage((prev) => prev + 1)}
                    className="text-xs font-medium text-[#69785B] hover:text-[#253C32] transition-colors cursor-pointer"
                  >
                    Next: {PROCESS_STAGES[activeStage + 1].number}{' '}
                    {PROCESS_STAGES[activeStage + 1].title} →
                  </button>
                )}
              </div>
            </div>

            <div className="col-span-6 overflow-hidden bg-[#E5E0D3]">
              <ResilientImage
                src={current.image}
                alt={current.imageAlt}
                fallbackTitle={`${current.number} ${current.title}`}
                className="w-full h-full min-h-[340px] max-h-[390px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Mobile & Tablet Vertical Process Sequence */}
        <div className="lg:hidden mt-10 space-y-6">
          {PROCESS_STAGES.map((stage) => {
            const isSelected = stage.index === activeStage;
            return (
              <div
                key={stage.number}
                className={`border transition-colors ${
                  isSelected
                    ? 'bg-[#F2F0E8] border-[#253C32]'
                    : 'bg-[#F7F5EF] border-[#D8CEBD]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveStage(stage.index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isSelected}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-10 h-10 flex items-center justify-center font-heading text-xs font-medium tabular-nums shrink-0 ${
                        isSelected
                          ? 'bg-[#253C32] text-[#F2F0E8]'
                          : 'bg-[#E8E4D8] text-[#292D29]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-medium text-[#292D29]">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#69785B]">{stage.subtitle}</p>
                    </div>
                  </div>
                </button>

                {isSelected && (
                  <div className="px-5 pb-6 space-y-4 border-t border-[#D8CEBD]/70 pt-4">
                    <div className="aspect-[4/3] overflow-hidden bg-[#E5E0D3]">
                      <ResilientImage
                        src={stage.image}
                        alt={stage.imageAlt}
                        fallbackTitle={stage.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-sm text-[#525852] leading-relaxed">
                      {stage.description}
                    </p>
                    <ul className="space-y-2 text-xs text-[#292D29]">
                      {stage.focusPoints.map((pt) => (
                        <li key={pt}>— {pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive 3D Architectural Landscape Concept Studio (Three.js) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#69785B]">
                Interactive Spatial Study
              </p>
              <h3 className="mt-1 font-heading text-xl sm:text-2xl font-medium text-[#292D29]">
                Explore the four stages in 3D
              </h3>
            </div>
            <p className="text-xs text-[#525852] max-w-md">
              Drag to orbit, scroll to zoom, switch process stages or adjust Sydney daylight to visualise how site levels, stonework, timber, water and planting assemble. Illustrative architectural model only.
            </p>
          </div>

          <LandscapeStudio3D activeStage={activeStage} onSelectStage={setActiveStage} />
        </div>
      </div>
    </section>
  );
}
