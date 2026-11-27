import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ASSETS,
  BUSINESS_INFO,
  CORE_SERVICES,
  MATERIAL_ELEMENTS,
  NAV_LINKS,
  PROJECTS,
  ServiceItem,
  WHY_FALLING_LEAF,
} from './data/siteData';
import { FallingLeafMark, Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServiceAreaMap } from './components/ServiceAreaMap';
import { EnquiryForm } from './components/EnquiryForm';

export default function App() {
  const [preselectedProjectType, setPreselectedProjectType] = useState<string | undefined>();
  const [preselectedLocation, setPreselectedLocation] = useState<string | undefined>();

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookConsultation = (projectType?: string) => {
    if (projectType) {
      setPreselectedProjectType(projectType);
    } else {
      setPreselectedProjectType('Landscape consultation');
    }
    scrollToSection('contact');
  };

  const handleServiceAction = (service: ServiceItem) => {
    const targetId = service.ctaTarget.replace('#', '');
    if (targetId === 'contact' && service.enquiryType) {
      setPreselectedProjectType(service.enquiryType);
    }
    scrollToSection(targetId);
  };

  const handleEnquireProject = (location: string) => {
    setPreselectedLocation(location);
    setPreselectedProjectType('Landscape consultation');
    scrollToSection('contact');
  };

  return (
    <div id="top" className="min-h-screen bg-[#F2F0E8] text-[#292D29]">
      <Navbar onBookConsultation={() => handleBookConsultation('Landscape consultation')} />

      <main>
        {/* =================================================================
            SECTION 01 — HERO
        ================================================================== */}
        <section className="relative min-h-[92vh] sm:min-h-[96vh] flex items-end overflow-hidden bg-[#1B2C24]">
          <motion.div
            initial={{ scale: 1.04, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={ASSETS.hero}
              alt="Completed contemporary Sydney residential landscape featuring warm limestone paving, swimming pool, spotted gum timber pergola and layered coastal planting"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Measured contrast scrim ensuring WCAG AA legibility over sunlit photography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#16241E]/90 via-[#16241E]/45 to-[#16241E]/35"
          />

          <div className="relative z-10 w-full mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-32 pb-14 sm:pb-20">
            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#D8CEBD]"
              >
                Landscape Design · Construction · Maintenance
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-serif text-5xl sm:text-6xl lg:text-[5rem] font-normal leading-[1.02] tracking-tight text-white"
              >
                Landscapes designed{' '}
                <span className="italic font-normal text-[#F2F0E8]">to live in.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base sm:text-lg text-[#F2F0E8]/90 leading-relaxed"
              >
                Thoughtful landscape design, quality construction and ongoing care — creating outdoor spaces shaped around the way you live across Northern and Eastern Sydney.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F2F0E8] text-[#253C32] text-xs font-medium tracking-wider hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleBookConsultation('Landscape consultation')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#F2F0E8]/60 text-[#F2F0E8] text-xs font-medium tracking-wider hover:bg-[#F2F0E8]/12 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Start a Conversation</span>
                </button>
              </motion.div>
            </div>

            <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#D8CEBD]">
              <p>
                {BUSINESS_INFO.serviceArea} · {BUSINESS_INFO.experienceStatement}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('intro')}
                className="inline-flex items-center gap-2 text-[#F2F0E8] hover:text-white transition-colors cursor-pointer"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 02 — BRAND INTRODUCTION
        ================================================================== */}
        <section id="intro" className="py-24 sm:py-32 bg-[#F2F0E8]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 overflow-hidden bg-[#E5E0D3]"
              >
                <ResilientImage
                  src={ASSETS.introCourtyard}
                  alt="Residential Sydney courtyard with dry-stacked sandstone walls, limestone stepping pavers and lush coastal greenery"
                  fallbackTitle="Falling Leaf Landscapes"
                  className="w-full h-full min-h-[380px] max-h-[600px] lg:max-h-none object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col justify-between py-2"
              >
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#69785B]">
                    Residential &amp; Commercial Landscaping · Sydney
                  </p>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.08] text-[#292D29]">
                    From the first idea to the{' '}
                    <span className="italic text-[#253C32]">finished landscape.</span>
                  </h2>
                  <p className="mt-6 text-base sm:text-lg text-[#292D29] leading-relaxed max-w-2xl">
                    Every successful landscape begins with understanding the people who will use it. Falling Leaf Landscapes brings consultation, design, construction and maintenance together to create outdoor spaces that balance function, character and lasting appeal.
                  </p>
                  <p className="mt-5 text-sm sm:text-base text-[#525852] leading-relaxed max-w-2xl">
                    Working across the Northern and Eastern suburbs of Sydney for more than 15 years, our team supports both residential and commercial clients with an end-to-end approach — ensuring design decisions are grounded in construction reality and cared for long after planting is complete.
                  </p>
                </div>

                {/* Verified Metadata Strip (Unboxed Editorial Typography) */}
                <div className="mt-10 pt-8 border-t border-[#D8CEBD] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <p className="font-heading text-2xl font-medium text-[#253C32] tabular-nums">
                      15+ Years
                    </p>
                    <p className="mt-1 text-xs text-[#525852] leading-relaxed">
                      Established experience across Sydney landscapes
                    </p>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-medium text-[#253C32]">
                      Full Service
                    </p>
                    <p className="mt-1 text-xs text-[#525852] leading-relaxed">
                      Consultation, design, construction and maintenance
                    </p>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-medium text-[#253C32]">
                      Northern &amp; Eastern
                    </p>
                    <p className="mt-1 text-xs text-[#525852] leading-relaxed">
                      Dedicated focus across Sydney’s coastal and leafy suburbs
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 03 — THE FOUR CORE SERVICES
        ================================================================== */}
        <ServicesSection onServiceAction={handleServiceAction} />

        {/* =================================================================
            SECTION 04 (FEATURED PROJECT) & SECTION 05 (PORTFOLIO / CASE STUDIES)
        ================================================================== */}
        <PortfolioSection onEnquireProject={handleEnquireProject} />

        {/* =================================================================
            SECTION 06 — THE DESIGN PROCESS + INTERACTIVE THREE.JS 3D STUDIO
        ================================================================== */}
        <ProcessSection
          onStartConversation={() => handleBookConsultation('Landscape consultation')}
        />

        {/* =================================================================
            SECTION 07 — MATERIALS, PLANTING & DETAIL
        ================================================================== */}
        <section className="py-24 sm:py-32 bg-[#F2F0E8]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sticky Editorial Lead + Macro Material Study */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#69785B]">
                    Materiality &amp; Planting
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#292D29]">
                    Balance in{' '}
                    <span className="italic text-[#253C32]">every element.</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                    Thoughtful landscapes depend on how natural materials meet and weather together. Stone, timber, water and plants each perform a distinct structural and sensory role when composed with restraint.
                  </p>
                </div>

                <div className="overflow-hidden bg-[#E5E0D3] border border-[#D8CEBD]">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <ResilientImage
                      src={ASSETS.materialsDetail}
                      alt="Architectural close-up showing honed limestone pavers meeting weathered Australian hardwood timber slats beside a dark stone reflection pond and sage foliage"
                      fallbackTitle="Stone · Timber · Water · Plants"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="px-4 py-3 text-xs text-[#525852] bg-[#F7F5EF] border-t border-[#D8CEBD]">
                    Tactile transitions between honed stone, seasoned hardwood, still water and coastal foliage.
                  </p>
                </div>
              </div>

              {/* Right Asymmetrical Editorial Four-Element Studies */}
              <div className="lg:col-span-7 space-y-10">
                {MATERIAL_ELEMENTS.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pb-10 border-b border-[#D8CEBD] last:border-b-0 ${
                      idx % 2 === 1 ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`sm:col-span-6 overflow-hidden bg-[#E5E0D3] ${
                        idx % 2 === 1 ? 'sm:order-2' : ''
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className={`sm:col-span-6 ${idx % 2 === 1 ? 'sm:order-1' : ''}`}>
                      <p className="text-xs font-medium text-[#69785B]">{item.role}</p>
                      <h3 className="mt-1.5 font-serif text-3xl text-[#292D29]">{item.name}</h3>
                      <p className="mt-3 text-sm text-[#525852] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 08 — WHY FALLING LEAF
        ================================================================== */}
        <section className="py-24 sm:py-32 bg-[#F7F5EF] border-t border-[#D8CEBD]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl pb-12">
              <p className="text-xs font-medium tracking-wider text-[#69785B]">
                Why Falling Leaf Landscapes
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#292D29]">
                Measured expertise, delivered without{' '}
                <span className="italic text-[#253C32]">unnecessary complexity.</span>
              </h2>
            </div>

            <div className="border-t border-[#D8CEBD]">
              {WHY_FALLING_LEAF.map((point) => (
                <div
                  key={point.number}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 border-b border-[#D8CEBD] items-baseline"
                >
                  <span className="md:col-span-1 font-heading text-xs font-medium text-[#69785B] tabular-nums">
                    {point.number}
                  </span>
                  <h3 className="md:col-span-5 font-heading text-lg sm:text-xl font-medium text-[#292D29]">
                    {point.title}
                  </h3>
                  <p className="md:col-span-6 text-sm sm:text-base text-[#525852] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 09 — ABOUT THE COMPANY
        ================================================================== */}
        <section id="about" className="py-24 sm:py-32 bg-[#F2F0E8] border-t border-[#D8CEBD]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-medium tracking-wider text-[#69785B]">
                  About Falling Leaf Landscapes
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#292D29]">
                  An established Sydney studio built around{' '}
                  <span className="italic text-[#253C32]">enduring outdoor spaces.</span>
                </h2>
                <p className="text-base text-[#292D29] leading-relaxed">
                  With more than 15 years of experience in residential and commercial landscaping, Falling Leaf Landscapes delivers outdoor environments across Sydney’s Northern and Eastern suburbs.
                </p>
                <p className="text-sm sm:text-base text-[#525852] leading-relaxed">
                  Our practice brings together project managers, horticulturalists and landscape construction specialists under one business. Whether consulting on a coastal courtyard, developing a complete residential concept plan, managing complex site construction or maintaining an established garden, we focus on clear communication, practical site resolution and lasting visual quality.
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-6 text-sm">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#253C32] font-medium hover:underline"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>Follow {BUSINESS_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-6 items-end">
                <div className="col-span-7 overflow-hidden bg-[#E5E0D3] border border-[#D8CEBD]">
                  <div className="aspect-[4/3]">
                    <ResilientImage
                      src={ASSETS.beecroft}
                      alt="Established leafy Northern Sydney residential garden pathway framed by mature eucalyptus trees and shade planting"
                      fallbackTitle="Falling Leaf Landscapes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-5 overflow-hidden bg-[#E5E0D3] border border-[#D8CEBD]">
                  <div className="aspect-[3/4]">
                    <ResilientImage
                      src={ASSETS.consultationDesign}
                      alt="Landscape studio stone and timber samples alongside botanical line drawings"
                      fallbackTitle="Studio Craft"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Note: Section 10 (Customer Testimonials) is intentionally omitted because no
            verified verbatim client testimonials with attribution are published on the
            existing website — strictly avoiding fabricated reviews. */}

        {/* =================================================================
            SECTION 11 — SERVICE AREA
        ================================================================== */}
        <section className="py-24 sm:py-28 bg-[#F7F5EF] border-t border-[#D8CEBD]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium tracking-wider text-[#69785B]">
                  Service Area
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#292D29]">
                  Northern and Eastern suburbs of{' '}
                  <span className="italic text-[#253C32]">Sydney, NSW.</span>
                </h2>
                <p className="text-sm sm:text-base text-[#525852] leading-relaxed">
                  From sloping coastal blocks and harbourside terraces to leafy residential estates and inner-coastal courtyards, our work is focused across the Northern and Eastern suburbs of Sydney — where local soil conditions, sandstone geology and coastal microclimates shape every landscape decision.
                </p>

                <div className="pt-4 border-t border-[#D8CEBD]">
                  <p className="text-xs font-medium text-[#69785B] mb-2">
                    Verified portfolio locations
                  </p>
                  <p className="text-sm text-[#292D29] leading-relaxed">
                    {PROJECTS.map((p) => p.location).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ServiceAreaMap />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 12 — FINAL CONVERSION SECTION
        ================================================================== */}
        <section className="py-20 sm:py-28 bg-[#253C32] text-[#F2F0E8]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium tracking-wider text-[#AAB5A0]">
                  Start With an Onsite Conversation
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[4rem] font-normal leading-[1.06] text-white">
                  Let’s shape your{' '}
                  <span className="italic text-[#D8CEBD]">outdoor space.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#F2F0E8]/85 leading-relaxed">
                  Whether you are considering a complete landscape project or looking for ongoing garden care, start with a straightforward conversation about your site and what you want to achieve.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5">
                <button
                  type="button"
                  onClick={() => handleBookConsultation('Landscape consultation')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F2F0E8] text-[#253C32] text-xs font-medium tracking-wider hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#F2F0E8]/45 text-[#F2F0E8] text-xs font-medium tracking-wider hover:bg-[#F2F0E8]/10 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Falling Leaf · {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 13 — CONTACT FORM & DIRECT STUDIO DETAILS
        ================================================================== */}
        <section id="contact" className="py-24 sm:py-32 bg-[#F2F0E8]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Direct Contact Column */}
              <div className="lg:col-span-4 space-y-8">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#69785B]">
                    Enquire Direct
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#292D29]">
                    Arrange a{' '}
                    <span className="italic text-[#253C32]">site consultation.</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#525852] leading-relaxed">
                    Share a brief outline of your property and goals below, or speak directly with {BUSINESS_INFO.contactName} to discuss your project.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#D8CEBD] space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#69785B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#69785B]">Contact &amp; Phone</p>
                      <p className="mt-0.5 font-medium text-[#292D29]">
                        {BUSINESS_INFO.contactName}
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-[#253C32] hover:underline tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#69785B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#69785B]">Email</p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="mt-0.5 block font-medium text-[#253C32] hover:underline break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#69785B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#69785B]">Service Area</p>
                      <p className="mt-0.5 text-[#292D29]">{BUSINESS_INFO.serviceArea}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram className="w-4 h-4 text-[#69785B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#69785B]">Instagram</p>
                      <a
                        href={BUSINESS_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[#253C32] font-medium hover:underline"
                      >
                        <span>{BUSINESS_INFO.instagramHandle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enquiry Form Column */}
              <div className="lg:col-span-8">
                <EnquiryForm
                  preselectedProjectType={preselectedProjectType}
                  preselectedLocation={preselectedLocation}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          SECTION 14 — FOOTER
      ================================================================== */}
      <footer className="bg-[#1B2C24] text-[#D8CEBD] border-t border-[#253C32]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F2F0E8]/12">
            {/* Brand Column */}
            <div className="md:col-span-4 space-y-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 text-white font-heading text-base font-medium"
              >
                <FallingLeafMark className="w-5 h-5" />
                <span>{BUSINESS_INFO.name}</span>
              </a>
              <p className="text-sm text-[#AAB5A0] leading-relaxed max-w-xs">
                Residential and commercial landscape consultation, design, construction and ongoing garden maintenance across the Northern and Eastern suburbs of Sydney.
              </p>
              <p className="text-xs text-[#AAB5A0]">{BUSINESS_INFO.serviceArea}</p>
            </div>

            {/* Navigation Anchors */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-heading text-xs font-medium tracking-wider text-white">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href.replace('#', ''));
                      }}
                      className="text-[#D8CEBD] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-heading text-xs font-medium tracking-wider text-white">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {CORE_SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => handleServiceAction(service)}
                      className="text-[#D8CEBD] hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Portfolio & Contact */}
            <div className="md:col-span-3 space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-heading text-xs font-medium tracking-wider text-white">
                  Portfolio Locations
                </h3>
                <p className="text-xs text-[#AAB5A0] leading-relaxed">
                  {PROJECTS.map((p) => p.location).join(' · ')}
                </p>
              </div>

              <div className="space-y-1.5 text-sm">
                <h3 className="font-heading text-xs font-medium tracking-wider text-white">
                  Direct Contact
                </h3>
                <p className="text-[#D8CEBD]">{BUSINESS_INFO.contactName}</p>
                <p>
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-white tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white break-all">
                    {BUSINESS_INFO.email}
                  </a>
                </p>
                <p className="pt-1">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#AAB5A0] hover:text-white transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#AAB5A0]">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <p>Northern and Eastern suburbs of Sydney, New South Wales, Australia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
