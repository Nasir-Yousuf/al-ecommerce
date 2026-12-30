import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function SupportPage() {
  const { tickets, createTicket, replyToTicket } = useStore();
  const [selectedId, setSelectedId] = useState(tickets[0]?.id || null);
  const [form, setForm] = useState({
    subject: '',
    category: 'Orders & Delivery',
    message: '',
  });
  const [replyText, setReplyText] = useState('');

  const activeTicket =
    tickets.find((t) => t.id === selectedId) || tickets[0] || null;

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.message.trim()) return;
    const t = createTicket(form);
    setSelectedId(t.id);
    setForm({ subject: '', category: 'Orders & Delivery', message: '' });
  };

  const handleReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    replyToTicket(activeTicket.id, replyText.trim());
    setReplyText('');
  };

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      <div className="mt-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
          COUNTRYSIDE BD CARE
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#041a43]">
          How can we help?
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Send us a message and our support team will reply in this chat.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Create ticket form */}
        <div className="rounded-3xl border border-[#dbe7f3] bg-white p-6 shadow-[0_8px_28px_rgba(13,55,99,0.06)]">
          <h2 className="text-lg font-extrabold text-[#041a43]">
            Start a support ticket
          </h2>
          <form onSubmit={handleCreate} className="mt-4 space-y-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#102a43]">
                Subject
              </label>
              <input
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Question about warranty"
                className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#102a43]">
                Topic
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-[#cbd9e8] bg-white px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
              >
                <option>Orders & Delivery</option>
                <option>Payment & Refunds</option>
                <option>Warranty</option>
                <option>Returns & Exchanges</option>
                <option>PC Build Advice</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#102a43]">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe how we can assist you..."
                className="w-full rounded-xl border border-[#cbd9e8] px-3.5 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#116cf2] py-3 text-sm font-extrabold text-white transition hover:bg-[#0a58cc]"
            >
              Submit message
            </button>
          </form>
        </div>

        {/* Ticket list + conversation */}
        <div className="space-y-5">
          <div className="rounded-3xl border border-[#dbe7f3] bg-white p-6 shadow-[0_8px_28px_rgba(13,55,99,0.06)]">
            <h2 className="text-lg font-extrabold text-[#041a43]">
              Your conversations ({tickets.length})
            </h2>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {tickets.map((t) => {
                const active = activeTicket?.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#116cf2] bg-[#f5f9ff]'
                        : 'border-[#dbe7f3] hover:border-[#116cf2]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-[#041a43]">
                        {t.subject}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          t.status === 'Resolved' || t.status === 'Closed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-[#eaf2ff] text-[#116cf2]'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {t.id} · {t.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTicket && (
            <div className="rounded-3xl border border-[#dbe7f3] bg-white p-6 shadow-[0_8px_28px_rgba(13,55,99,0.06)]">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-[#041a43]">
                  {activeTicket.subject}
                </h3>
                <p className="text-xs text-slate-500">
                  {activeTicket.id} · Started {activeTicket.createdAt}
                </p>
              </div>

              <div className="mt-4 max-h-[320px] space-y-3 overflow-y-auto pr-1">
                {activeTicket.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-2xl p-3.5 text-sm ${
                      m.sender === 'admin'
                        ? 'bg-[#eaf3ff] text-[#082b60]'
                        : 'bg-[#f5f8fc] text-[#1f2937]'
                    }`}
                  >
                    <p className="font-bold text-[11px] uppercase tracking-wider text-slate-500">
                      {m.sender === 'admin' ? 'COUNTRYSIDE BD Care' : 'You'}
                    </p>
                    <p className="mt-1 leading-relaxed">{m.text}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{m.time}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleReply} className="mt-4 flex gap-2">
                <input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  className="flex-1 rounded-xl border border-[#cbd9e8] px-4 py-2.5 text-sm focus:border-[#116cf2] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#041a43] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#116cf2]"
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
