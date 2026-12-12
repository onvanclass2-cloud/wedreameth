import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/consultancyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onScheduleClick,
  onExploreServices,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isPaused || isHovered) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, totalSlides]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="top" className="scroll-mt-16 bg-white border-b border-slate-200">
      {/* Unified Full-Width Merged Text + Image Carousel Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="WeDream Consultancy executive search and talent advisory highlights"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] bg-[#0B1A36] overflow-hidden"
      >
        {/* Background Slide Stack with compositor-only opacity transitions */}
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <ResilientImage
                src={slide.src}
                alt={slide.alt}
                fallbackTitle={slide.title}
                className={`w-full h-full object-cover object-center ${slide.cropClass ?? ''}`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrims ensuring >=4.5:1 legibility across all slide frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#0B1A36]/92 via-[#0B1A36]/75 to-[#0B1A36]/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B1A36]/85 via-transparent to-[#0B1A36]/40 pointer-events-none"
        />

        {/* Foreground Merged Editorial Copy & Carousel Controls */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] py-12 lg:py-16 flex flex-col justify-between gap-10">
          {/* Top Slide Benchmark + Counter */}
          <div className="flex flex-wrap items-center justify-end gap-4">
            <div className="inline-flex items-center gap-3 text-xs font-mono tabular-nums text-white/90">
              <span className="text-[#E2B75B]">{activeSlide.benchmark}</span>
              <span aria-hidden="true" className="text-white/40">|</span>
              <span>0{activeIndex + 1} / 0{totalSlides}</span>
            </div>
          </div>

          {/* Center-Left Merged Proposition Headline, Subtitle & Primary CTA */}
          <div className="max-w-2xl space-y-6 my-auto">
            <h1
              className="font-semibold tracking-tight text-white leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
            >
              {activeSlide.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl tracking-[0.01em]">
              {activeSlide.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#10254D] bg-white hover:bg-slate-100 active:bg-slate-200 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B]"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight className="w-4 h-4 text-[#6B1D2F]" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center py-2.5 text-sm font-medium text-white hover:text-[#E2B75B] border-b border-[#E2B75B]/70 hover:border-[#E2B75B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>

          {/* Bottom Carousel Navigation Bar */}
          <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Select hero slide"
              className="grid grid-cols-7 gap-2 w-full sm:max-w-md"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show slide ${index + 1}: ${slide.title}`}
                    onClick={() => setActiveIndex(index)}
                    className="py-2 cursor-pointer group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B] rounded-xs"
                  >
                    <span
                      className={`block h-1 w-full rounded-full transition-colors duration-200 ${
                        isCurrent ? 'bg-[#E2B75B]' : 'bg-white/30 group-hover:bg-white/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#5B1626]/90 hover:bg-[#6B1D2F] text-white border border-white/20 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B]"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#5B1626]/90 hover:bg-[#6B1D2F] text-white border border-white/20 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#5B1626]/90 hover:bg-[#6B1D2F] text-white border border-white/20 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* A Message from the CEO & Founder */}
      <div className="bg-white py-16 lg:py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div>
                <p className="text-sm font-medium text-[#6B1D2F] mb-2">Leadership Note</p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#10254D] text-balance">
                  A Message from the CEO &amp; Founder
                </h2>
              </div>

              <div className="w-12 h-0.5 bg-[#E2B75B]" aria-hidden="true" />

              <div className="bg-[#F8F9FB] border border-slate-200 rounded-lg p-5 space-y-3">
                <p className="text-sm font-semibold text-[#10254D] leading-relaxed">
                  &ldquo;Together, let&apos;s turn opportunities into achievements.&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-200 text-xs">
                  <div className="font-semibold text-[#6B1D2F]">CEO &amp; Founder</div>
                  <div className="text-slate-600 mt-0.5">WeDream Consultancy</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 border-l-2 border-[#6B1D2F] pl-6 sm:pl-8 space-y-5 text-base text-slate-700 leading-relaxed">
              <p className="text-lg font-medium text-[#10254D] leading-relaxed">
                At WeDream Consultancy, we believe that people, opportunities, and meaningful
                connections are the driving forces of sustainable development.
              </p>

              <p>
                We established WeDream with a vision to respond to emerging needs in our society by
                bridging gaps between employers and qualified talent, young people and
                opportunities, and institutions and meaningful partnerships.
              </p>

              <p>
                Today, organizations increasingly need reliable human resource solutions,
                professional recruitment services, and organizational development support. At the
                same time, young people need access to scholarships, practical skills, career
                guidance, and opportunities to realize their potential. There is also a growing
                demand for well-organized events that bring people, ideas, and institutions
                together.
              </p>

              <p>
                These needs define our purpose and shape our core services: HR Recruitment and
                Consultancy, Youth Skills Development and Opportunities, and Event Organization and
                Management.
              </p>

              <p>
                Our ambition is to grow beyond a conventional service provider and become a trusted
                hub for talent, opportunity, learning, and meaningful engagement.
              </p>

              <p>
                At WeDream, we don&apos;t just provide services; we build connections, unlock
                potential, and create opportunities for a better future.
              </p>

              <p className="font-semibold text-[#10254D] pt-1">
                Together, let&apos;s turn opportunities into achievements.
              </p>

              <div className="pt-4 border-t border-slate-200">
                <div className="text-sm font-semibold text-[#10254D]">CEO &amp; Founder</div>
                <div className="text-sm font-medium text-[#6B1D2F]">WeDream Consultancy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
