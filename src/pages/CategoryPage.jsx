import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CORE_CATEGORIES, PRODUCTS, slugifyCategory } from '../data/catalog';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { slug = 'all' } = useParams();
  const [sortBy, setSortBy] = useState('featured');
  const [brandFilter, setBrandFilter] = useState('All');

  const categoryMeta =
    CORE_CATEGORIES.find((c) => c.slug === slug) ||
    (slug === 'graphics-cards'
      ? {
          name: 'Graphics Cards',
          slug: 'graphics-cards',
          subtitle: 'GPUs for gaming, editing & 3D workloads',
          image:
            'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85',
        }
      : {
          name: 'All Products',
          slug: 'all',
          subtitle: 'Explore the complete COUNTRYSIDE BD collection',
          image:
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
        });

  const baseProducts = useMemo(() => {
    if (slug === 'all') return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        slugifyCategory(p.category) === slug ||
        (slug === 'pc-build-up' && p.category === 'Graphics Cards')
    );
  }, [slug]);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(baseProducts.map((p) => p.brand)))],
    [baseProducts]
  );

  const visibleProducts = useMemo(() => {
    let list = baseProducts.filter(
      (p) => brandFilter === 'All' || p.brand === brandFilter
    );
    if (sortBy === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [baseProducts, brandFilter, sortBy]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      {/* Hero banner */}
      <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-r from-[#041a43] via-[#082b60] to-[#116cf2] p-7 text-white shadow-lg sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffe260]">
          Category Collection
        </p>
        <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
          {categoryMeta.name}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-slate-200">
          {categoryMeta.subtitle}
        </p>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setBrandFilter(brand)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                brandFilter === brand
                  ? 'bg-[#041a43] text-[#f3c71b]'
                  : 'border border-[#dbe7f3] bg-white text-[#102a43] hover:border-[#116cf2]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500">
            {visibleProducts.length} item{visibleProducts.length === 1 ? '' : 's'}
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#dbe7f3] bg-white px-3 py-2 text-xs font-bold text-[#102a43]"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {visibleProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-[#cbd9e8] bg-white px-6 py-14 text-center">
          <h2 className="text-lg font-extrabold text-[#041a43]">
            More products coming soon to {categoryMeta.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Meanwhile, browse our featured catalog or configure a custom PC.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/category/all"
              className="rounded-full bg-[#116cf2] px-5 py-2.5 text-sm font-bold text-white"
            >
              Browse all products
            </Link>
            <Link
              to="/pc-builder"
              className="rounded-full border border-[#dbe7f3] bg-white px-5 py-2.5 text-sm font-bold text-[#041a43]"
            >
              Open PC Builder
            </Link>
          </div>
        </div>
      )}

      {/* Other Categories */}
      <div className="mt-14">
        <h2 className="text-lg font-extrabold text-[#041a43]">
          Browse other categories
        </h2>
        <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-2">
          {CORE_CATEGORIES.filter((c) => c.slug !== slug).map((cat) => (
            <Link
              key={cat.slug}
              to={cat.slug === 'pc-build-up' ? '/pc-builder' : `/category/${cat.slug}`}
              className="shrink-0 rounded-full border border-[#dbe7f3] bg-white px-4 py-2 text-xs font-bold text-[#102a43] transition hover:border-[#116cf2] hover:text-[#116cf2]"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
