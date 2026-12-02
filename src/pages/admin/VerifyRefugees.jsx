import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Users, 
  FileText 
} from 'lucide-react';
import { VerificationCard } from '../../components/cards/VerificationCard';
import { Button } from '../../components/common/Button';
import { VERIFICATION_STATUS } from '../../utils/constants';

export const VerifyRefugees = () => {
  const { currentUser, userProfile } = useAuth();
  const { refugees, verifyRefugee } = useData();

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRefugees = refugees.filter(refugee => {
    const matchesStatus = statusFilter === 'all' || refugee.verificationStatus === statusFilter;
    const matchesSearch = 
      refugee.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refugee.nationality?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refugee.idNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refugee.campLocation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refugee.uid?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const handleVerify = async (uid, status, notes) => {
    await verifyRefugee(uid, status, notes, userProfile?.displayName || 'System Administrator');
  };

  const pendingCount = refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.PENDING).length;
  const verifiedCount = refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.VERIFIED).length;
  const rejectedCount = refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.REJECTED).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
              Identity Verification & Legal Protection
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
              Refugee Identity Verification Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Review submitted identification documents (UNHCR Certificates, Passports, Camp IDs) to grant verified status.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-amber-100 text-amber-900 px-3 py-1 rounded-full font-bold border border-amber-300">
              {pendingCount} Pending Action
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                statusFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Profiles ({refugees.length})
            </button>
            <button
              onClick={() => setStatusFilter(VERIFICATION_STATUS.PENDING)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                statusFilter === VERIFICATION_STATUS.PENDING
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setStatusFilter(VERIFICATION_STATUS.VERIFIED)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                statusFilter === VERIFICATION_STATUS.VERIFIED
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Verified ({verifiedCount})
            </button>
            <button
              onClick={() => setStatusFilter(VERIFICATION_STATUS.REJECTED)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                statusFilter === VERIFICATION_STATUS.REJECTED
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Flagged / Rejected ({rejectedCount})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search refugee or ID code..."
              className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Verification Cards Grid */}
      {filteredRefugees.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Refugees Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No refugee records match the current filter and search query.
          </p>
          <Button variant="outline" size="sm" onClick={() => { setStatusFilter('all'); setSearchQuery(''); }}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRefugees.map(refugee => (
            <VerificationCard
              key={refugee.uid}
              refugee={refugee}
              onVerify={handleVerify}
            />
          ))}
        </div>
      )}
    </div>
  );
};
