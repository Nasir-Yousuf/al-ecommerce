import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Cpu, ShieldCheck, Sparkles, Truck } from 'lucide-react';

const SLIDES = [
  {
    id: 'main',
    type: 'image',
    image: '/images/hero-banner.jpg',
    alt: 'Your Trusted Technology Partner — Smart Gadgets. Better Life.',
  },
  {
    id: 'pc-builder',
    type: 'promo',
    eyebrow: 'Custom PC Builder',
    titleTop: 'Build Your Dream',
    titleHighlight: 'Gaming & Work Rig',
    subtitle:
      'Pick every part step by step — processors, motherboards, RAM, SSDs, and GPUs — with instant live pricing.',
    ctaLabel: 'Launch PC Builder',
    ctaTo: '/pc-builder',
    secondaryLabel: 'Shop Components',
    secondaryTo: '/category/pc-build-up',
    bgClass: 'from-[#031333] via-[#07265c] to-[#0e4fa8]',
    image:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1000&q=82',
    badgeIcon: Cpu,
    badgeText: '8-Step Guided Builder',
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
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=82',
    badgeIcon: Sparkles,
    badgeText: 'Authentic Warranty',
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
      className="relative w-full overflow-hidden bg-[#041a43]"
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
            {slide.type === 'image' ? (
              <button
                type="button"
                onClick={onPrimaryClick}
                aria-label="Shop featured technology"
                className="block w-full focus:outline-none"
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="block h-auto w-full object-cover md:aspect-[1920/640] lg:max-h-[540px]"
                />
              </button>
            ) : (
              <div
                className={`relative flex min-h-[260px] w-full items-center bg-gradient-to-r ${slide.bgClass} sm:min-h-[340px] md:aspect-[1920/640] lg:max-h-[540px]`}
              >
                <div className="mx-auto grid w-full max-w-[1280px] items-center gap-6 px-6 py-10 sm:px-10 md:grid-cols-[1.15fr_0.85fr]">
                  <div className="text-left text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3c71b]/60 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffe260] backdrop-blur">
                      <slide.badgeIcon className="h-3.5 w-3.5" />
                      {slide.badgeText}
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
                    <div className="mt-6 hidden flex-wrap gap-5 text-xs font-semibold text-slate-200 sm:flex">
                      <span className="inline-flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-[#f3c71b]" />
                        Fast Delivery Across BD
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#f3c71b]" />
                        100% Authentic Tech
                      </span>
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
