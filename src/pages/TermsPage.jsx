import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  const sections = [
    {
      title: 'Products, pricing and availability',
      body: 'Product images, descriptions, prices and availability are shown to help you make an informed choice. Availability can change before an order is confirmed. We may correct an obvious listing error and will contact you if it affects your order.',
    },
    {
      title: 'Orders',
      body: 'Submitting an order is a request to purchase the selected products. We may contact you to confirm delivery details, availability or an order update. Please provide accurate contact and delivery details so we can process your order.',
    },
    {
      title: 'Payment',
      body: 'Cash on Delivery is currently the available payment method. Any future payment method will be shown clearly during checkout before you place an order.',
    },
    {
      title: 'Delivery, returns and support',
      body: 'Delivery timing and eligibility can depend on your location and the item ordered. If you need help with a delivery, return, warranty or order issue, contact the Support Center promptly with your order details so the team can review the situation.',
    },
    {
      title: 'Acceptable use',
      body: 'Do not misuse the website, interfere with its operation, attempt to access another customer’s account or submit false order details. We may restrict access to protect customers and the service.',
    },
    {
      title: 'Changes and contact',
      body: 'We may update these terms when the service changes. The date at the top of this page reflects the most recent update. Contact the Support Center for any questions.',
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
          Shopping Terms
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#041a43]">
          Terms & Conditions
        </h1>
        <p className="mt-1 text-xs font-medium text-slate-400">
          Last updated: 12 November 2026
        </p>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          These terms describe the basic conditions for using the COUNTRYSIDE BD
          website and placing an order.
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
