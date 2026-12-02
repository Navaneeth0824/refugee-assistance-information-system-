import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { USER_ROLES } from '../../utils/constants';
import { 
  Home, 
  Search, 
  Clock, 
  UserCheck, 
  Layers, 
  Inbox, 
  BarChart3, 
  ShieldCheck, 
  Building2, 
  FileText 
} from 'lucide-react';

export const MobileBottomNav = () => {
  const { role } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (role === USER_ROLES.REFUGEE) {
    const tabs = [
      { to: '/refugee/dashboard', label: 'Home', icon: Home },
      { to: '/refugee/services', label: 'Services', icon: Search },
      { to: '/refugee/requests', label: 'Requests', icon: Clock },
      { to: '/refugee/profile', label: 'Profile', icon: UserCheck },
    ];

    return (
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-lg">
        <div className="flex items-center justify-around">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
                isActive(to)
                  ? 'text-brand-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (role === USER_ROLES.NGO) {
    const tabs = [
      { to: '/ngo/dashboard', label: 'Overview', icon: Home },
      { to: '/ngo/requests', label: 'Aid Inbox', icon: Inbox },
      { to: '/ngo/services', label: 'Services', icon: Layers },
      { to: '/ngo/profile', label: 'Org Profile', icon: Building2 },
    ];

    return (
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-lg">
        <div className="flex items-center justify-around">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
                isActive(to)
                  ? 'text-amber-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (role === USER_ROLES.ADMIN) {
    const tabs = [
      { to: '/admin/dashboard', label: 'Analytics', icon: BarChart3 },
      { to: '/admin/verify-refugees', label: 'Verify', icon: ShieldCheck },
      { to: '/admin/ngos', label: 'NGOs', icon: Building2 },
      { to: '/admin/all-requests', label: 'Audit', icon: FileText },
    ];

    return (
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-lg">
        <div className="flex items-center justify-around">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
                isActive(to)
                  ? 'text-purple-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
