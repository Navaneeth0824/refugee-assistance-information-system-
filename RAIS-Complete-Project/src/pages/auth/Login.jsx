import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, 
  Building2, 
  Shield, 
  Lock, 
  Mail, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle,
  Scale,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { USER_ROLES } from '../../utils/constants';

export const Login = () => {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null); // 'refugee' | 'ngo' | 'admin' | null
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email address and password.');
      return;
    }

    setError('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      const userRole = result.user?.role || selectedRole || USER_ROLES.REFUGEE;
      if (userRole === USER_ROLES.ADMIN) navigate('/admin/dashboard');
      else if (userRole === USER_ROLES.NGO) navigate('/ngo/dashboard');
      else navigate('/refugee/dashboard');
    } else {
      setError(result.error || 'Failed to sign in. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        
        {/* Left Side: Campus / Humanitarian Visual Banner */}
        <div className="lg:col-span-6 relative bg-sky-50 text-slate-900 p-8 sm:p-10 flex flex-col justify-between overflow-hidden min-h-[480px]">
          {/* Background Image: Bright, clear, natural humanitarian photo with children clearly visible */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80')`
            }}
          />
          {/* Light, soft translucent gradient overlay so the children are clearly visible while text remains crisp */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-sky-50/70 to-white/40 backdrop-blur-[0.5px]" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Info */}
          <div className="relative z-10 space-y-3">
            <div className="bg-white/95 rounded-2xl p-2.5 shadow-sm inline-flex items-center">
              <img 
                src="/logo.png" 
                alt="RAIS - Refugee Assistance Information System (SDG 10)" 
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
          </div>

          {/* Middle Quote / Mission */}
          <div className="relative z-10 my-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-3">
              Equitable Humanitarian Aid Access
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md font-medium">
              A cloud-powered, mobile-first information platform providing verified identity tracking, emergency rations, shelter kits, and medical care.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-slate-800 font-semibold">
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cloud Firestore Sync</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Mobile PWA Ready</span>
              </div>
            </div>
          </div>

          {/* Bottom Footer Credits */}
          <div className="relative z-10 pt-4 border-t border-slate-300/80 text-[11px] text-slate-600 font-medium flex items-center justify-between">
            <span>Presidency University Project</span>
            <span>Academic Milestone Build</span>
          </div>
        </div>

        {/* Right Side: University Portal Style Role Selection / Login Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center bg-white">
          
          {!selectedRole ? (
            /* STATE 1: Role Selector Menu (Exact University Portal Look) */
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Select Portal Login
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Please choose your role category to proceed to your dedicated portal.
                </p>
              </div>

              {/* 3 Stacked Large Role Buttons (Styled like Presidency University Portal) */}
              <div className="space-y-3.5 pt-2">
                {/* 1. Refugee Login */}
                <button
                  type="button"
                  onClick={() => handleRoleSelect(USER_ROLES.REFUGEE)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-brand-500 bg-white hover:bg-brand-50/40 transition duration-200 shadow-xs hover:shadow-md group flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 group-hover:bg-brand-600 text-brand-600 group-hover:text-white flex items-center justify-center transition duration-200">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-slate-900 group-hover:text-brand-700 transition">
                        Refugee <span className="font-normal text-slate-500 text-sm">Login</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Request food, shelter, healthcare & schooling
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-1 transition duration-200" />
                </button>

                {/* 2. NGO / Service Provider Login */}
                <button
                  type="button"
                  onClick={() => handleRoleSelect(USER_ROLES.NGO)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-amber-500 bg-white hover:bg-amber-50/40 transition duration-200 shadow-xs hover:shadow-md group flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 group-hover:bg-amber-600 text-amber-600 group-hover:text-white flex items-center justify-center transition duration-200">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-slate-900 group-hover:text-amber-700 transition">
                        NGO / Provider <span className="font-normal text-slate-500 text-sm">Login</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Manage aid services & fulfill requests
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition duration-200" />
                </button>

                {/* 3. Administrator Login */}
                <button
                  type="button"
                  onClick={() => handleRoleSelect(USER_ROLES.ADMIN)}
                  className="w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-purple-500 bg-white hover:bg-purple-50/40 transition duration-200 shadow-xs hover:shadow-md group flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-purple-50 group-hover:bg-purple-600 text-purple-600 group-hover:text-white flex items-center justify-center transition duration-200">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-slate-900 group-hover:text-purple-700 transition">
                        Administrator <span className="font-normal text-slate-500 text-sm">Login</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Verify refugee IDs & view SDG 10 analytics
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-purple-600 group-hover:translate-x-1 transition duration-200" />
                </button>
              </div>

              {/* Registration Prompt */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>New user?</span>
                <div className="space-x-3">
                  <Link to="/register/refugee" className="font-bold text-brand-600 hover:underline">
                    Register Refugee
                  </Link>
                  <span>•</span>
                  <Link to="/register/ngo" className="font-bold text-amber-600 hover:underline">
                    Register NGO
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* STATE 2: Credential Input Form for Selected Role */
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 transition"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Role Selection
                </button>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {selectedRole} portal
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight capitalize">
                  {selectedRole === USER_ROLES.REFUGEE && 'Refugee Portal Sign In'}
                  {selectedRole === USER_ROLES.NGO && 'NGO Service Desk Sign In'}
                  {selectedRole === USER_ROLES.ADMIN && 'System Administrator Sign In'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Enter your account credentials to access your dashboard.
                </p>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={loading}
                  icon={ArrowRight}
                  className="mt-2"
                >
                  Sign In to Dashboard
                </Button>
              </form>

              {/* Helpful Demo Tip */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Demo Password: <strong className="text-slate-700">password123</strong></span>
                <button
                  type="button"
                  onClick={() => setPassword('password123')}
                  className="text-brand-600 hover:underline font-bold"
                >
                  Autofill Password
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
