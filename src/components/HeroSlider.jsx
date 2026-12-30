import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Headphones,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';

const SLIDES = [
  {
    id: 'fusa-main',
    type: 'brand',
    eyebrow: 'Premium Quality • Best Price',
    titleTop: 'Your Trusted',
    titleHighlight: 'Technology Partner',
    subtitle:
      'Discover authentic laptops, custom PC builds, monitors, networking gear, and smart gadgets delivered across Bangladesh.',
    ctaLabel: 'Shop Now',
    ctaAction: 'scroll',
    secondaryLabel: 'Build a PC',
    secondaryTo: '/pc-builder',
    bgClass: 'from-[#03122f] via-[#062458] to-[#0b3e91]',
    backdrop:
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1600&q=82',
  },
  {
    id: 'pc-builder',
    type: 'promo',
    eyebrow: '8-Step Guided Builder',
    titleTop: 'Build Your Dream',
    titleHighlight: 'Gaming & Work Rig',
    subtitle:
      'Pick every part step by step — processors, motherboards, RAM, SSDs, and GPUs — with instant live pricing.',
    ctaLabel: 'Launch PC Builder',
    ctaTo: '/pc-builder',
    secondaryLabel: 'Shop Components',
    secondaryTo: '/category/pc-build-up',
    bgClass: 'from-[#031333] via-[#07265c] to-[#0e4fa8]',
    backdrop:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=82',
    image:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1000&q=82',
    badgeIcon: Cpu,
  },
  {
    id: 'accessories',
    type: 'promo',
    eyebrow: 'Curated For Smart Work',
    titleTop: 'Upgrade Every',
    titleHighlight: 'Desk & Workflow',
    subtitle:
      'Explore authentic laptops, mechanical keyboards, 4K docks, Wi-Fi 6 routers, and smart security cameras across Bangladesh.',
    ctaLabel: 'Explore All Products',
    ctaTo: '/category/all',
    secondaryLabel: 'Shop Accessories',
    secondaryTo: '/category/computer-accessories',
    bgClass: 'from-[#041a43] via-[#0b3164] to-[#155e75]',
    backdrop:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=82',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=82',
    badgeIcon: Sparkles,
  },
];

export default function HeroSlider({ onPrimaryClick }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const goPrev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#03122f]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured promotions"
    >
      {/* Slides track */}
      <div
        className="flex w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, idx) => (
          <div key={slide.id} className="w-full shrink-0">
            {slide.type === 'brand' ? (
              <div
                className={`relative flex h-[450px] w-full items-center overflow-hidden bg-gradient-to-r ${slide.bgClass} sm:h-[460px] lg:h-[500px]`}
              >
                {/* Right-side blended high-res tech studio photo */}
                <img
                  src={slide.backdrop}
                  alt="Modern desktop and laptop technology setup"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover opacity-30 mix-blend-luminosity sm:w-[68%] sm:opacity-55 sm:mix-blend-normal"
                />
                {/* Smooth navy gradient scrim over photo for crystal-clear readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03122f] via-[#041a43]/90 to-[#041a43]/25 sm:via-[#041a43]/80" />
                {/* Subtle golden & electric blue ambient glow */}
                <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#116cf2]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#f3c71b]/15 blur-3xl" />

                <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-14 pt-8 sm:px-10 lg:py-12">
                  <div className="max-w-xl text-left text-white">
                    {/* Actual crisp transparent FUSA logo */}
                    <img
                      src="/fusa-logo-light.png"
                      alt="FUSA — Next-Gen Innovation."
                      className="h-11 w-auto object-contain drop-shadow-[0_4px_18px_rgba(243,199,27,0.18)] sm:h-14"
                    />

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#f3c71b]/60 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffe260] backdrop-blur">
                      <Sparkles className="h-3.5 w-3.5" />
                      {slide.eyebrow}
                    </div>

                    <h1 className="mt-3.5 text-3xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-[54px]">
                      {slide.titleTop} <br />
                      <span className="text-[#f3c71b]">{slide.titleHighlight}</span>
                    </h1>

                    <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
                      {slide.subtitle}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={onPrimaryClick}
                        className="inline-flex items-center gap-2 rounded-full bg-[#f3c71b] px-7 py-3 text-sm font-extrabold text-[#041a43] shadow-[0_8px_24px_rgba(243,199,27,0.35)] transition hover:bg-[#ffe260]"
                      >
                        {slide.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <Link
                        to={slide.secondaryTo}
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                      >
                        {slide.secondaryLabel}
                      </Link>
                    </div>

                    {/* Mini trust highlights */}
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs font-semibold text-slate-200">
                      <span className="inline-flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-[#f3c71b]" />
                        Fast Delivery
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#f3c71b]" />
                        100% Genuine
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Headphones className="h-4 w-4 text-[#f3c71b]" />
                        Expert Support
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <RefreshCw className="h-4 w-4 text-[#f3c71b]" />
                        Easy Return
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`relative flex h-[450px] w-full items-center overflow-hidden bg-gradient-to-r ${slide.bgClass} sm:h-[460px] lg:h-[500px]`}
              >
                {/* Blended full-bleed background photo matching Slide 1 */}
                <img
                  src={slide.backdrop}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover opacity-30 mix-blend-luminosity sm:w-[70%] sm:opacity-50 sm:mix-blend-normal"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03122f] via-[#041a43]/90 to-[#041a43]/35 sm:via-[#041a43]/80" />
                <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#116cf2]/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#f3c71b]/15 blur-3xl" />

                <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-6 px-6 pb-14 pt-8 sm:px-10 md:grid-cols-[1.15fr_0.85fr] lg:py-12">
                  <div className="text-left text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3c71b]/60 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffe260] backdrop-blur">
                      <slide.badgeIcon className="h-3.5 w-3.5" />
                      {slide.eyebrow}
                    </span>
                    <h2 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                      {slide.titleTop} <br />
                      <span className="text-[#f3c71b]">{slide.titleHighlight}</span>
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
                      {slide.subtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        to={slide.ctaTo}
                        className="inline-flex items-center gap-2 rounded-full bg-[#f3c71b] px-6 py-3 text-sm font-extrabold text-[#041a43] shadow-lg transition hover:bg-[#ffe260]"
                      >
                        {slide.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={slide.secondaryTo}
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                      >
                        {slide.secondaryLabel}
                      </Link>
                    </div>
                  </div>

                  <div className="hidden justify-end md:flex">
                    <div className="relative overflow-hidden rounded-3xl border-2 border-[#f3c71b]/50 shadow-2xl">
                      <img
                        src={slide.image}
                        alt={slide.titleHighlight}
                        loading="lazy"
                        decoding="async"
                        className="h-[260px] w-[380px] object-cover lg:h-[320px] lg:w-[460px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Left / Right arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#041a43]/55 text-white backdrop-blur transition hover:bg-[#f3c71b] hover:text-[#041a43] sm:left-5 sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#041a43]/55 text-white backdrop-blur transition hover:bg-[#f3c71b] hover:text-[#041a43] sm:right-5 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#041a43]/45 px-3 py-1.5 backdrop-blur">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index
                ? 'w-7 bg-[#f3c71b]'
                : 'w-2 bg-white/55 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
