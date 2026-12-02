import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Shield, 
  Heart, 
  Utensils, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  Briefcase,
  AlertTriangle,
  ShieldAlert, 
  Users, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  Cloud, 
  Smartphone, 
  Scale, 
  Sparkles,
  Search,
  Globe2,
  FileCheck,
  PackageCheck,
  Activity,
  Lock,
  Compass
} from 'lucide-react';
import { SERVICE_CATEGORIES, USER_ROLES } from '../utils/constants';
import { Button } from '../components/common/Button';
import { SDG10Banner } from '../components/common/SDG10Banner';

export const LandingPage = () => {
  const { switchDemoUser } = useAuth();
  const { stats, services } = useData();
  const navigate = useNavigate();

  const categoriesList = [
    {
      id: 'food',
      name: 'Food & Nutrition',
      description: 'Emergency monthly food baskets, rice/flour/oil rations, and infant milk formula distribution.',
      icon: Utensils,
      color: 'bg-amber-500/10 text-amber-600 border-amber-500/20'
    },
    {
      id: 'shelter',
      name: 'Shelter & Housing',
      description: 'Thermal tarpaulins, winterization kits, plastic flooring, and temporary transit bedding.',
      icon: Home,
      color: 'bg-blue-500/10 text-blue-600 border-blue-500/20'
    },
    {
      id: 'healthcare',
      name: 'Healthcare & Medical',
      description: 'Primary health consultations, mobile health clinics, maternal care, and pharmacy dispensary.',
      icon: HeartPulse,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
    },
    {
      id: 'education',
      name: 'Education & Skills',
      description: 'Accelerated bridge schooling for displaced children, language literacy, and digital skill labs.',
      icon: GraduationCap,
      color: 'bg-purple-500/10 text-purple-600 border-purple-500/20'
    },
    {
      id: 'employment',
      name: 'Employment & Livelihoods',
      description: 'Vocational training, freelancing skill labs, toolkits, and cash-for-work community projects.',
      icon: Briefcase,
      color: 'bg-sky-500/10 text-sky-600 border-sky-500/20'
    },
    {
      id: 'emergency',
      name: 'Emergency Relief Support',
      description: 'Rapid disaster triage, crisis displacement assistance, and emergency family intake.',
      icon: AlertTriangle,
      color: 'bg-rose-500/10 text-rose-600 border-rose-500/20'
    }
  ];

  return (
    <div className="space-y-20 py-4 sm:py-6">
      
      {/* 1. Hero Section (Full-Width Responsive Photo Background + Balanced Humanitarian Gradient) */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 text-white min-h-[520px] lg:min-h-[580px] flex items-center shadow-2xl border border-slate-800">
        
        {/* Distinct Humanitarian Relief Background Photo (Different from Login page) */}
        <div 
          className="absolute inset-0 bg-cover bg-center object-cover opacity-45 transform scale-105 transition-transform duration-700"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?auto=format&fit=crop&w=2000&q=80')`
          }}
          aria-hidden="true"
        />
        
        {/* Clean, Subtle Navy & Sky Gradient Overlay (High Contrast & AAA Readability) */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

        {/* Soft Accent Radial Light */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12 lg:py-16 w-full">
          <div className="max-w-3xl space-y-6">
            
            {/* Platform Status Indicator Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-400/30 backdrop-blur-md text-xs font-semibold text-sky-300 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Digital Humanitarian Infrastructure • Cloud & Mobile Offline Sync</span>
            </div>

            {/* Main App Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
              Connecting Displaced Families with Essential Aid & <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-300">Dignity</span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              RAIS is a cloud-powered, mobile-first digital platform bridging the gap between refugees, NGOs, and UNHCR. Access verified food rations, emergency shelter, healthcare, and schooling with real-time tracking.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/register/refugee">
                <Button variant="primary" size="lg" icon={ArrowRight} className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40">
                  Get Assistance as Refugee
                </Button>
              </Link>
              <Link to="/register/ngo">
                <Button variant="outline" size="lg" className="bg-white/10 text-white hover:bg-white/20 border-white/30 backdrop-blur-md">
                  Register as NGO Provider
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 mt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-rose-400 shrink-0" />
                <span>UN SDG 10 Aligned</span>
              </div>
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Cloud Firestore Sync</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mobile PWA Offline Ready</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Impact Stats Metrics Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Registered Refugees</span>
            <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{stats.totalRefugees}</span>
            <span className="text-xs text-slate-500 block mt-1 font-medium">{stats.verifiedRefugees} verified identities</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Partner NGOs</span>
            <span className="text-3xl sm:text-4xl font-black text-amber-600 tracking-tight">{stats.totalNgos}</span>
            <span className="text-xs text-slate-500 block mt-1 font-medium">{stats.activeServices} active aid services</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Assistance Requests</span>
            <span className="text-3xl sm:text-4xl font-black text-purple-600 tracking-tight">{stats.totalRequests}</span>
            <span className="text-xs text-slate-500 block mt-1 font-medium">{stats.completedRequests} fulfilled requests</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">SDG 10 Beneficiaries</span>
            <span className="text-3xl sm:text-4xl font-black text-emerald-600 tracking-tight">{stats.sdgImpact.totalFamilyBeneficiaries}+</span>
            <span className="text-xs text-slate-500 block mt-1 font-medium">Displaced persons supported</span>
          </div>
        </div>
      </section>

      {/* 3. How RAIS Works (Section 7) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Simple 4-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            How The Assistance System Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
            Designed for ease of use in refugee camp environments and urban transit centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-md">
              01
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Register Profile</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Refugees register family details, current camp location, phone number, and emergency contacts.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-md">
              02
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Verify Identity</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Upload UNHCR certificate or passport. Admins verify identity to guarantee fair aid access.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-md">
              03
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Request Assistance</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Browse food, shelter, healthcare, and education catalog, and submit aid tickets with priority levels.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-md">
              04
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Receive Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                NGOs accept and dispatch assistance. Refugees track progress live on mobile with pickup vouchers.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Assistance Categories Showcase (Section 7) */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Humanitarian Sectors
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            Available Assistance Programs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
            Addressing critical survival needs and long-term socio-economic integration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${cat.color} group-hover:scale-105 transition transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{cat.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{cat.description}</p>
                </div>

                <Link
                  to="/refugee/services"
                  className="text-xs font-extrabold text-blue-600 hover:text-blue-800 flex items-center gap-1.5 pt-4 mt-2 border-t border-slate-100"
                >
                  <span>Explore Available Services</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. For NGOs Section (Section 7) */}
      <section id="for-ngos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold border border-amber-500/30">
              <Building2 className="w-3.5 h-3.5" />
              <span>For NGOs & Humanitarian Organizations</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Streamline Aid Distribution & Beneficiary Management
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-xl">
              Register your organization on RAIS to publish available programs, manage incoming aid requests, coordinate field distribution teams, and access transparent impact reporting.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200 font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Publish Food, Shelter & Health Services</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real-Time Request Triage & Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified Beneficiary ID Check</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Duplicate Aid Fraud</span>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/register/ngo">
                <Button variant="warning" size="lg" icon={ArrowRight}>
                  Register NGO Organization
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-800/60 rounded-2xl p-6 border border-slate-700 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">NGO Dashboard Features</h4>
            <ul className="space-y-3 text-xs text-slate-300 font-normal">
              <li className="p-3 rounded-xl bg-slate-900/80 border border-slate-700 flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Service Management</strong>
                  <span>Add, edit, or temporarily pause aid offerings according to stock capacity.</span>
                </div>
              </li>
              <li className="p-3 rounded-xl bg-slate-900/80 border border-slate-700 flex items-start gap-3">
                <PackageCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">Aid Fulfillment Notes</strong>
                  <span>Attach distribution voucher numbers and camp pickup gate details.</span>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* 6. Transparency & Technology Features (Section 7) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Built for Integrity
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            Technology & Transparency Highlights
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
            Ensuring reliable performance in low-connectivity camp environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-200 flex items-center justify-center">
              <Cloud className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Cloud Data Management</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Built on Google Cloud Firestore NoSQL architecture for instant real-time synchronization between refugees, NGOs, and camp admins.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Mobile PWA Ready</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Progressive Web Application (PWA) with Service Worker offline caching for fast loading on low-cost smartphones.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">Secure Identity Triage</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Verified identity document intake eliminates fake claims, prevents aid hoarding, and protects vulnerable families.
            </p>
          </div>
        </div>
      </section>

      {/* 7. UN SDG 10 Commitment Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SDG10Banner />
      </section>

      {/* 8. Three Dedicated Portals Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-full border border-sky-800">
              Role-Based Access Control
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-3">
              Access System Portals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 font-normal">
              Sign up or log in to access role-tailored capabilities for refugees, NGOs, and administrative oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Role 1: Refugee */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-blue-500 transition">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-600 text-white rounded-xl shadow-md">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold bg-blue-950 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-800">
                    Refugee Portal
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white mb-2">Refugee Services</h3>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6 font-normal">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Create digital profile & submit ID verification
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Browse Food, Shelter, Health, & Education
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Submit & track assistance requests
                  </li>
                </ul>
              </div>
              <Link to="/register/refugee">
                <Button variant="primary" size="sm" fullWidth icon={ArrowRight}>
                  Register as Refugee
                </Button>
              </Link>
            </div>

            {/* Role 2: NGO */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-amber-500 transition">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-amber-600 text-white rounded-xl shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-800">
                    NGO Portal
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white mb-2">Humanitarian Providers</h3>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6 font-normal">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    Create organization profile
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    Add & manage available services
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    Accept, dispatch & fulfill aid requests
                  </li>
                </ul>
              </div>
              <Link to="/register/ngo">
                <Button variant="warning" size="sm" fullWidth icon={ArrowRight}>
                  Register as NGO Partner
                </Button>
              </Link>
            </div>

            {/* Role 3: Admin */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-purple-500 transition">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-purple-600 text-white rounded-xl shadow-md">
                    <Shield className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold bg-purple-950 text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-800">
                    Admin Center
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white mb-2">System Administration</h3>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-6 font-normal">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    SDG 10 impact analytics & metrics
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    Verify refugee identity documents
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    Manage NGOs & global request audit
                  </li>
                </ul>
              </div>
              <Link to="/login">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  className="bg-purple-600 hover:bg-purple-700 text-white border-transparent"
                  icon={ArrowRight}
                >
                  Admin Sign In
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
