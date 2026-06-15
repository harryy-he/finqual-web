import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import Navbar from './components/layout/Navbar';
import ScrollToTop from './components/shared/ScrollToTop';
import CookieConsent from './components/shared/CookieConsent';
import { setCookieConsent } from './utils/storage';

// Pages
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import DocsPage from './pages/DocsPage';
import DocsEndpointPage from './pages/DocsEndpointPage';
import GoogleSheetsPage from './pages/GoogleSheetsPage';
import RegisterPage from './pages/RegisterPage';
import SuccessPage from './pages/SuccessPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import GalleryPage from './pages/GalleryPage';
import GraphingTutorialPage from './components/gallery/graphing/GraphingTutorial';
import InstitutionalPage from './components/gallery/13_f/InstitutionalTutorial';

export default function App() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('cookieConsent');
    setConsent(stored);
  }, []);

  return (
      <Router>
        <ScrollToTop />
        <Navbar />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/docs/:slug" element={<DocsEndpointPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/googlesheets" element={<GoogleSheetsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/visualizing-apple-financials" element={<GraphingTutorialPage />} />
          <Route path="/gallery/berkshire-hathaway-holdings" element={<InstitutionalPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>

        <CookieConsent
          onAccept={() => {
            setConsent('accepted');
            setCookieConsent('accepted');
          }}
          onReject={() => {
            setConsent('rejected');
            setCookieConsent('rejected');
          }}
        />

        {consent === 'accepted' ? <Analytics /> : null}
      </Router>
  );
}
