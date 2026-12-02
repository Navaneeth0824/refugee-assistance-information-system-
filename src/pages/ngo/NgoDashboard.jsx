import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Building2, 
  Inbox, 
  Layers, 
  CheckCircle2, 
  Clock, 
  PlusCircle, 
  ArrowRight, 
  ShieldCheck,
  Users,
  AlertCircle
} from 'lucide-react';
import { StatCard } from '../../components/cards/StatCard';
import { RequestCard } from '../../components/cards/RequestCard';
import { Button } from '../../components/common/Button';
import { REQUEST_STATUS } from '../../utils/constants';

export const NgoDashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const { requests, services, updateRequestStatus } = useData();

  // Match requests for this NGO: either explicitly assigned or matching NGO's categories & pending
  const ngoCategories = userProfile?.categories || ['food', 'shelter'];
  const myServices = services.filter(s => s.ngoId === currentUser?.uid || s.ngoName === userProfile?.orgName);
  
  const relevantRequests = requests.filter(r => 
    r.assignedNgoId === currentUser?.uid || 
    r.assignedNgoName === userProfile?.orgName ||
    (r.status === REQUEST_STATUS.PENDING && ngoCategories.includes(r.category))
  );

  const pendingRequests = relevantRequests.filter(r => r.status === REQUEST_STATUS.PENDING);
  const activeRequests = relevantRequests.filter(r => r.status === REQUEST_STATUS.ACCEPTED || r.status === REQUEST_STATUS.IN_PROGRESS);
  const completedRequests = relevantRequests.filter(r => r.status === REQUEST_STATUS.COMPLETED);

  const handleAcceptRequest = async (requestId) => {
    await updateRequestStatus(requestId, REQUEST_STATUS.ACCEPTED, {
      ngoId: currentUser?.uid,
      ngoName: userProfile?.orgName || 'NGO Partner',
      notes: `Accepted by ${userProfile?.orgName || 'NGO Partner'}. Preparing assistance package.`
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">NGO Humanitarian Coordination Portal</span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-300">{userProfile?.operatingArea || 'Camp Operations'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {userProfile?.orgName || 'NGO Partner Operations'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Manage essential service offerings, accept incoming refugee assistance tickets, and coordinate aid fulfillment.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link to="/ngo/services">
              <Button variant="outline" size="sm" className="bg-white/10 text-white hover:bg-white/20 border-white/20">
                Manage Services
              </Button>
            </Link>
            <Link to="/ngo/requests">
              <Button variant="warning" size="sm" icon={Inbox}>
                Incoming Aid Queue
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pending Queue"
          value={pendingRequests.length}
          subtitle="Awaiting triage & accept"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="In Progress"
          value={activeRequests.length}
          subtitle="Currently fulfilling"
          icon={Inbox}
          color="blue"
        />
        <StatCard
          title="Fulfilled Aid"
          value={completedRequests.length}
          subtitle="Delivered to families"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Active Services"
          value={myServices.length}
          subtitle="Public offerings"
          icon={Layers}
          color="purple"
        />
      </div>

      {/* Incoming Aid Request Queue */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Incoming Refugee Aid Requests</h2>
            <p className="text-xs text-slate-500">Tickets in your operational sector requiring acceptance and delivery</p>
          </div>
          <Link to="/ngo/requests" className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1">
            View All Requests ({relevantRequests.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {relevantRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3">
            <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No Pending Requests In Your Queue</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              All assistance requests in your service sectors are currently up to date.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relevantRequests.slice(0, 4).map(req => (
              <RequestCard
                key={req.id}
                request={req}
                role="ngo"
                onAccept={handleAcceptRequest}
                onUpdateStatus={handleUpdateStatus}
              />
            ))}
          </div>
        )}
      </div>

      {/* Services Catalog Managed by this NGO */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Your Active Service Offerings</h2>
            <p className="text-xs text-slate-500">Humanitarian programs available for refugee applications</p>
          </div>
          <Link to="/ngo/services">
            <Button variant="primary" size="sm" icon={PlusCircle}>
              Add New Service
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myServices.map(srv => (
            <div key={srv.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-50 text-brand-700 px-2 py-0.5 rounded-md border border-brand-200">
                  {srv.category}
                </span>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {srv.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{srv.title}</h3>
              <p className="text-xs text-slate-500 line-clamp-2">{srv.description}</p>
              <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex justify-between">
                <span>Capacity: <strong>{srv.capacity}</strong></span>
                <span>{srv.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
