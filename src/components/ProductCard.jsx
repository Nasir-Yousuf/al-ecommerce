import { ArrowRight, Eye, Heart, ShoppingCart } from 'lucide-react';
import { FALLBACK_IMAGE, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, setCheckoutOpen } =
    useStore();
  const liked = isWishlisted(product.id);
  const limited = product.stock === 'Limited stock';

  const handleBuyNow = () => {
    addToCart(product, 1, false);
    setCheckoutOpen(true);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#dbe7f3] bg-white shadow-[0_4px_18px_rgba(16,42,67,0.05)] transition duration-200 hover:-translate-y-1 hover:border-[#116cf2]/40 hover:shadow-[0_14px_30px_rgba(16,42,67,0.11)]">
      {/* Image stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1f5f9]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Top badge */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#e11d48] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-white shadow-md">
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border bg-white/95 shadow-sm backdrop-blur transition hover:scale-105 ${
            liked
              ? 'border-rose-200 text-rose-500'
              : 'border-slate-200 text-slate-600 hover:text-rose-500'
          }`}
        >
          <Heart className="h-4 w-4" fill={liked ? 'currentColor' : 'none'} />
        </button>

        {/* Quick view button */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#041a43]/90 py-2 text-xs font-semibold text-white opacity-0 backdrop-blur transition duration-200 hover:bg-[#082b60] group-hover:opacity-100 focus:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          Quick view
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">
          <span className="text-[#116cf2]">{product.brand}</span>
          <span>•</span>
          <span className="truncate">{product.category}</span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="mt-1.5 text-left text-[15px] font-bold leading-snug text-[#102a43] transition hover:text-[#116cf2] line-clamp-2"
        >
          {product.name}
        </button>

        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
          <span
            className={`h-2 w-2 rounded-full ${
              limited ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
          />
          <span className={limited ? 'text-amber-700' : 'text-emerald-700'}>
            {product.stock}
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-extrabold tracking-tight text-[#041a43]">
            {formatPrice(product.price)}
          </span>
          {product.old && (
            <span className="text-xs font-medium text-slate-400 line-through">
              {formatPrice(product.old)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            onClick={() => addToCart(product, 1, false)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#dbe7f3] bg-[#f3f6fa] px-2.5 py-2.5 text-xs font-bold text-[#041a43] transition hover:border-[#041a43] hover:bg-[#041a43] hover:text-white"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
            Add to cart
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#116cf2] px-2.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0a58cc]"
          >
            Buy now
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}
