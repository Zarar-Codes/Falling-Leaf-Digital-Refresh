import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onServiceAction: (service: ServiceItem) => void;
}

export function ServicesSection({ onServiceAction }: ServicesSectionProps) {
  const [consultation, design, construction, maintenance] = CORE_SERVICES;

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F2F0E8] border-t border-[#D8CEBD]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#D8CEBD]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#69785B]">
              Complete Landscape Capability
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-[#292D29]">
              Four connected stages,{' '}
              <span className="italic text-[#253C32]">one cohesive studio.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#525852] leading-relaxed">
              Rather than separating design from construction and ongoing care, Falling Leaf Landscapes delivers each discipline as part of a continuous journey — keeping clarity, craft and horticultural intent aligned from start to finish.
            </p>
          </div>
        </div>

        {/* Connected Architectural Panels — Four Distinct Compositions */}
        <div className="mt-14 space-y-12 lg:space-y-16">
          {/* 01 — CONSULTATION: Wide Editorial Split with Vertical Courtyard Frame */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#F7F5EF] border border-[#D8CEBD] p-6 sm:p-10 lg:p-12"
          >
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-4 pb-5 border-b border-[#D8CEBD]">
                  <span className="font-heading text-xs font-medium text-[#69785B] tabular-nums">
                    {consultation.number}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[#292D29]">
                    {consultation.title}
                  </h3>
                </div>
                <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#253C32]">
                  {consultation.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed max-w-2xl">
                  {consultation.summary}
                </p>

                <div className="mt-7 pt-6 border-t border-[#D8CEBD]">
                  <p className="text-xs font-medium text-[#69785B] mb-3">
                    What we discuss on site
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#292D29]">
                    {consultation.considerations.map((point) => (
                      <li key={point} className="leading-relaxed">
                        — {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8CEBD]">
                <button
                  type="button"
                  onClick={() => onServiceAction(consultation)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#253C32] text-[#F2F0E8] text-xs font-medium tracking-wide hover:bg-[#1B2C24] transition-colors cursor-pointer"
                >
                  <span>{consultation.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden bg-[#E5E0D3]">
              <ResilientImage
                src={consultation.image}
                alt={consultation.imageAlt}
                fallbackTitle={consultation.title}
                className="w-full h-full min-h-[300px] max-h-[500px] lg:max-h-none object-cover"
              />
            </div>
          </motion.article>

          {/* 02 — LANDSCAPE DESIGN: Reversed Clean Studio Monograph Composition */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#D8CEBD]"
          >
            <div className="lg:col-span-6 overflow-hidden bg-[#E5E0D3]">
              <ResilientImage
                src={design.image}
                alt={design.imageAlt}
                fallbackTitle={design.title}
                className="w-full h-full min-h-[300px] object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-4 pb-5 border-b border-[#D8CEBD]">
                  <span className="font-heading text-xs font-medium text-[#69785B] tabular-nums">
                    {design.number}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[#292D29]">
                    {design.title}
                  </h3>
                </div>
                <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#253C32]">
                  {design.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                  {design.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#D8CEBD] space-y-2.5 text-sm text-[#292D29]">
                  {design.considerations.map((point) => (
                    <li key={point} className="leading-relaxed">
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8CEBD]">
                <button
                  type="button"
                  onClick={() => onServiceAction(design)}
                  className="inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#253C32] border-b border-[#253C32] pb-1.5 hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <span>{design.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* 03 — LANDSCAPE CONSTRUCTION: High-Contrast Deep Forest Architectural Feature */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#253C32] text-[#F2F0E8] overflow-hidden"
          >
            <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-4 pb-5 border-b border-[#F2F0E8]/20">
                  <span className="font-heading text-xs font-medium text-[#AAB5A0] tabular-nums">
                    {construction.number}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-white">
                    {construction.title}
                  </h3>
                </div>
                <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#D8CEBD]">
                  {construction.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#F2F0E8]/80 leading-relaxed">
                  {construction.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#F2F0E8]/20 space-y-2.5 text-sm text-[#F2F0E8]/90">
                  {construction.considerations.map((point) => (
                    <li key={point} className="leading-relaxed">
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F2F0E8]/20">
                <button
                  type="button"
                  onClick={() => onServiceAction(construction)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#F2F0E8] text-[#253C32] text-xs font-medium tracking-wide hover:bg-white transition-colors cursor-pointer"
                >
                  <span>{construction.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden bg-[#1B2C24]">
              <ResilientImage
                src={construction.image}
                alt={construction.imageAlt}
                fallbackTitle={construction.title}
                className="w-full h-full min-h-[320px] object-cover"
              />
            </div>
          </motion.article>

          {/* 04 — GARDEN MAINTENANCE: Serene Offset Architectural Composition */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4"
          >
            <div className="lg:col-span-7 overflow-hidden bg-[#E5E0D3] border border-[#D8CEBD]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={maintenance.image}
                  alt={maintenance.imageAlt}
                  fallbackTitle={maintenance.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-4 pb-5 border-b border-[#D8CEBD]">
                  <span className="font-heading text-xs font-medium text-[#69785B] tabular-nums">
                    {maintenance.number}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[#292D29]">
                    {maintenance.title}
                  </h3>
                </div>
                <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#253C32]">
                  {maintenance.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                  {maintenance.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#D8CEBD] space-y-2.5 text-sm text-[#292D29]">
                  {maintenance.considerations.map((point) => (
                    <li key={point} className="leading-relaxed">
                      — {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onServiceAction(maintenance)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#253C32] text-[#253C32] text-xs font-medium tracking-wide hover:bg-[#253C32] hover:text-[#F2F0E8] transition-colors cursor-pointer"
                >
                  <span>{maintenance.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
