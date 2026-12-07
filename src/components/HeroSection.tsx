import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { BENCHMARK_METRICS, HERO_SLIDES } from '../data/consultancyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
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

              <a
                href="#capabilities"
                className="inline-flex items-center py-2.5 text-sm font-medium text-white hover:text-[#E2B75B] border-b border-[#E2B75B]/70 hover:border-[#E2B75B] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Practice Areas
              </a>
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

      {/* Crisp White 4-Column Benchmark Strip below the Merged Hero Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENCHMARK_METRICS.map((item, idx) => (
            <div key={item.label} className="space-y-1.5">
              <div
                className={`font-mono text-2xl sm:text-3xl font-medium tracking-tight tabular-nums ${
                  idx % 2 === 0 ? 'text-[#10254D]' : 'text-[#6B1D2F]'
                }`}
              >
                {item.value}
              </div>
              <div className="text-sm font-semibold text-slate-900">{item.label}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
