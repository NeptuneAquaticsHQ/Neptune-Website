import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { SkipLink } from './components/SkipLink';
import { Loader2 } from 'lucide-react';

// Eager load Home for performance on first paint
import { HomePage } from './pages/HomePage';

// Lazy load other pages to reduce initial bundle size
const SwimmingPage = lazy(() => import('./pages/SwimmingPage').then(module => ({ default: module.SwimmingPage })));
const HydrotherapyPage = lazy(() => import('./pages/HydrotherapyPage').then(module => ({ default: module.HydrotherapyPage })));
const FamilyPage = lazy(() => import('./pages/FamilyPage').then(module => ({ default: module.FamilyPage })));
const TrainingPage = lazy(() => import('./pages/TrainingPage').then(module => ({ default: module.TrainingPage })));
const TrainingBookingPage = lazy(() => import('./pages/TrainingBookingPage').then(module => ({ default: module.TrainingBookingPage })));
const BookNowPage = lazy(() => import('./pages/BookNowPage').then(module => ({ default: module.BookNowPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then(module => ({ default: module.CareersPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })));
const ShopPage = lazy(() => import('./pages/ShopPage').then(module => ({ default: module.ShopPage })));
const PoliciesPage = lazy(() => import('./pages/PoliciesPage').then(module => ({ default: module.PoliciesPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(module => ({ default: module.BlogPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(module => ({ default: module.NotFoundPage })));

const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh]">
    <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
    <p className="text-gray-500 font-medium">Loading...</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
        <SkipLink />
        <ScrollToTop />
        <Header />
        <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/swimming" element={<SwimmingPage />} />
              <Route path="/hydrotherapy" element={<HydrotherapyPage />} />
              <Route path="/family" element={<FamilyPage />} />
              <Route path="/training" element={<TrainingPage />} />
              <Route path="/training-booking" element={<TrainingBookingPage />} />
              <Route path="/book-now" element={<BookNowPage />} />
              <Route path="/venue/:id" element={<BookNowPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/policies" element={<PoliciesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              {/* Catch-all route: Shows 404 page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;