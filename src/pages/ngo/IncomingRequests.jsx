import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Inbox, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Building2 
} from 'lucide-react';
import { RequestCard } from '../../components/cards/RequestCard';
import { Button } from '../../components/common/Button';
import { REQUEST_STATUS, URGENCY_LEVELS } from '../../utils/constants';

export const IncomingRequests = () => {
  const { currentUser, userProfile } = useAuth();
  const { requests, updateRequestStatus } = useData();

  const [statusFilter, setStatusFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const ngoCategories = userProfile?.categories || ['food', 'shelter'];

  // Requests relevant to this NGO
  const relevantRequests = requests.filter(r => 
    r.assignedNgoId === currentUser?.uid || 
    r.assignedNgoName === userProfile?.orgName ||
    (r.status === REQUEST_STATUS.PENDING && ngoCategories.includes(r.category))
  );

  const filteredRequests = relevantRequests.filter(req => {
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'pending' && req.status === REQUEST_STATUS.PENDING) ||
      (statusFilter === 'active' && (req.status === REQUEST_STATUS.ACCEPTED || req.status === REQUEST_STATUS.IN_PROGRESS)) ||
      req.status === statusFilter;

    const matchesUrgency = urgencyFilter === 'all' || req.urgency === urgencyFilter;

    const matchesSearch = 
      req.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.refugeeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.refugeeLocation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesUrgency && matchesSearch;
  });

  const handleAccept = async (requestId) => {
    await updateRequestStatus(requestId, REQUEST_STATUS.ACCEPTED, {
      ngoId: currentUser?.uid,
      ngoName: userProfile?.orgName || 'NGO Partner',
      notes: `Request accepted by ${userProfile?.orgName}. Assigned to field dispatch.`
    });
  };

  const handleUpdateStatus = async (requestId, nextStatus, notes) => {
    await updateRequestStatus(requestId, nextStatus, {
      ngoId: currentUser?.uid,
      ngoName: userProfile?.orgName || 'NGO Partner',
      notes
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Field Dispatch & Operations
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
          Incoming Assistance Queue
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review, accept, and coordinate fulfillment of refugee assistance requests in your service areas.
        </p>

        {/* Filter Toolbar */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Status filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Status State</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">All Request Statuses ({relevantRequests.length})</option>
              <option value="pending">Pending Acceptance ({relevantRequests.filter(r => r.status === REQUEST_STATUS.PENDING).length})</option>
              <option value="active">Active & In Progress ({relevantRequests.filter(r => r.status === REQUEST_STATUS.ACCEPTED || r.status === REQUEST_STATUS.IN_PROGRESS).length})</option>
              <option value={REQUEST_STATUS.COMPLETED}>Delivered & Completed ({relevantRequests.filter(r => r.status === REQUEST_STATUS.COMPLETED).length})</option>
            </select>
          </div>

          {/* Urgency filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Urgency Priority</label>
            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">All Urgencies</option>
              <option value={URGENCY_LEVELS.CRITICAL}>Critical Priority</option>
              <option value={URGENCY_LEVELS.HIGH}>High Priority</option>
              <option value={URGENCY_LEVELS.MEDIUM}>Medium Priority</option>
              <option value={URGENCY_LEVELS.LOW}>Low / Routine</option>
            </select>
          </div>

          {/* Search */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Search Keywords</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search refugee name or ticket..."
                className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Requests Grid */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Matching Requests In Queue</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No assistance requests match your active filter parameters.
          </p>
          <Button variant="outline" size="sm" onClick={() => { setStatusFilter('all'); setUrgencyFilter('all'); setSearchQuery(''); }}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map(req => (
            <RequestCard
              key={req.id}
              request={req}
              role="ngo"
              onAccept={handleAccept}
              onUpdateStatus={handleUpdateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
};
