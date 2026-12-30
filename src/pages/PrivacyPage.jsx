import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Information we collect',
      body: 'Depending on how you use the site, we may collect your name, email address, phone number, delivery address, account profile details, order details and messages you send to support. If you subscribe, we store your email address and subscription status.',
    },
    {
      title: 'How we use information',
      body: 'We use this information to process and deliver orders, provide customer support, manage your account, communicate order updates, protect the service and send newsletter messages only when you subscribe. We do not sell personal information.',
    },
    {
      title: 'Storage and access',
      body: 'Product, order, support and account services may use secure third-party infrastructure selected by COUNTRYSIDE BD. In this frontend demo edition, cart, wishlist, profile, and orders are saved locally in your browser. Keep your account password private and sign out on shared devices.',
    },
    {
      title: 'Newsletter choices',
      body: 'You can stop marketing emails at any time by contacting support. Transactional messages about an order may still be sent where needed to complete that order.',
    },
    {
      title: 'Your requests',
      body: 'To ask about, correct or delete personal information, contact our support team with the email address or phone number used for your account or order. We may need to verify your identity first.',
    },
    {
      title: 'Contact',
      body: 'For privacy questions, visit the Support Center or reach out to our team via WhatsApp at +880 1811-200115.',
    },
  ];

  return (
    <div className="mx-auto max-w-[820px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to COUNTRYSIDE BD
      </Link>

      <article className="mt-4 rounded-3xl border border-[#dbe7f3] bg-white p-7 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
          Customer Privacy
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#041a43]">
          Privacy Policy
        </h1>
        <p className="mt-1 text-xs font-medium text-slate-400">
          Last updated: 12 November 2026
        </p>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          This policy explains how COUNTRYSIDE BD handles information collected
          when you browse, create an account, place an order or contact support.
        </p>

        <div className="mt-7 space-y-6">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-extrabold text-[#041a43]">
                {s.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
