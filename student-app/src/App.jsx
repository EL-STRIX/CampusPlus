import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportIssuePage from './pages/ReportIssuePage';
import ConfirmationPage from './pages/ConfirmationPage';
import TrackReportPage from './pages/TrackReportPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

function RouteTitleSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    let pageTitle = 'Page not found · CampusPlus';
    if (pathname === '/') pageTitle = 'CampusPlus · Lab Fault Reporting';
    else if (pathname === '/report') pageTitle = 'Report fault · CampusPlus';
    else if (pathname === '/confirmation') pageTitle = 'Ticket submitted · CampusPlus';
    else if (pathname.startsWith('/track')) pageTitle = 'Track status · CampusPlus';
    else if (pathname === '/privacy') pageTitle = 'Privacy policy · CampusPlus';
    else if (pathname === '/terms') pageTitle = 'Terms · CampusPlus';

    document.title = pageTitle;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteTitleSync />
      <div className="min-h-screen flex flex-col bg-background text-on-background">
        <Header />
        <main className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/report" element={<ReportIssuePage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/track" element={<TrackReportPage />} />
            <Route path="/track/:id" element={<TrackReportPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
