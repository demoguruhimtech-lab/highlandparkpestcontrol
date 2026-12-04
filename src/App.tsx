import { useEffect } from 'react';
import { Routes, Route, useParams, Navigate } from 'react-router-dom';
import { Header, Footer } from '@/components/Chrome';
import { StickyMobileCall } from '@/components/Layout';
import { getService, getLocation, LOCATIONS, servicePath, locationPath } from '@/data/business';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import ServiceAreas from '@/pages/ServiceAreas';
import Contact from '@/pages/Contact';
import ServicePage from '@/pages/ServicePage';
import LocationPage from '@/pages/LocationPage';
import ServiceLocationPage from '@/pages/ServiceLocationPage';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import NotFound from '@/pages/NotFound';

function ScrollToTop() {
  const { pathname } = window.location;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SlugPage() {
  const { slug } = useParams<{ slug: string }>();
  const raw = slug || '';

  const service = getService(raw);
  if (service) {
    if (raw === service.slug) return <Navigate to={servicePath(service.slug)} replace />;
    return <ServicePage />;
  }

  const location = getLocation(raw);
  if (location) {
    if (raw === location.slug) return <Navigate to={locationPath(location.slug)} replace />;
    return <LocationPage />;
  }

  const match = LOCATIONS.find((loc) => raw.endsWith(`-${loc.slug}`));
  if (match) {
    const prefix = raw.slice(0, raw.length - match.slug.length - 1);
    if (getService(prefix)) return <ServiceLocationPage />;
  }

  return <Navigate to="/404" replace />;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/:slug" element={<SlugPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <StickyMobileCall />
    </div>
  );
}
