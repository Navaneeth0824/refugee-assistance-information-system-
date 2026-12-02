import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { 
  FileText, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Building2, 
  Users, 
  MapPin 
} from 'lucide-react';
import { RequestCard } from '../../components/cards/RequestCard';
import { Button } from '../../components/common/Button';
import { REQUEST_STATUS, URGENCY_LEVELS, SERVICE_CATEGORIES } from '../../utils/constants';

export const AllRequests = () => {
  const { requests, updateRequestStatus } = useData();

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRequests = requests.filter(req => {
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || req.category === categoryFilter;
    const matchesUrgency = urgencyFilter === 'all' || req.urgency === urgencyFilter;
    const matchesSearch = 
      req.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.refugeeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.assignedNgoName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.refugeeLocation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesCategory && matchesUrgency && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Global Audit Trail & Governance
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
          Global Assistance Requests Registry
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor all humanitarian assistance tickets across all sectors, camps, and NGO partners.
        </p>

        {/* Multi-parameter Filter Toolbar */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Status filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Statuses ({requests.length})</option>
              <option value={REQUEST_STATUS.PENDING}>Pending Review</option>
              <option value={REQUEST_STATUS.ACCEPTED}>Accepted by NGO</option>
              <option value={REQUEST_STATUS.IN_PROGRESS}>In Dispatch</option>
              <option value={REQUEST_STATUS.COMPLETED}>Completed</option>
            </select>
          </div>

          {/* Category filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Aid Sector</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Sectors</option>
              {SERVICE_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Urgency filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Urgency</label>
            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Priorities</option>
              <option value={URGENCY_LEVELS.CRITICAL}>Critical Priority</option>
              <option value={URGENCY_LEVELS.HIGH}>High Priority</option>
              <option value={URGENCY_LEVELS.MEDIUM}>Medium Priority</option>
              <option value={URGENCY_LEVELS.LOW}>Low Priority</option>
            </select>
          </div>

          {/* Search input */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Search Keywords</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ticket #, name..."
                className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Matching Requests Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search criteria or resetting filters.
          </p>
          <Button variant="outline" size="sm" onClick={() => { setStatusFilter('all'); setCategoryFilter('all'); setUrgencyFilter('all'); setSearchQuery(''); }}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map(req => (
            <RequestCard
              key={req.id}
              request={req}
              role="admin"
            />
          ))}
        </div>
      )}
    </div>
  );
};
