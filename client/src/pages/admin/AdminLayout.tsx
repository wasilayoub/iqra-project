import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  UserCheck,
  Users,
  Layers,
  Calendar,
  Image,
  HeartHandshake,
  UserPlus,
  Newspaper,
  TrendingUp,
  MessageSquare,
  LogOut,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CreditCard,
  Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrg } from '../../context/OrgContext';

export const AdminLayout: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { settings } = useOrg();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: LayoutDashboard, superAdminOnly: true },
    { name: 'Organisation & About', path: '/admin/settings', icon: Settings, superAdminOnly: true },
    { name: 'Founders Profiles', path: '/admin/founder', icon: UserCheck, superAdminOnly: true },
    { name: 'Members & Team', path: '/admin/team', icon: Users, superAdminOnly: true },
    { name: 'Projects', path: '/admin/projects', icon: Layers },
    { name: 'Events & Registrations', path: '/admin/events', icon: Calendar },
    { name: 'Gallery Albums', path: '/admin/gallery', icon: Image },
    { name: 'Volunteers Applications', path: '/admin/volunteers', icon: HeartHandshake },
    { name: 'Membership Records', path: '/admin/members', icon: UserPlus },
    { name: 'News & Blog Posts', path: '/admin/news', icon: Newspaper },
    { name: 'Impact Statistics', path: '/admin/impact', icon: TrendingUp },
    { name: 'Contact Inquiries', path: '/admin/messages', icon: MessageSquare, superAdminOnly: true },
    { name: 'Donation Settings', path: '/admin/donation', icon: CreditCard, superAdminOnly: true },
    { name: 'Admin Accounts', path: '/admin/accounts', icon: Shield, superAdminOnly: true }
  ].filter(item => !(item.superAdminOnly && user?.role !== 'superadmin'));

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-slate-800">
            <Link to="/admin/dashboard" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full border-2 border-amber-500/40 bg-white p-0.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/cropped_circle_image.png"
                  alt="ZARIYA"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold text-sm block text-amber-400 font-serif tracking-wide">
                  ZARIYA CMS
                </span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mt-0.5">
                  The Unseen Hands
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${isActive(item.path)
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info & Footer Actions */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-slate-900 flex items-center justify-between">
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">
                {user?.name || 'Administrator'}
              </span>
              <span className="text-[10px] text-teal-400 block truncate">
                {user?.email || 'admin@zariya.org'}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/20 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main id="admin-main-scroll" className="flex-1 p-6 sm:p-10 overflow-y-auto max-h-screen">
        <Outlet />
      </main>
    </div>
  );
};
