import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  Phone, 
  Users, 
  Building2, 
  ChevronDown, 
  ChevronUp,
  FileText,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { getRequestStatusBadge, getUrgencyBadge, formatDate } from '../../utils/statusHelpers';
import { REQUEST_STATUS, URGENCY_LEVELS } from '../../utils/constants';
import { Button } from '../common/Button';
import { VoucherModal } from '../common/VoucherModal';
import { QrCode, Ticket } from 'lucide-react';

export const RequestCard = ({ 
  request, 
  onAccept, 
  onUpdateStatus, 
  role = 'refugee', 
  currentNgo = null 
}) => {
  const [showTimeline, setShowTimeline] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedNextStatus, setSelectedNextStatus] = useState(
    request.status === REQUEST_STATUS.IN_PROGRESS ? REQUEST_STATUS.COMPLETED : REQUEST_STATUS.IN_PROGRESS
  );
  const [showVoucherModal, setShowVoucherModal] = useState(false);

  const statusBadge = getRequestStatusBadge(request.status);
  const urgencyBadge = getUrgencyBadge(request.urgency);

  const steps = [
    { label: 'Submitted', status: REQUEST_STATUS.PENDING },
    { label: 'Accepted', status: REQUEST_STATUS.ACCEPTED },
    { label: 'In Progress', status: REQUEST_STATUS.IN_PROGRESS },
    { label: 'Delivered', status: REQUEST_STATUS.COMPLETED }
  ];

  const currentStepIdx = statusBadge.stepIndex;

  const handleStatusSubmit = (e) => {
    e.preventDefault();
    if (onUpdateStatus) {
      onUpdateStatus(request.id, selectedNextStatus, noteInput);
      setShowStatusModal(false);
      setNoteInput('');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden">
      {/* Top Banner */}
      <div className="p-5 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${urgencyBadge.bgColor}`}>
              {urgencyBadge.label}
            </span>
            <span className="text-xs text-slate-400 font-mono">#{request.id}</span>
          </div>

          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusBadge.bgColor}`}>
            <span className={`w-2 h-2 rounded-full ${statusBadge.dotColor}`} />
            {statusBadge.label}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
          {request.title || request.serviceTitle}
        </h3>

        {request.serviceTitle && (
          <p className="text-xs text-slate-500 mt-0.5">
            Service: <strong className="text-slate-700">{request.serviceTitle}</strong>
          </p>
        )}
      </div>

      {/* Visual Stepper */}
      {request.status !== REQUEST_STATUS.REJECTED && (
        <div className="px-5 py-3 bg-slate-50 border-y border-slate-100">
          <div className="grid grid-cols-4 gap-1 sm:gap-2">
            {steps.map((step, idx) => {
              const isCompleted = currentStepIdx >= idx;
              const isCurrent = currentStepIdx === idx;
              return (
                <div key={step.status} className="flex flex-col items-center text-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 transition ${
                    isCurrent 
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100' 
                      : isCompleted 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-slate-200 text-slate-500'
                  }`}>
                    {isCompleted ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[10px] sm:text-xs font-medium truncate max-w-full ${
                    isCurrent ? 'text-brand-700 font-bold' : isCompleted ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Content & Details */}
      <div className="p-5 space-y-3">
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/70 p-3 rounded-xl border border-slate-100">
          {request.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span><strong>Location:</strong> {request.refugeeLocation || 'Transit Center'}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span><strong>Beneficiaries:</strong> {request.familyCount || 1} people</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span><strong>Submitted:</strong> {formatDate(request.createdAt)}</span>
          </div>

          {request.assignedNgoName && (
            <div className="flex items-center gap-1.5 text-brand-700 font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span><strong>Assigned NGO:</strong> {request.assignedNgoName}</span>
            </div>
          )}
        </div>

        {/* Fulfillment Notes */}
        {request.fulfillmentNotes && (
          <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 p-3 rounded-xl text-xs">
            <strong className="block font-bold text-emerald-950 mb-0.5">NGO Response & Notes:</strong>
            {request.fulfillmentNotes}
          </div>
        )}

        
        {/* Digital Aid Voucher Button (Refugee Portal) */}
        {(request.voucherCode || request.status === REQUEST_STATUS.COMPLETED || request.status === REQUEST_STATUS.ACCEPTED || request.status === REQUEST_STATUS.IN_PROGRESS) && (
          <div className="pt-2">
            <button
              onClick={() => setShowVoucherModal(true)}
              className="w-full py-2 px-3 bg-gradient-to-r from-sky-500/10 via-blue-500/10 to-indigo-500/10 hover:from-sky-500/20 hover:to-indigo-500/20 border border-sky-300 rounded-xl flex items-center justify-between text-xs font-bold text-sky-800 transition shadow-xs"
            >
              <span className="flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-sky-600" />
                Digital Aid Voucher & QR Pass
              </span>
              <span className="text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded-md uppercase font-mono">
                {request.voucherCode || 'Ready to Redeem'}
              </span>
            </button>
          </div>
        )}

        {/* Toggle Timeline History */}
        {request.history && request.history.length > 0 && (
          <div className="pt-2">
            <button
              onClick={() => setShowTimeline(!showTimeline)}
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1"
            >
              {showTimeline ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {showTimeline ? 'Hide Tracking History' : `View Tracking Audit Trail (${request.history.length} events)`}
            </button>

            {showTimeline && (
              <div className="mt-3 space-y-2 border-l-2 border-brand-200 pl-3 ml-1">
                {request.history.map((hist, hIdx) => (
                  <div key={hIdx} className="text-xs space-y-0.5 relative">
                    <div className="w-2 h-2 rounded-full bg-brand-600 absolute -left-[17px] top-1" />
                    <div className="font-semibold text-slate-800 capitalize flex items-center justify-between">
                      <span>{hist.status.replace('_', ' ')}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{formatDate(hist.timestamp)}</span>
                    </div>
                    <p className="text-slate-600">{hist.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Footers for NGO / Admin */}
      {role === 'ngo' && (
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          {request.status === REQUEST_STATUS.PENDING ? (
            <Button
              variant="success"
              size="sm"
              onClick={() => onAccept && onAccept(request.id)}
              icon={CheckCircle2}
            >
              Accept & Triage Request
            </Button>
          ) : request.status !== REQUEST_STATUS.COMPLETED && request.status !== REQUEST_STATUS.REJECTED ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="success"
                size="sm"
                onClick={() => onUpdateStatus && onUpdateStatus(request.id, REQUEST_STATUS.COMPLETED, 'Aid parcel confirmed handed over and fully delivered.')}
                icon={CheckCircle2}
              >
                Mark as Delivered & Completed
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedNextStatus(request.status === REQUEST_STATUS.IN_PROGRESS ? REQUEST_STATUS.COMPLETED : REQUEST_STATUS.IN_PROGRESS);
                  setShowStatusModal(!showStatusModal);
                }}
                icon={ArrowRight}
              >
                Custom Status / Notes
              </Button>
            </div>
          ) : (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Fulfilled & Closed (Delivered)
            </span>
          )}
        </div>
      )}

      {/* Status Update Sub-Form / Modal */}
      {showStatusModal && (
        <div className="p-4 bg-brand-50/70 border-t border-brand-200 animate-fade-in">
          <h4 className="text-xs font-bold uppercase text-brand-900 mb-2">Update Request Lifecycle</h4>
          <form onSubmit={handleStatusSubmit} className="space-y-2.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Select Next Status</label>
              <select
                value={selectedNextStatus}
                onChange={(e) => setSelectedNextStatus(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-300 p-2 bg-white focus:ring-2 focus:ring-brand-500 font-semibold"
              >
                <option value={REQUEST_STATUS.COMPLETED}>✅ Completed & Fully Delivered (Step 4)</option>
                <option value={REQUEST_STATUS.IN_PROGRESS}>🔄 In Progress / Dispatching Aid (Step 3)</option>
                <option value={REQUEST_STATUS.REJECTED}>❌ Decline / Cancel</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Notes / Instructions for Refugee</label>
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="e.g. Voucher ready at Gate 4 counter..."
                className="w-full text-xs rounded-xl border border-slate-300 p-2 bg-white focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            <div className="flex items-center gap-2 justify-end pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowStatusModal(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
              >
                Save & Broadcast Update
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Digital QR Voucher Modal */}
      {showVoucherModal && (
        <VoucherModal request={request} isOpen={true} onClose={() => setShowVoucherModal(false)} />
      )}
    </div>
  );
};
