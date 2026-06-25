import { Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import Footer from '../components/common/Footer';  // <-- ADD THIS

const DashboardLayout = () => {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <div className="flex min-h-screen bg-brand-silver dark:bg-brand-darkBg transition-colors flex-col">
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="sidebar-brand w-64 p-4 space-y-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-brand-gold dark:text-brand-goldLight">Admin</h2>
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full hover:bg-brand-gold/20 text-brand-warmWhite dark:text-brand-gold transition"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          <nav className="space-y-2">
            <Link
              to="/admin"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-gold/20 hover:text-brand-gold transition text-brand-warmWhite"
            >
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link
              to="/admin/products"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-gold/20 hover:text-brand-gold transition text-brand-warmWhite"
            >
              <Package size={20} /> Products
            </Link>
            <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/20 transition w-full mt-8 text-red-400 hover:text-red-300">
              <LogOut size={20} /> Logout
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />  {/* <-- ADD THIS */}
    </div>
  );
};

export default DashboardLayout;