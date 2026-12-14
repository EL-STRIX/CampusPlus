import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import AdminHeader from './AdminHeader';
import { getAdminPageTitle } from '../utils/pageTitles';

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-background text-on-background antialiased">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <AdminHeader
          title={getAdminPageTitle(location.pathname)}
          onMenuToggle={() => setMobileOpen(!mobileOpen)}
        />
        <main className="flex-1 p-5 sm:p-6 md:p-8 max-w-container-max w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
