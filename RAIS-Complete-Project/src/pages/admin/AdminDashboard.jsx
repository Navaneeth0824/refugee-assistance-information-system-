import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Shield, 
  Users, 
  Building2, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Scale, 
  Layers, 
  FileText, 
  ArrowRight, 
  HeartHandshake, 
  Sparkles,
  BarChart3,
  Globe2
} from 'lucide-react';
import { StatCard } from '../../components/cards/StatCard';
import { VerificationCard } from '../../components/cards/VerificationCard';
import { Button } from '../../components/common/Button';
import { SDG10Banner } from '../../components/common/SDG10Banner';
import { VERIFICATION_STATUS, SERVICE_CATEGORIES } from '../../utils/constants';

export const AdminDashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const { stats, refugees, requests, verifyRefugee, resetDataToDefault } = useData();

  const pendingRefugees = refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.PENDING);

  const handleVerify = async (uid, status, notes) => {
    await verifyRefugee(uid, status, notes, userProfile?.displayName || 'System Administrator');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Central Humanitarian Coordination</span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-300">UNHCR Lead Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Executive SDG 10 Command Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Real-time monitoring of refugee verification queues, NGO aid coordination, and global service distribution equity.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link to="/admin/verify-refugees">
              <Button variant="primary" size="sm" className="bg-purple-600 hover:bg-purple-700" icon={Shield}>
                Verification Queue ({pendingRefugees.length})
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Refugees"
          value={stats.totalRefugees}
          subtitle={`${stats.verifiedRefugees} verified (${stats.sdgImpact.verificationEfficiencyPercentage}%)`}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Verification Queue"
          value={stats.pendingRefugees}
          subtitle="Pending admin review"
          icon={Clock}
          color={stats.pendingRefugees > 0 ? "amber" : "emerald"}
        />
        <StatCard
          title="Partner NGOs"
          value={stats.totalNgos}
          subtitle={`${stats.activeServices} active aid services`}
          icon={Building2}
          color="purple"
        />
        <StatCard
          title="Fulfillment Rate"
          value={`${stats.sdgImpact.fulfillmentRatePercentage}%`}
          subtitle={`${stats.completedRequests} of ${stats.totalRequests} delivered`}
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* SDG 10 Reduced Inequalities Analytics & Impact Hub */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                SDG 10
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Reduced Inequalities & Service Distribution Metrics
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Tracking equitable delivery across essential sectors (Food, Shelter, Healthcare, Education)
            </p>
          </div>

          <span className="text-xs text-slate-600 bg-slate-100 px-3 py-1 rounded-xl font-medium">
            Beneficiaries: <strong>{stats.sdgImpact.totalFamilyBeneficiaries} Family Members</strong>
          </span>
        </div>

        {/* Category Aid Distribution Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Assistance Requests by Essential Sector
            </h3>

            {SERVICE_CATEGORIES.slice(0, 4).map(cat => {
              const count = stats.requestsByCategory[cat.id] || 0;
              const percentage = stats.totalRequests > 0 ? Math.round((count / stats.totalRequests) * 100) : 0;

              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.accent }} />
                      {cat.name}
                    </span>
                    <span className="text-slate-500">{count} requests ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(percentage, 5)}%`, backgroundColor: cat.accent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Request Lifecycle Status Breakdown */}
          <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              System Aid Pipeline State
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-amber-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Pending Initial Review
                </span>
                <span className="font-bold text-slate-800">{stats.pendingRequests}</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-blue-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Accepted by NGO
                </span>
                <span className="font-bold text-slate-800">{stats.acceptedRequests}</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-indigo-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> In Dispatch / Field Delivery
                </span>
                <span className="font-bold text-slate-800">{stats.inProgressRequests}</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Fully Completed & Delivered
                </span>
                <span className="font-bold text-emerald-700">{stats.completedRequests}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
              Zero aid bottlenecks reported. Real-time Firestore sync active.
            </div>
          </div>
        </div>
      </div>

      {/* Pending Refugee Verification Queue Preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Urgent Refugee ID Verifications</h2>
            <p className="text-xs text-slate-500">Examine submitted identity documents and confirm registration</p>
          </div>
          <Link to="/admin/verify-refugees" className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1">
            Open Full Verification Hub ({pendingRefugees.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {pendingRefugees.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">Verification Queue Clear</h3>
            <p className="text-xs text-slate-500">All registered refugees currently have processed verification states.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingRefugees.slice(0, 2).map(refugee => (
              <VerificationCard
                key={refugee.uid}
                refugee={refugee}
                onVerify={handleVerify}
              />
            ))}
          </div>
        )}
      </div>

      {/* Reset Simulation Data Tool for Academic Demo */}
      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="text-slate-600">
          <strong className="text-slate-800 block">Academic Presentation Seed Data Manager</strong>
          Reset all demonstration datasets (Refugees, Services, Requests) to pristine state anytime.
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={resetDataToDefault}
        >
          Reset Demo Data to Default
        </Button>
      </div>

      <SDG10Banner />
    </div>
  );
};
