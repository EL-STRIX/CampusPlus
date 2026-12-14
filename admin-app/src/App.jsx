import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';
import { getAdminPageTitle } from './utils/pageTitles';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AllReportsPage from './pages/AllReportsPage';
import ReportDetailPage from './pages/ReportDetailPage';
import NeedsReviewPage from './pages/NeedsReviewPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

function RouteTitleSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = pathname === '/login' ? 'Sign in' : getAdminPageTitle(pathname);
    document.title = `${pageTitle} · CampusPlus Admin`;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <RouteTitleSync />
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Admin Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="reports" element={<AllReportsPage />} />
            <Route path="reports/:id" element={<ReportDetailPage />} />
            <Route path="needs-review" element={<NeedsReviewPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
