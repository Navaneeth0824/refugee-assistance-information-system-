import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Shield, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Layers, 
  Building2, 
  Users, 
  LogIn,
  UserPlus,
  Globe,
  Scale
} from 'lucide-react';
import { USER_ROLES } from '../../utils/constants';
import { getVerificationBadge } from '../../utils/statusHelpers';
import { CloudStatusIndicator } from './CloudStatusIndicator';
import { MapPin } from 'lucide-react';

export const Navbar = () => {
  const { currentUser, userProfile, role, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const renderNavLinks = () => {
    if (role === USER_ROLES.REFUGEE) {
      return (
        <>
          <Link
            to="/refugee/dashboard"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/refugee/dashboard') ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/refugee/map"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/refugee/map') ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Aid Map
          </Link>
          <Link
            to="/refugee/services"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/refugee/services') ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Find Services
          </Link>
          <Link
            to="/refugee/requests"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/refugee/requests') ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            My Requests
          </Link>
          <Link
            to="/refugee/profile"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/refugee/profile') ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Profile & Verification
          </Link>
        </>
      );
    }

    if (role === USER_ROLES.NGO) {
      return (
        <>
          <Link
            to="/ngo/dashboard"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/ngo/dashboard') ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Overview
          </Link>
          <Link
            to="/ngo/requests"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/ngo/requests') ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Aid Requests
          </Link>
          <Link
            to="/ngo/services"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/ngo/services') ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Manage Services
          </Link>
          <Link
            to="/ngo/profile"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/ngo/profile') ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Organization Profile
          </Link>
        </>
      );
    }

    if (role === USER_ROLES.ADMIN) {
      return (
        <>
          <Link
            to="/admin/dashboard"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/admin/dashboard') ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            SDG 10 Analytics
          </Link>
          <Link
            to="/admin/verify-refugees"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/admin/verify-refugees') ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Verify Refugees
          </Link>
          <Link
            to="/admin/ngos"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/admin/ngos') ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            NGO Directory
          </Link>
          <Link
            to="/admin/all-requests"
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${
              isActive('/admin/all-requests') ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            All Requests Audit
          </Link>
        </>
      );
    }

    // Guest Nav Links
    return (
      <>
        <Link
          to="/"
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
            isActive('/') ? 'text-sky-400 font-extrabold' : 'text-slate-300 hover:text-white'
          }`}
        >
          Home
        </Link>
        <a
          href="#how-it-works"
          className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition"
        >
          How It Works
        </a>
        <a
          href="#categories"
          className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition"
        >
          Services
        </a>
        <a
          href="#for-ngos"
          className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition"
        >
          For NGOs
        </a>
      </>
    );
  };

  const getRoleBadge = () => {
    if (role === USER_ROLES.REFUGEE) {
      const vBadge = getVerificationBadge(userProfile?.verificationStatus);
      return (
        <div className="flex items-center gap-1.5">
          <span className="bg-sky-500/20 text-sky-300 text-[11px] px-2.5 py-0.5 rounded-full font-bold border border-sky-500/30">
            Refugee
          </span>
          <span className={`text-[11px] px-2 py-0.5 rounded-full border ${vBadge.bgColor}`}>
            {vBadge.icon}
            {vBadge.label}
          </span>
        </div>
      );
    }
    if (role === USER_ROLES.NGO) {
      return (
        <span className="bg-amber-500/20 text-amber-300 text-[11px] px-2.5 py-0.5 rounded-full font-bold border border-amber-500/30 flex items-center gap-1">
          <Building2 className="w-3 h-3 text-amber-400" />
          NGO / Provider
        </span>
      );
    }
    if (role === USER_ROLES.ADMIN) {
      return (
        <span className="bg-purple-500/20 text-purple-300 text-[11px] px-2.5 py-0.5 rounded-full font-bold border border-purple-500/30 flex items-center gap-1">
          <Shield className="w-3 h-3 text-purple-400" />
          System Admin
        </span>
      );
    }
    return null;
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center group">
              <div className="bg-white rounded-xl px-2.5 py-1 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all transform flex items-center">
                <img 
                  src="/logo.png" 
                  alt="RAIS - Refugee Assistance Information System (SDG 10)" 
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {renderNavLinks()}
          </nav>

          {/* Right Actions & User Profile */}
          <div className="flex items-center gap-3">
            <CloudStatusIndicator />
            {getRoleBadge()}

            {currentUser ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-extrabold text-white leading-tight">
                    {userProfile?.fullName || userProfile?.orgName || currentUser?.displayName || currentUser?.email}
                  </div>
                  <div className="text-[10px] text-slate-400 capitalize">{role}</div>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition border border-transparent hover:border-rose-500/20"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-xs font-extrabold text-slate-200 hover:text-white hover:bg-slate-800/80 transition border border-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  to="/register/refugee"
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition hover:shadow-blue-500/25"
                >
                  Register as Refugee
                </Link>
                <Link
                  to="/register/ngo"
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30 transition"
                >
                  NGO Partner
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-2xl">
          <div className="flex flex-col space-y-1">
            {renderNavLinks()}
          </div>

          {!currentUser && (
            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl border border-slate-800 text-center text-xs font-bold text-slate-200 hover:bg-slate-900"
              >
                Sign In
              </Link>
              <Link
                to="/register/refugee"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl bg-blue-600 text-center text-xs font-bold text-white shadow-sm"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
