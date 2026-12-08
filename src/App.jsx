import { ReactLenis, useLenis } from '@studio-freight/react-lenis';
import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import GenericPage from './components/GenericPage';
import TravelPage from './components/TravelPage';
import ServicePage from './components/ServicePage';
import HomePage from './components/HomePage';
import ExperiencesPage from './components/ExperiencesPage';
import TopAttractionsPage from './components/TopAttractionsPage';
import LocationPage from './components/LocationPage';
import BookOnlinePage from './components/BookOnlinePage';
import ThankYouPage from './components/ThankYouPage';
import MorePage from './components/MorePage';
import MiniAppShell from './components/home/MiniAppShell';
import GalleryPage from './components/GalleryPage';
import ContactPage from './components/ContactPage';
import JournalPage from './components/JournalPage';
import FAQPage from './components/FAQPage';
import RulesPage from './components/RulesPage';
import CancellationPolicyPage from './components/CancellationPolicyPage';
import PaymentRefundPolicyPage from './components/PaymentRefundPolicyPage';
import ProtectedRoute from './components/ProtectedRoute';

import Birdpark from './Pages/BirdPark/Birdpark';
import AquaPark from './Pages/AquaPark/AquaPark';
import Home from './Pages/Home/Home';
import Wedding from './Pages/Wedding/Wedding';
import SchoolPicnic from './Pages/SchoolPicnic/SchoolPicnic';
import FamilyPicnic from './Pages/FamilyPicnic/FamilyPicnic';

// Lazy-loaded heavy components to split JS chunks
const AmusementParkPage = lazy(() => import('./components/AmusementParkPage'));
const AdminLogin = lazy(() => import('./components/AdminLogin'));
const AdminEditor = lazy(() => import('./components/AdminEditor'));

const MINI_APP_PATHS = [
  '/',
  '/experiences',
  '/gallery',
  '/more',
  '/top-attractions',
  '/location',
  '/book',
  '/thank-you',
];

function ScrollToTop() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (MINI_APP_PATHS.includes(pathname)) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}

function AppShell({ children }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isLightMiniApp = MINI_APP_PATHS.includes(location.pathname);

  if (isLightMiniApp) {
    return (
      <div className="bg-[#EAF6FF] min-h-screen text-[#063B70] selection:bg-[#087FC5] selection:text-white font-sans">
        <MiniAppShell>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/more" element={<MorePage />} />
            <Route path="/top-attractions" element={<TopAttractionsPage />} />
            <Route path="/location" element={<LocationPage />} />
            <Route path="/book" element={<BookOnlinePage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
          </Routes>
        </MiniAppShell>
      </div>
    );
  }

  return (
    <div className="bg-[#0c0c0c] min-h-screen text-white selection:bg-white selection:text-black font-sans">
      {!isAdmin && <Header />}
      <ScrollToTop />
      {children}
      {!isAdmin && <FloatingActions />}
      {!isAdmin && <Footer />}
    </div>
  );
}

function App() {
  const lenisOptions = {
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  };

  return (
    <ReactLenis root options={lenisOptions}>
      <Router>
        <AppShell>
          <Suspense
            fallback={
              <div className="flex h-screen items-center justify-center bg-[#EAF6FF] text-[#063B70] font-semibold">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/experiences" element={<ExperiencesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/more" element={<MorePage />} />
              <Route path="/top-attractions" element={<TopAttractionsPage />} />
              <Route path="/location" element={<LocationPage />} />
              <Route path="/book" element={<BookOnlinePage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />

              {/* Offers replaced by General Enquiry per design spec */}
              <Route path="/offers" element={<Navigate to="/book?type=General+Enquiry" replace />} />
              <Route path="/tickets" element={<Navigate to="/book" replace />} />

              <Route path="/bird-park" element={<Birdpark />} />
              <Route path="/aqua-park" element={<AquaPark />} />
              <Route path="/home" element={<Home />} />
              <Route path="/resort" element={<Navigate to="/" replace />} />
              <Route path="/weddings-events" element={<Wedding />} />
              <Route path="/amusement-park" element={<AmusementParkPage />} />
              <Route path="/school-picnic" element={<SchoolPicnic />} />
              <Route path="/family-picnic" element={<FamilyPicnic />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/blog" element={<JournalPage />} />
              <Route
                path="/about"
                element={
                  <GenericPage
                    title="About Us"
                    subtitle="Our Story"
                    image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670&auto=format&fit=crop"
                  />
                }
              />
              <Route
                path="/dates"
                element={
                  <GenericPage
                    title="Availability"
                    subtitle="Plan Your Stay"
                    image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2673&auto=format&fit=crop"
                  />
                }
              />
              <Route path="/travel" element={<TravelPage />} />
              <Route
                path="/private-jets"
                element={
                  <ServicePage
                    title="Private Aviation"
                    subtitle="Fly on Your Terms"
                    heroImage="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2574&auto=format&fit=crop"
                    description="Bypass long lines and commercial terminals. Experience the ultimate freedom of private aviation with our fleet of long-range jets, tailored catering, and seamless ground transport."
                    features={[
                      { title: 'Global Reach', desc: 'Access to 5,000+ airports' },
                      { title: 'On-Demand', desc: 'Ready in as little as 4 hours' },
                      { title: 'Pet Friendly', desc: 'Bring your companions' },
                      { title: 'Privacy', desc: 'Discrete terminals & lounges' },
                    ]}
                  />
                }
              />
              <Route
                path="/villas"
                element={
                  <ServicePage
                    title="Luxury Villas"
                    subtitle="Your Private Sanctuary"
                    heroImage="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop"
                    description="From clifftop estates in Amalfi to beachfront mansions in Turks & Caicos. Our portfolio of private villas offers the space, privacy, and amenities of a five-star resort, exclusively for you."
                    features={[
                      { title: 'Private Staff', desc: 'Chefs, butlers, & housekeeping' },
                      { title: 'Exclusive Access', desc: 'Beaches & golf courses' },
                      { title: 'Concierge', desc: '24/7 Itinerary planning' },
                      { title: 'Design', desc: 'Award-winning architecture' },
                    ]}
                  />
                }
              />
              <Route
                path="/experiences-curated"
                element={
                  <ServicePage
                    title="Curated Experiences"
                    subtitle="Memories for a Lifetime"
                    heroImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2621&auto=format&fit=crop"
                    description="Go beyond the guidebook. Whether it's a private after-hours tour of the Vatican, shark diving in South Africa, or truffle hunting in Piedmont, we unlock the world's most exclusive moments."
                    features={[
                      { title: 'Access', desc: 'Behind closed doors' },
                      { title: 'Guides', desc: 'Local experts & historians' },
                      { title: 'Adventure', desc: 'Custom expeditions' },
                      { title: 'Culture', desc: 'Immersive workshops' },
                    ]}
                  />
                }
              />
              <Route
                path="/concierge"
                element={
                  <ServicePage
                    title="Global Concierge"
                    subtitle="Your Wish, Granted"
                    heroImage="https://images.unsplash.com/photo-1565551984260-60a674488a0b?q=80&w=2574&auto=format&fit=crop"
                    description="Our dedicated lifestyle managers are at your service 24/7. From last-minute restaurant reservations to sourcing rare gifts, we handle the details so you can enjoy the journey."
                    features={[
                      { title: '24/7 Support', desc: 'Always available' },
                      { title: 'Dining', desc: 'Priority reservations' },
                      { title: 'Events', desc: 'VIP tickets & access' },
                      { title: 'Logistics', desc: 'Seamless transfers' },
                    ]}
                  />
                }
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />
              <Route path="/payment-refund-policy" element={<PaymentRefundPolicyPage />} />
              <Route
                path="/support"
                element={
                  <GenericPage
                    title="Support"
                    subtitle="We're Here to Help"
                    image="https://images.unsplash.com/photo-1557992260-ec58e38d363c?q=80&w=2574&auto=format&fit=crop"
                  />
                }
              />
              <Route path="/admin" element={<AdminLogin />} />
              <Route
                path="/admin/editor"
                element={
                  <ProtectedRoute>
                    <AdminEditor />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </AppShell>
      </Router>
    </ReactLenis>
  );
}

export default App;
