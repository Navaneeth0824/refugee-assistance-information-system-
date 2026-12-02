import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Utensils, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  ArrowRight, 
  PlusCircle, 
  ShieldCheck, 
  FileText, 
  PhoneCall, 
  Info,
  Sparkles
} from 'lucide-react';
import { StatCard } from '../../components/cards/StatCard';
import { RequestCard } from '../../components/cards/RequestCard';
import { Button } from '../../components/common/Button';
import { SDG10Banner } from '../../components/common/SDG10Banner';
import { VERIFICATION_STATUS, REQUEST_STATUS, SERVICE_CATEGORIES } from '../../utils/constants';
import { getVerificationBadge } from '../../utils/statusHelpers';

export const RefugeeDashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const { requests, services } = useData();

  // Filter requests submitted by this refugee
  const myRequests = requests.filter(r => r.refugeeId === currentUser?.uid || r.refugeeName === userProfile?.fullName);
  const activeRequests = myRequests.filter(r => r.status !== REQUEST_STATUS.COMPLETED && r.status !== REQUEST_STATUS.REJECTED);
  const completedRequests = myRequests.filter(r => r.status === REQUEST_STATUS.COMPLETED);

  const vBadge = getVerificationBadge(userProfile?.verificationStatus);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Welcome & Verification Alert Header */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">Refugee Assistance Portal</span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-300">{userProfile?.campLocation || 'Transit Center'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {userProfile?.fullName || currentUser?.displayName || 'Friend'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
              Access emergency assistance, food rations, shelter support, healthcare, and education with full transparency.
            </p>
          </div>

          {/* Verification Status Pill & Action */}
          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-2xl flex flex-col items-start sm:items-end gap-2 shrink-0">
            <div className="text-xs text-slate-300">Identity Verification Status</div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${vBadge.bgColor}`}>
              {vBadge.icon}
              {vBadge.label}
            </span>
            {userProfile?.verificationStatus !== VERIFICATION_STATUS.VERIFIED && (
              <Link to="/refugee/profile" className="text-xs text-sky-300 hover:text-white underline font-medium">
                Submit / Review ID Documents →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Verification Notice Banner if Pending/Rejected */}
      {userProfile?.verificationStatus === VERIFICATION_STATUS.PENDING && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-950">ID Verification Under Review</h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Your submitted identification details are currently in the queue for UNHCR / Administrative verification. You can still browse and submit aid requests.
              </p>
            </div>
          </div>
          <Link to="/refugee/profile">
            <Button variant="warning" size="sm" className="whitespace-nowrap">
              View Submitted ID
            </Button>
          </Link>
        </div>
      )}

      {userProfile?.verificationStatus === VERIFICATION_STATUS.REJECTED && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 sm:p-5 text-rose-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-rose-950">Identity Verification Needs Resubmission</h4>
              <p className="text-xs text-rose-800 mt-0.5">
                Admin feedback: <span className="font-semibold">{userProfile?.verificationNotes || 'Document scan unclear.'}</span>
              </p>
            </div>
          </div>
          <Link to="/refugee/profile">
            <Button variant="danger" size="sm" className="whitespace-nowrap">
              Re-upload Document
            </Button>
          </Link>
        </div>
      )}

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Aid Requests"
          value={activeRequests.length}
          subtitle="Currently in progress"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Completed Services"
          value={completedRequests.length}
          subtitle="Aid delivered to family"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Registered Family"
          value={`${userProfile?.familySize || 1} Persons`}
          subtitle="Beneficiary count"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Available Services"
          value={services.filter(s => s.status === 'active').length}
          subtitle="Food, Shelter, Health, Edu"
          icon={Sparkles}
          color="purple"
        />
      </div>

      {/* 4 Essential Services Quick Access */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Essential Aid Categories</h2>
            <p className="text-xs text-slate-500">Explore support offered by registered humanitarian NGOs</p>
          </div>
          <Link to="/refugee/services" className="text-xs font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1">
            Browse Catalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {SERVICE_CATEGORIES.slice(0, 4).map((cat) => {
            const icons = {
              food: Utensils,
              shelter: Home,
              healthcare: HeartPulse,
              education: GraduationCap
            };
            const Icon = icons[cat.id];

            return (
              <Link
                key={cat.id}
                to={`/refugee/services?category=${cat.id}`}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-300 transition group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition transform group-hover:scale-110 ${cat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-700 transition">{cat.name}</h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">{cat.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Active Requests Tracker Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Your Recent Assistance Requests</h2>
            <p className="text-xs text-slate-500">Track real-time updates and fulfillment status</p>
          </div>
          <Link to="/refugee/request-new">
            <Button variant="primary" size="sm" icon={PlusCircle}>
              Request New Aid
            </Button>
          </Link>
        </div>

        {myRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No Assistance Requests Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You haven't requested any aid yet. Browse available food, shelter, healthcare, or education offerings to get started.
            </p>
            <Link to="/refugee/services">
              <Button variant="primary" size="sm">
                Browse Services
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myRequests.slice(0, 4).map(req => (
              <RequestCard
                key={req.id}
                request={req}
                role="refugee"
              />
            ))}
          </div>
        )}
      </div>

      {/* SDG 10 Commitment Banner */}
      <SDG10Banner compact />
    </div>
  );
};
