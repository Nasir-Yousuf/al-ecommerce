import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  ChevronDown,
  Cpu,
  Headphones,
  Heart,
  Keyboard,
  Laptop,
  LayoutGrid,
  Menu,
  PhoneCall,
  Printer,
  Search,
  ShoppingCart,
  Sparkles,
  Usb,
  User,
  X,
} from 'lucide-react';
import { CORE_CATEGORIES, NAV_CATEGORIES, PRODUCTS, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const NavIcon = ({ name, className = 'h-4 w-4' }) => {
  switch (name) {
    case 'laptop':
      return <Laptop className={className} />;
    case 'keyboard':
      return <Keyboard className={className} />;
    case 'usb':
      return <Usb className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'printer':
      return <Printer className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    default:
      return <Headphones className={className} />;
  }
};

export default function Header() {
  const {
    cartCount,
    wishlist,
    user,
    searchQuery,
    setSearchQuery,
    setCartOpen,
    setWishlistOpen,
    setQuickViewProduct,
  } = useStore();
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const catRef = useRef(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onDocClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchFocused(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter((p) =>
        `${p.name} ${p.brand} ${p.category}`
          .toLowerCase()
          .includes(searchQuery.trim().toLowerCase())
      ).slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchFocused(false);
    navigate('/');
    setTimeout(() => {
      document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(10,30,66,0.06)]">
      {/* Main header row */}
      <div className="mx-auto flex h-[72px] md:h-[78px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dbe7f3] text-[#041a43] transition hover:bg-[#f3f6fa] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/"
            onClick={() => setSearchQuery('')}
            aria-label="COUNTRYSIDE BD home"
            className="flex shrink-0 items-center"
          >
            <img
              src="/countryside-bd-authenticity-logo.jpeg"
              alt="COUNTRYSIDE BD — A Symbol of Authenticity"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>
        </div>

        {/* Desktop search bar */}
        <div ref={searchRef} className="relative hidden flex-1 max-w-[520px] md:block">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center overflow-hidden rounded-full border-2 border-[#dbe7f3] bg-[#f8fafc] pl-4 pr-1.5 transition focus-within:border-[#116cf2] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(17,108,242,0.1)]"
          >
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
              placeholder="Search products, brands and more..."
              className="w-full bg-transparent py-2.5 text-sm text-[#102a43] placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#041a43] text-[#f3c71b] transition hover:bg-[#116cf2] hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Instant search dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-[#dbe7f3] bg-white shadow-2xl">
              {searchResults.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(item);
                        setSearchFocused(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-[#f3f6fa]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#102a43]">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.brand} · {item.category}
                        </p>
                      </div>
                      <span className="text-sm font-extrabold text-[#116cf2]">
                        {formatPrice(item.price)}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-4 py-5 text-center text-sm text-slate-500">
                  No products found for “{searchQuery}”.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/support"
            className="hidden items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition hover:bg-[#f3f6fa] lg:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf2ff] text-[#116cf2]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] text-slate-500">Need help?</span>
              <span className="block text-xs font-bold text-[#041a43]">
                Support available
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe7f3] bg-white text-[#102a43] transition hover:border-rose-300 hover:text-rose-500"
          >
            <Heart className="h-[18px] w-[18px]" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#116cf2] px-1 text-[10px] font-bold text-white">
              {wishlist.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe7f3] bg-white text-[#102a43] transition hover:border-[#116cf2] hover:text-[#116cf2]"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#f59e0b] px-1 text-[10px] font-extrabold text-[#041a43]">
              {cartCount}
            </span>
          </button>

          <Link
            to="/account"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#041a43] px-3.5 text-xs font-bold text-white transition hover:bg-[#116cf2] sm:px-4 sm:text-sm"
          >
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Account'}</span>
          </Link>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="px-4 pb-3 md:hidden">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center overflow-hidden rounded-full border border-[#dbe7f3] bg-[#f8fafc] pl-4 pr-1.5"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, brands and more..."
            className="w-full bg-transparent py-2 text-sm text-[#102a43] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#041a43] text-[#f3c71b]"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Desktop signature navy & gold pill navigation bar */}
      <div className="hidden bg-white pb-2.5 pt-1 md:block">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6" ref={catRef}>
          <nav className="cs-nav-pill relative flex h-[54px] items-center px-1.5">
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              aria-expanded={catOpen}
              className="cs-browse-btn inline-flex h-[42px] min-w-[210px] shrink-0 items-center justify-between gap-2 rounded-full px-5 text-[13px] font-extrabold transition"
            >
              <span className="inline-flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" />
                Browse categories
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  catOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div className="no-scrollbar flex flex-1 items-center overflow-x-auto pl-2">
              {NAV_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  to={cat.slug === 'pc-build-up' ? '/pc-builder' : `/category/${cat.slug}`}
                  className="cs-nav-divider inline-flex h-9 shrink-0 items-center gap-2 px-4 text-[13px] font-semibold text-white transition hover:bg-[#123a6d] first:rounded-l-lg last:rounded-r-lg"
                >
                  <NavIcon name={cat.icon} className="h-4 w-4 text-[#f3c71b]" />
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>

            {/* Mega Dropdown */}
            {catOpen && (
              <div className="animate-scale-in absolute left-0 right-0 top-[calc(100%+10px)] z-50 rounded-3xl border border-[#dbe7f3] bg-white p-5 shadow-[0_24px_60px_rgba(4,26,67,0.2)]">
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#041a43]">
                    Shop by category
                  </h3>
                  <Link
                    to="/pc-builder"
                    onClick={() => setCatOpen(false)}
                    className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-bold text-[#116cf2] hover:bg-[#116cf2] hover:text-white transition"
                  >
                    Open PC Builder →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {CORE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={cat.slug === 'pc-build-up' ? '/pc-builder' : `/category/${cat.slug}`}
                      onClick={() => setCatOpen(false)}
                      className="group flex items-center gap-3 rounded-2xl border border-[#eef3f8] p-2.5 transition hover:border-[#116cf2]/40 hover:bg-[#f5f9ff]"
                    >
                      <img
                        src={cat.image}
                        onError={(e) => {
                          e.currentTarget.src = cat.fallback;
                        }}
                        alt={cat.name}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#102a43] group-hover:text-[#116cf2]">
                          {cat.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">{cat.subtitle}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>

      {/* Mobile slide-over navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] md:hidden">
          <div
            className="absolute inset-0 bg-[#041a43]/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute bottom-0 left-0 top-0 flex w-[84%] max-w-[320px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#dbe7f3] px-4 py-3.5">
              <img
                src="/countryside-bd-authenticity-logo.jpeg"
                alt="COUNTRYSIDE BD"
                className="h-10 w-auto"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Categories
              </p>
              <div className="space-y-1">
                {CORE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={cat.slug === 'pc-build-up' ? '/pc-builder' : `/category/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-semibold text-[#102a43] hover:bg-[#f3f6fa]"
                  >
                    <img
                      src={cat.image}
                      onError={(e) => {
                        e.currentTarget.src = cat.fallback;
                      }}
                      alt=""
                      className="h-9 w-9 rounded-lg object-cover"
                    />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>

              <div className="my-4 border-t border-slate-100" />
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pages
              </p>
              <div className="space-y-1 text-sm font-semibold text-[#102a43]">
                <Link to="/pc-builder" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-[#f3f6fa]">
                  PC Builder
                </Link>
                <Link to="/orders" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-[#f3f6fa]">
                  My Orders
                </Link>
                <Link to="/account" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-[#f3f6fa]">
                  Customer Account
                </Link>
                <Link to="/support" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-[#f3f6fa]">
                  Support Center
                </Link>
                <Link to="/help" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-[#f3f6fa]">
                  Help & FAQ
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
