import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  HelpCircle,
  LogOut,
  MessageSquare,
  Package,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AccountPage() {
  const { user, signIn, signOut, orders, wishlist, setWishlistOpen } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn({
      name: form.name.trim() || 'Guest Customer',
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      <div className="mt-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
          COUNTRYSIDE BD
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#041a43]">
          Customer Account
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your profile, orders, saved items, and support requests.
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        {/* Profile / Sign in card */}
        <div className="rounded-3xl border border-[#dbe7f3] bg-white p-6 shadow-sm sm:p-7">
          {user ? (
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#041a43] text-2xl font-black text-[#f3c71b]">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#041a43]">
                    {user.name}
                  </h2>
                  <p className="text-sm text-slate-500">{user.email || 'No email added'}</p>
                  {user.phone && (
                    <p className="text-xs text-slate-500">{user.phone}</p>
                  )}
                </div>
              </div>

              <p className="mt-5 rounded-2xl bg-[#eaf2ff] p-3.5 text-xs font-medium text-[#082b60]">
                Demo storefront mode: your profile, cart, wishlist, and orders are
                saved locally in your browser with no backend required.
              </p>

              <button
                type="button"
                onClick={signOut}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf2ff] text-[#116cf2]">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-[#041a43]">
                    Quick Sign In
                  </h2>
                  <p className="text-xs text-slate-500">
                    No password or database needed — saved locally in your browser.
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#102a43]">
                  Full name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#102a43]">
                  Email address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#102a43]">
                  Phone number
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#116cf2] py-3 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
              >
                Continue to Account
              </button>
            </form>
          )}
        </div>

        {/* Quick shortcuts */}
        <div className="grid gap-3">
          <Link
            to="/orders"
            className="flex items-center gap-4 rounded-2xl border border-[#dbe7f3] bg-white p-5 shadow-xs transition hover:border-[#116cf2]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf2ff] text-[#116cf2]">
              <Package className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#041a43]">
                My orders ({orders.length})
              </h3>
              <p className="text-xs text-slate-500">
                View placed orders and check statuses
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="flex items-center gap-4 rounded-2xl border border-[#dbe7f3] bg-white p-5 text-left shadow-xs transition hover:border-rose-300"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
              <Heart className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#041a43]">
                Wishlist ({wishlist.length})
              </h3>
              <p className="text-xs text-slate-500">
                Items you saved for later
              </p>
            </div>
          </button>

          <Link
            to="/support"
            className="flex items-center gap-4 rounded-2xl border border-[#dbe7f3] bg-white p-5 shadow-xs transition hover:border-[#116cf2]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <MessageSquare className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#041a43]">
                Support Center
              </h3>
              <p className="text-xs text-slate-500">
                Open a ticket and chat with our care team
              </p>
            </div>
          </Link>

          <Link
            to="/help"
            className="flex items-center gap-4 rounded-2xl border border-[#dbe7f3] bg-white p-5 shadow-xs transition hover:border-[#116cf2]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <HelpCircle className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#041a43]">
                Help & FAQs
              </h3>
              <p className="text-xs text-slate-500">
                Answers on delivery, payments, warranty & returns
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
