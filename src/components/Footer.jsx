import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#041a43] text-slate-200">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="inline-block rounded-2xl bg-white p-2.5 shadow-md">
            <img
              src="/countryside-bd-authenticity-logo.jpeg"
              alt="COUNTRYSIDE BD — A Symbol of Authenticity"
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
            Premium technology retail, designed around clearer choices, authentic
            products, and reliable customer-first service across Bangladesh.
          </p>
          <div className="mt-4 space-y-2 text-xs text-slate-300">
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-[#f3c71b]" />
              +880 1811-200115
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#f3c71b]" />
              support@countryside-bd.com
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#f3c71b]" />
              Dhaka, Bangladesh
            </p>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#f3c71b]">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>
              <Link to="/category/computer" className="transition hover:text-white">
                Computer & Laptops
              </Link>
            </li>
            <li>
              <Link to="/category/computer-accessories" className="transition hover:text-white">
                Computer Accessories
              </Link>
            </li>
            <li>
              <Link to="/pc-builder" className="transition hover:text-white">
                Custom PC Builder
              </Link>
            </li>
            <li>
              <Link to="/category/router" className="transition hover:text-white">
                Routers & Networking
              </Link>
            </li>
            <li>
              <Link to="/category/cc-camera" className="transition hover:text-white">
                CC Cameras & Security
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#f3c71b]">
            Customer Care
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>
              <Link to="/account" className="transition hover:text-white">
                My account
              </Link>
            </li>
            <li>
              <Link to="/orders" className="transition hover:text-white">
                My orders
              </Link>
            </li>
            <li>
              <Link to="/support" className="transition hover:text-white">
                Contact & support
              </Link>
            </li>
            <li>
              <Link to="/help" className="transition hover:text-white">
                Shipping information
              </Link>
            </li>
            <li>
              <Link to="/help" className="transition hover:text-white">
                Returns policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Important */}
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#f3c71b]">
            Important
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>
              <Link to="/privacy" className="transition hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition hover:text-white">
                Terms & conditions
              </Link>
            </li>
          </ul>
          <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-slate-300">
            For assistance, contact our support team or chat directly via WhatsApp.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#031333]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <span>© 2026 COUNTRYSIDE BD. All rights reserved.</span>
          <span className="text-slate-300">
            Clear choices • Trusted technology • Customer-first service.
          </span>
        </div>
      </div>
    </footer>
  );
}
