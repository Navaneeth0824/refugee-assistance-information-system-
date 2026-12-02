import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  PlusCircle, 
  Search, 
  Filter, 
  Inbox, 
  FileText 
} from 'lucide-react';
import { RequestCard } from '../../components/cards/RequestCard';
import { Button } from '../../components/common/Button';
import { REQUEST_STATUS } from '../../utils/constants';

export const TrackRequests = () => {
  const { currentUser, userProfile } = useAuth();
  const { requests } = useData();

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter requests for current refugee
  const myRequests = requests.filter(r => r.refugeeId === currentUser?.uid || r.refugeeName === userProfile?.fullName);

  const filteredRequests = myRequests.filter(req => {
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'active' && (req.status === REQUEST_STATUS.PENDING || req.status === REQUEST_STATUS.ACCEPTED || req.status === REQUEST_STATUS.IN_PROGRESS)) ||
      req.status === statusFilter;

    const matchesSearch = 
      req.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.serviceTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Real-time Cloud Tracking
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            My Assistance Requests
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track stage-by-stage fulfillment from submission to NGO dispatch and final aid delivery.
          </p>
        </div>

        <Link to="/refugee/request-new">
          <Button variant="primary" size="md" icon={PlusCircle}>
            Request New Aid
          </Button>
        </Link>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            All Requests ({myRequests.length})
          </button>
          <button
            onClick={() => setStatusFilter('active')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              statusFilter === 'active'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Active & Pending ({myRequests.filter(r => r.status !== REQUEST_STATUS.COMPLETED && r.status !== REQUEST_STATUS.REJECTED).length})
          </button>
          <button
            onClick={() => setStatusFilter(REQUEST_STATUS.COMPLETED)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              statusFilter === REQUEST_STATUS.COMPLETED
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Completed ({myRequests.filter(r => r.status === REQUEST_STATUS.COMPLETED).length})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ticket # or keyword..."
            className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 bg-white"
          />
        </div>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Matching Requests Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You don't have any assistance tickets in this category. Submit an aid request to receive food, shelter, healthcare, or schooling.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/refugee/services">
              <Button variant="outline" size="sm">
                Browse Services
              </Button>
            </Link>
            <Link to="/refugee/request-new">
              <Button variant="primary" size="sm">
                Create Request
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map(req => (
            <RequestCard
              key={req.id}
              request={req}
              role="refugee"
            />
          ))}
        </div>
      )}
    </div>
  );
};
