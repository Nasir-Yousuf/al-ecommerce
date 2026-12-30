import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  Flame,
  HardDrive,
  Headphones,
  Laptop,
  Layers,
  Lock,
  MemoryStick,
  Monitor,
  PcCase,
  Printer,
  ShieldCheck,
  Sparkles,
  Truck,
  Tv,
  Watch,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import {
  BRANDS,
  CORE_CATEGORIES,
  FEATURED_CATEGORY_TILES,
  FILTER_TABS,
  PRODUCTS,
  WHY_PILLARS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const TileIcon = ({ name }) => {
  const cls = 'h-6 w-6';
  switch (name) {
    case 'pc': return <PcCase className={cls} />;
    case 'laptop': return <Laptop className={cls} />;
    case 'wind': return <Wind className={cls} />;
    case 'monitor': return <Monitor className={cls} />;
    case 'cpu': return <Cpu className={cls} />;
    case 'circuit': return <Layers className={cls} />;
    case 'drive': return <HardDrive className={cls} />;
    case 'gpu': return <Sparkles className={cls} />;
    case 'memory': return <MemoryStick className={cls} />;
    case 'tv': return <Tv className={cls} />;
    case 'wifi': return <Wifi className={cls} />;
    case 'display': return <Monitor className={cls} />;
    case 'printer': return <Printer className={cls} />;
    case 'flame': return <Flame className={cls} />;
    case 'waves': return <Waves className={cls} />;
    case 'watch': return <Watch className={cls} />;
    case 'camera': return <Camera className={cls} />;
    default: return <Headphones className={cls} />;
  }
};

export default function HomePage() {
  const { searchQuery, setSearchQuery, newsletterSubscribed, subscribeNewsletter } =
    useStore();
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showAllCats, setShowAllCats] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchTab =
        activeTab === 'All' ||
        p.category.toLowerCase() === activeTab.toLowerCase() ||
        (activeTab === 'PC Build Up' &&
          (p.category === 'PC Build Up' || p.category === 'Graphics Cards'));
      const matchQuery =
        !q || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });

    if (sortBy === 'low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeTab, sortBy, searchQuery]);

  const scrollToProducts = () => {
    document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    subscribeNewsletter(emailInput.trim());
    setEmailInput('');
  };

  return (
    <div id="top">
      {/* Hero Banner */}
      <section className="bg-[#041a43]">
        <div className="mx-auto max-w-[1440px]">
          <button
            type="button"
            onClick={scrollToProducts}
            aria-label="Shop featured technology"
            className="group relative block w-full overflow-hidden text-left focus:outline-none"
          >
            <img
              src="/images/hero-banner.png"
              alt="COUNTRYSIDE BD — Your Trusted Technology Partner. Smart Gadgets. Better Life."
              className="block h-auto w-full object-cover transition duration-700 group-hover:scale-[1.015]"
            />
          </button>
        </div>
      </section>

      {/* Value / Trust Strip */}
      <section className="border-b border-[#dbe7f3] bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: 'Authentic products',
              sub: 'Quality checked tech',
              color: 'text-[#116cf2] bg-[#eaf2ff]',
            },
            {
              icon: Truck,
              title: 'Fast delivery',
              sub: 'Across Bangladesh',
              color: 'text-amber-600 bg-amber-50',
            },
            {
              icon: Headphones,
              title: 'Expert guidance',
              sub: 'Before & after purchase',
              color: 'text-emerald-600 bg-emerald-50',
            },
            {
              icon: Lock,
              title: 'Secure shopping',
              sub: 'Shop with confidence',
              color: 'text-[#041a43] bg-slate-100',
            },
          ].map(({ icon: Icon, title, sub, color }) => (
            <div key={title} className="flex items-center gap-3.5">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${color}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#041a43]">{title}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories (17 tiles) */}
      <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#116cf2]">
              Explore our range
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#041a43] sm:text-3xl">
              Featured Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore our wide range of tech products
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllCats((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe7f3] bg-white px-4 py-2 text-xs font-bold text-[#041a43] shadow-xs transition hover:border-[#116cf2] hover:text-[#116cf2]"
          >
            {showAllCats ? 'Hide visual grid' : 'View all categories'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 xl:grid-cols-9">
          {FEATURED_CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.label}
              to={tile.to}
              className="group flex flex-col items-center justify-center rounded-2xl border border-[#dbe7f3] bg-white px-2 py-4 text-center shadow-[0_3px_12px_rgba(16,42,67,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#116cf2] hover:shadow-[0_10px_24px_rgba(17,108,242,0.12)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3f6fa] text-[#082b60] transition group-hover:bg-[#041a43] group-hover:text-[#f3c71b]">
                <TileIcon name={tile.icon} />
              </span>
              <span className="mt-2.5 text-xs font-bold leading-tight text-[#102a43] group-hover:text-[#116cf2]">
                {tile.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Expandable rich image category cards */}
        {showAllCats && (
          <div className="animate-fade-in mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CORE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.slug === 'pc-build-up' ? '/pc-builder' : `/category/${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-[#dbe7f3] bg-white shadow-sm"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    onError={(e) => {
                      e.currentTarget.src = cat.fallback;
                    }}
                    alt={cat.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-extrabold text-[#041a43] group-hover:text-[#116cf2]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Technology / Product Grid */}
      <section
        id="featured-products"
        className="mx-auto max-w-[1280px] scroll-mt-28 px-4 pt-14 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#116cf2]">
              Curated for you
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#041a43] sm:text-3xl">
              Featured technology
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore popular technology, compare prices and choose the right setup.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="rounded-full bg-[#eaf2ff] px-3 py-1.5 text-xs font-bold text-[#116cf2] hover:bg-[#116cf2] hover:text-white"
              >
                Clear “{searchQuery}” ×
              </button>
            )}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-xl border border-[#dbe7f3] bg-white px-3.5 py-2 text-xs font-bold text-[#102a43] shadow-xs focus:border-[#116cf2] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#041a43] text-[#f3c71b] shadow-md'
                    : 'border border-[#dbe7f3] bg-white text-[#102a43] hover:border-[#116cf2] hover:text-[#116cf2]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-[#cbd9e8] bg-white py-14 text-center">
            <p className="text-base font-bold text-[#041a43]">
              No matching products in this filter yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try switching back to All categories or clearing your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#116cf2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0a58cc]"
            >
              Show all products
            </button>
          </div>
        )}
      </section>

      {/* Dual Editorial Promo Banners */}
      <section className="mx-auto max-w-[1280px] px-4 pt-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            to="/pc-builder"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041a43] via-[#0a2f6c] to-[#116cf2] p-8 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:p-10"
          >
            <div className="relative z-10 max-w-sm">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ffe260]">
                Curated for creators
              </p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                Build your <br />
                <span className="text-[#f3c71b]">best setup.</span>
              </h3>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f3c71b] px-5 py-2.5 text-sm font-extrabold text-[#041a43] transition group-hover:bg-[#ffe260]">
                Explore PC builds
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <Cpu className="absolute -bottom-6 -right-6 h-44 w-44 text-white/10 transition duration-500 group-hover:rotate-6 group-hover:scale-110" />
          </Link>

          <Link
            to="/category/computer-accessories"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b2545] via-[#133b6e] to-[#1e6091] p-8 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:p-10"
          >
            <div className="relative z-10 max-w-sm">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                Curated for smart work
              </p>
              <h3 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                Power your <br />
                <span className="text-[#f3c71b]">everyday.</span>
              </h3>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#041a43] transition group-hover:bg-[#f3c71b]">
                Shop accessories
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <Headphones className="absolute -bottom-6 -right-6 h-44 w-44 text-white/10 transition duration-500 group-hover:-rotate-6 group-hover:scale-110" />
          </Link>
        </div>
      </section>

      {/* Brands we admire */}
      <section className="mx-auto max-w-[1280px] px-4 pt-14 sm:px-6">
        <div className="rounded-3xl border border-[#dbe7f3] bg-white px-6 py-10 text-center shadow-xs sm:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
            Trusted ecosystem
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#041a43] sm:text-3xl">
            Brands we admire
          </h2>
          <p className="mx-auto mt-1 max-w-xl text-sm text-slate-500">
            Technology brands selected for everyday performance and reliability.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex h-16 items-center justify-center rounded-2xl border border-[#e7edf5] bg-[#f8fafc] px-4 text-lg font-black tracking-wider text-[#082b60] transition hover:border-[#116cf2] hover:bg-white hover:text-[#116cf2]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why COUNTRYSIDE BD */}
      <section className="mx-auto max-w-[1280px] px-4 pt-14 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
            Why Countryside BD
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#041a43] sm:text-3xl">
            Technology should feel simple.
          </h2>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_PILLARS.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[#dbe7f3] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#116cf2]/40 hover:shadow-md"
            >
              <span className="inline-block rounded-lg bg-[#eaf2ff] px-2.5 py-1 text-xs font-black text-[#116cf2]">
                {item.num}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-[#041a43]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-[1280px] px-4 pt-14 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#041a43] via-[#082b60] to-[#116cf2] p-8 text-white shadow-xl sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffe260]">
                Stay ahead
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                A smarter inbox starts here.
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Product inspiration, practical buying advice and member-only offers —
                delivered occasionally.
              </p>
            </div>

            {newsletterSubscribed ? (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#f3c71b]/50 bg-white/10 px-5 py-3.5 text-sm font-bold text-[#ffe260] backdrop-blur">
                <CheckCircle2 className="h-5 w-5" />
                Subscribed with {newsletterSubscribed}
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-300 focus:border-[#f3c71b] focus:bg-white/15 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f3c71b] px-6 py-3 text-sm font-extrabold text-[#041a43] transition hover:bg-[#ffe260]"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
