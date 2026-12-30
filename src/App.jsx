import { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import {
  CartDrawer,
  CheckoutModal,
  ProductModal,
  WishlistDrawer,
} from './components/Drawers';
import HomePage from './pages/HomePage';

const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const PcBuilderPage = lazy(() => import('./pages/PcBuilderPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const OrdersPage = lazy(() => import('./pages/OrdersPage'));
const SupportPage = lazy(() => import('./pages/SupportPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#dbe7f3] border-t-[#116cf2]" />
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f6fa]">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/pc-builder" element={<PcBuilderPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />

      {/* Global overlays */}
      <CartDrawer />
      <WishlistDrawer />
      <ProductModal />
      <CheckoutModal />
      <WhatsAppButton />
    </div>
  );
}
