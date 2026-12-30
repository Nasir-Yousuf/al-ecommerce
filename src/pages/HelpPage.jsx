import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Search } from 'lucide-react';
import { HELP_FAQS } from '../data/catalog';

export default function HelpPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(HELP_FAQS[0].id);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(HELP_FAQS.map((f) => f.category)))],
    []
  );

  const filtered = useMemo(
    () =>
      HELP_FAQS.filter(
        (item) =>
          (category === 'All' || item.category === category) &&
          `${item.question} ${item.answer}`
            .toLowerCase()
            .includes(query.trim().toLowerCase())
      ),
    [category, query]
  );

  return (
    <div className="mx-auto max-w-[920px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      <div className="mt-4 rounded-3xl bg-gradient-to-br from-[#041a43] via-[#082b60] to-[#116cf2] p-8 text-white shadow-xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffe260]">
          COUNTRYSIDE BD SUPPORT
        </p>
        <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
          How can we help?
        </h1>
        <p className="mt-2 text-sm text-slate-200">
          Find clear answers about orders, delivery, payments and products.
        </p>
        <div className="relative mt-5 max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles"
            className="w-full rounded-full bg-white py-3 pl-11 pr-4 text-sm text-[#102a43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#f3c71b]"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              category === cat
                ? 'bg-[#041a43] text-[#f3c71b]'
                : 'border border-[#dbe7f3] bg-white text-[#102a43] hover:border-[#116cf2]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordions */}
      <div className="mt-5 space-y-3">
        {filtered.map((item) => {
          const open = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[#dbe7f3] bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#116cf2]">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block text-base font-bold text-[#041a43]">
                    {item.question}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f6fa] text-[#041a43]">
                  {open ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>
              {open && (
                <div className="border-t border-slate-100 bg-[#f8fafc] px-5 py-4 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#cbd9e8] bg-white py-10 text-center text-sm text-slate-500">
            No help articles match “{query}”.
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#dbe7f3] bg-white p-6 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="text-lg font-extrabold text-[#041a43]">
            Still need help?
          </h2>
          <p className="text-sm text-slate-500">
            Our support team can confirm the latest store policy for your order.
          </p>
        </div>
        <Link
          to="/support"
          className="shrink-0 rounded-full bg-[#116cf2] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
