import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FALLBACK_IMAGE, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    setCheckoutOpen,
  } = useStore();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        className="absolute inset-0 bg-[#041a43]/45 backdrop-blur-xs animate-fade-in"
        onClick={() => setCartOpen(false)}
      />
      <aside className="animate-slide-in-right absolute bottom-0 right-0 top-0 flex w-full max-w-[420px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#dbe7f3] px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#116cf2]" />
            <h2 className="text-lg font-extrabold text-[#041a43]">Your Cart</h2>
            <span className="rounded-full bg-[#eaf2ff] px-2 py-0.5 text-xs font-bold text-[#116cf2]">
              {cart.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f3f6fa] text-[#116cf2]">
                <ShoppingCart className="h-8 w-8" />
              </div>
              <p className="mt-4 text-base font-bold text-[#102a43]">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Explore laptops, accessories, or build your custom PC.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 rounded-full bg-[#041a43] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#116cf2]"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-[#dbe7f3] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover bg-slate-100"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm font-bold text-[#102a43]">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">{item.brand}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-[#dbe7f3] bg-[#f8fafc]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          className="flex h-7 w-7 items-center justify-center text-[#041a43] hover:text-[#116cf2]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-bold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#041a43] hover:text-[#116cf2]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold text-[#041a43]">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#dbe7f3] bg-[#f8fafc] p-5">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span className="text-xl font-extrabold text-[#041a43]">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Delivery charge calculated at checkout. Cash on Delivery available.
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#116cf2] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
            >
              Proceed to checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function WishlistDrawer() {
  const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart } =
    useStore();

  if (!wishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        className="absolute inset-0 bg-[#041a43]/45 backdrop-blur-xs animate-fade-in"
        onClick={() => setWishlistOpen(false)}
      />
      <aside className="animate-slide-in-right absolute bottom-0 right-0 top-0 flex w-full max-w-[400px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#dbe7f3] px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            <h2 className="text-lg font-extrabold text-[#041a43]">Wishlist</h2>
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">
              {wishlist.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {wishlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                <Heart className="h-8 w-8" />
              </div>
              <p className="mt-4 text-base font-bold text-[#102a43]">
                No saved items yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Tap the heart icon on any product to save it here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-[#dbe7f3] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-18 w-18 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#102a43]">
                      {item.name}
                    </p>
                    <p className="text-sm font-extrabold text-[#116cf2]">
                      {formatPrice(item.price)}
                    </p>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item, 1, false);
                          toggleWishlist(item);
                        }}
                        className="rounded-lg bg-[#041a43] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#116cf2]"
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:text-rose-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

export function ProductModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setCheckoutOpen,
  } = useStore();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const liked = isWishlisted(product.id);
  const savings = product.old ? product.old - product.price : 0;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#041a43]/55 backdrop-blur-sm animate-fade-in"
        onClick={() => {
          setQty(1);
          setQuickViewProduct(null);
        }}
      />
      <div className="animate-scale-in relative z-10 grid max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setQty(1);
            setQuickViewProduct(null);
          }}
          aria-label="Close product modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative bg-[#f1f5f9]">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="h-64 w-full object-cover md:h-full"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[#e11d48] px-3 py-1 text-xs font-extrabold text-white shadow-md">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#116cf2]">
            <span>{product.brand}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">{product.category}</span>
          </div>

          <h2 className="mt-2 text-2xl font-extrabold text-[#041a43]">
            {product.name}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="rounded-xl bg-[#041a43] px-3.5 py-2 text-2xl font-extrabold text-[#ffe260]">
              {formatPrice(product.price)}
            </span>
            {product.old && (
              <span className="text-base font-semibold text-slate-400 line-through">
                {formatPrice(product.old)}
              </span>
            )}
            {savings > 0 && (
              <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-extrabold text-rose-700">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.description ||
              'Quality-checked technology selected for everyday reliability and value.'}
          </p>

          {product.specs && product.specs.length > 0 && (
            <ul className="mt-4 space-y-1.5 rounded-2xl border border-[#e7edf5] bg-[#f8fafc] p-3.5 text-xs font-medium text-[#102a43]">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#116cf2]" />
                  {spec}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex items-center gap-3">
            <div className="inline-flex items-center rounded-xl border border-[#dbe7f3] bg-[#f8fafc]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-10 w-10 items-center justify-center text-[#041a43]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[28px] text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-10 w-10 items-center justify-center text-[#041a43]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                liked
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-[#dbe7f3] text-slate-500 hover:text-rose-500'
              }`}
            >
              <Heart className="h-4 w-4" fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                addToCart(product, qty, false);
                setQty(1);
                setQuickViewProduct(null);
              }}
              className="rounded-xl border-2 border-[#041a43] py-3 text-sm font-extrabold text-[#041a43] transition hover:bg-[#041a43] hover:text-white"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(product, qty, false);
                setQty(1);
                setQuickViewProduct(null);
                setCheckoutOpen(true);
              }}
              className="rounded-xl bg-[#116cf2] py-3 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
            >
              Buy now →
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Authentic product
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#116cf2]" />
              Fast Bangladesh delivery
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CheckoutModal() {
  const { cart, cartSubtotal, checkoutOpen, setCheckoutOpen, placeOrder, user } =
    useStore();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    city: 'Dhaka',
    address: '',
    notes: '',
  });
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!checkoutOpen) return null;

  const deliveryFee = form.city === 'Dhaka' ? 80 : 150;
  const total = cartSubtotal + deliveryFee;

  const handleClose = () => {
    setConfirmedOrder(null);
    setCheckoutOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder(form);
    setConfirmedOrder(order);
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#041a43]/60 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />
      <div className="animate-scale-in relative z-10 max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmedOrder ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-[#041a43]">
              Order placed!
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Thank you, {confirmedOrder.customer.name}. Your order ID is{' '}
              <strong className="text-[#116cf2]">{confirmedOrder.id}</strong>.
            </p>
            <div className="mx-auto mt-5 max-w-md rounded-2xl border border-[#dbe7f3] bg-[#f8fafc] p-4 text-left text-sm">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Payment method</span>
                <span className="font-bold">Cash on Delivery</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Total payable</span>
                <span className="font-extrabold text-[#041a43]">
                  {formatPrice(confirmedOrder.total)}
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/orders"
                onClick={handleClose}
                className="rounded-xl bg-[#116cf2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0a58cc]"
              >
                View My Orders
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-[#dbe7f3] px-5 py-2.5 text-sm font-bold text-[#041a43] hover:bg-[#f3f6fa]"
              >
                Continue shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#116cf2]">
              Cash on Delivery
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#041a43]">
              Checkout
            </h2>

            {cart.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                Your cart is empty. Add products before checking out.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#102a43]">
                      Full name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#102a43]">
                      Phone number *
                    </label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#102a43]">
                      Email (optional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#102a43]">
                      Delivery area *
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full rounded-xl border border-[#cbd9e8] bg-white px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                    >
                      <option value="Dhaka">Inside Dhaka (৳80)</option>
                      <option value="Outside Dhaka">Outside Dhaka (৳150)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#102a43]">
                    Full delivery address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House, road, area, district"
                    className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                  />
                </div>

                {/* Order summary */}
                <div className="rounded-2xl border border-[#dbe7f3] bg-[#f8fafc] p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Order summary ({cart.reduce((s, i) => s + i.qty, 0)} items)
                  </h3>
                  <div className="mt-2 max-h-36 space-y-1.5 overflow-y-auto text-sm">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="truncate text-slate-700">
                          {item.name} × {item.qty}
                        </span>
                        <span className="shrink-0 font-bold text-[#041a43]">
                          {formatPrice(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 space-y-1 border-t border-[#dbe7f3] pt-2.5 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span>{formatPrice(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Delivery ({form.city})</span>
                      <span>{formatPrice(deliveryFee)}</span>
                    </div>
                    <div className="flex justify-between pt-1 text-base font-extrabold text-[#041a43]">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#116cf2] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
                >
                  Place order (Cash on Delivery) • {formatPrice(total)}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
