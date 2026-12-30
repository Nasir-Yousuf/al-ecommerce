import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { PC_BUILDER_STEPS, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function PcBuilderPage() {
  const { addManyToCart, setCheckoutOpen } = useStore();
  const [selected, setSelected] = useState({});
  const [activeStepId, setActiveStepId] = useState(null);

  const activeStep = PC_BUILDER_STEPS.find((s) => s.id === activeStepId);
  const selectedList = useMemo(
    () =>
      PC_BUILDER_STEPS.map((step) => selected[step.id]).filter(Boolean),
    [selected]
  );

  const totalPrice = useMemo(
    () => selectedList.reduce((sum, item) => sum + item.price, 0),
    [selectedList]
  );

  const handleSelect = (stepId, option) => {
    setSelected((prev) => ({
      ...prev,
      [stepId]: { ...option, component: stepId },
    }));
    setActiveStepId(null);
  };

  const handleRemove = (stepId) => {
    setSelected((prev) => {
      const next = { ...prev };
      delete next[stepId];
      return next;
    });
  };

  const handleAddBuildToCart = () => {
    if (selectedList.length === 0) return;
    addManyToCart(
      selectedList.map((item) => ({
        ...item,
        category: 'PC Build Up',
        sku: `BUILD-${item.id.replace('builder-', '').toUpperCase()}`,
      })),
      true
    );
  };

  const handleBuyBuildNow = () => {
    if (selectedList.length === 0) return;
    addManyToCart(
      selectedList.map((item) => ({
        ...item,
        category: 'PC Build Up',
        sku: `BUILD-${item.id.replace('builder-', '').toUpperCase()}`,
      })),
      false
    );
    setCheckoutOpen(true);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      {/* Hero header */}
      <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#041a43] via-[#082b60] to-[#116cf2] p-7 text-white shadow-xl sm:p-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffe260]">
              COUNTRYSIDE BD · CUSTOM PC
            </p>
            <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
              Build a PC that fits your needs.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-200">
              Choose one part at a time. Your full configuration and total price
              update instantly.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
            <Cpu className="h-7 w-7 text-[#f3c71b]" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-200">
                Progress
              </p>
              <p className="text-lg font-extrabold">
                {selectedList.length} of {PC_BUILDER_STEPS.length} selected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-col layout */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Component list */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#116cf2]">
                Step by step
              </p>
              <h2 className="text-xl font-extrabold text-[#041a43]">
                Choose your components
              </h2>
            </div>
            <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-bold text-[#116cf2]">
              {selectedList.length} of {PC_BUILDER_STEPS.length} selected
            </span>
          </div>

          <div className="space-y-3">
            {PC_BUILDER_STEPS.map((step, index) => {
              const part = selected[step.id];
              return (
                <div
                  key={step.id}
                  className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs transition sm:flex-row sm:items-center ${
                    part ? 'border-[#116cf2]/50 bg-[#f8fbff]' : 'border-[#dbe7f3]'
                  }`}
                >
                  <div className="flex flex-1 items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${
                        part
                          ? 'bg-[#116cf2] text-white'
                          : 'bg-[#f3f6fa] text-[#082b60]'
                      }`}
                    >
                      {part ? <Check className="h-5 w-5" /> : `0${index + 1}`}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-[#041a43]">
                          {step.label}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            step.required
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {step.required ? 'Required' : 'Optional'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {part ? `${part.brand} · ${part.details}` : step.description}
                      </p>
                      {part ? (
                        <p className="mt-1 text-sm font-bold text-[#116cf2]">
                          {part.name} — {formatPrice(part.price)}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs font-medium italic text-slate-400">
                          No part selected
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                    {part && (
                      <button
                        type="button"
                        onClick={() => handleRemove(step.id)}
                        aria-label={`Remove ${step.label}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-200 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveStepId(step.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                        part
                          ? 'border border-[#116cf2] bg-white text-[#116cf2] hover:bg-[#eaf2ff]'
                          : 'bg-[#041a43] text-white hover:bg-[#116cf2]'
                      }`}
                    >
                      {part ? 'Change' : 'Choose'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sticky summary card */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-[#dbe7f3] bg-white p-6 shadow-lg">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#116cf2]">
              Your build
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold text-[#041a43]">
              Configuration summary
            </h2>

            {selectedList.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-[#cbd9e8] bg-[#f8fafc] p-5 text-center text-sm text-slate-500">
                Select your first component to start building.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {PC_BUILDER_STEPS.filter((s) => selected[s.id]).map((s) => (
                  <li key={s.id} className="flex items-start justify-between gap-2 py-2.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase text-slate-400">
                        {s.label}
                      </p>
                      <p className="font-semibold text-[#102a43]">
                        {selected[s.id].name}
                      </p>
                    </div>
                    <span className="shrink-0 font-extrabold text-[#041a43]">
                      {formatPrice(selected[s.id].price)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 rounded-2xl bg-[#041a43] p-4 text-white">
              <p className="text-xs text-slate-300">Estimated total</p>
              <p className="mt-0.5 text-3xl font-extrabold text-[#ffe260]">
                {formatPrice(totalPrice)}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                Price includes selected components only. Delivery cost is
                calculated at checkout.
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                disabled={selectedList.length === 0}
                onClick={handleAddBuildToCart}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#116cf2] py-3 text-sm font-extrabold text-white transition hover:bg-[#0a58cc] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Add to cart →
              </button>
              <button
                type="button"
                disabled={selectedList.length === 0}
                onClick={handleBuyBuildNow}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#f3c71b] py-3 text-sm font-extrabold text-[#041a43] transition hover:bg-[#ffe260] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Buy now →
              </button>
              <button
                type="button"
                disabled={selectedList.length === 0}
                onClick={() => setSelected({})}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#dbe7f3] py-2.5 text-xs font-bold text-slate-600 transition hover:bg-[#f3f6fa] disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear build
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Component Picker Modal */}
      {activeStep && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#041a43]/55 backdrop-blur-sm animate-fade-in"
            onClick={() => setActiveStepId(null)}
          />
          <div className="animate-scale-in relative z-10 max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#116cf2]">
                  Select Component
                </p>
                <h2 className="text-2xl font-extrabold text-[#041a43]">
                  {activeStep.label}
                </h2>
                <p className="text-xs text-slate-500">{activeStep.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStepId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {activeStep.options.map((option) => {
                const isSelected = selected[activeStep.id]?.id === option.id;
                return (
                  <div
                    key={option.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border transition ${
                      isSelected
                        ? 'border-[#116cf2] ring-2 ring-[#116cf2]/20'
                        : 'border-[#dbe7f3] hover:border-[#116cf2]/50'
                    }`}
                  >
                    <img
                      src={option.image}
                      alt={option.name}
                      className="h-40 w-full object-cover bg-slate-100"
                    />
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[11px] font-bold uppercase text-[#116cf2]">
                        {option.brand}
                      </span>
                      <h3 className="mt-0.5 text-base font-extrabold text-[#041a43]">
                        {option.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {option.details}
                      </p>
                      <p className="mt-3 text-xl font-extrabold text-[#041a43]">
                        {formatPrice(option.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSelect(activeStep.id, option)}
                        className="mt-auto pt-3"
                      >
                        <span
                          className={`block w-full rounded-xl py-2.5 text-center text-xs font-extrabold transition ${
                            isSelected
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#041a43] text-white hover:bg-[#116cf2]'
                          }`}
                        >
                          {isSelected ? 'Selected ✓' : 'Add to build'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
