import React, { useState } from 'react';
import { 
  ShieldCheck, 
  XCircle, 
  FileText, 
  MapPin, 
  Users, 
  Phone, 
  Globe, 
  ExternalLink,
  Check,
  AlertTriangle
} from 'lucide-react';
import { getVerificationBadge, formatDate } from '../../utils/statusHelpers';
import { VERIFICATION_STATUS } from '../../utils/constants';
import { Button } from '../common/Button';

export const VerificationCard = ({ refugee, onVerify }) => {
  const [showActionForm, setShowActionForm] = useState(false);
  const [decision, setDecision] = useState(VERIFICATION_STATUS.VERIFIED);
  const [feedbackNotes, setFeedbackNotes] = useState('');

  const vBadge = getVerificationBadge(refugee.verificationStatus);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onVerify) {
      onVerify(refugee.uid, decision, feedbackNotes);
      setShowActionForm(false);
      setFeedbackNotes('');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition overflow-hidden">
      {/* Card Header */}
      <div className="p-5 pb-3 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            {refugee.fullName || 'Anonymous Refugee'}
            <span className="text-xs text-slate-400 font-mono font-normal">({refugee.uid})</span>
          </h3>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>Nationality: <strong className="text-slate-700">{refugee.nationality || 'Not specified'}</strong></span>
          </p>
        </div>

        <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border ${vBadge.bgColor}`}>
          {vBadge.icon}
          {vBadge.label}
        </span>
      </div>

      {/* Refugee Core Identification Details */}
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
          <div>
            <span className="text-slate-400 block mb-0.5">ID Document Type:</span>
            <span className="font-bold text-slate-800">{refugee.idType || 'UNHCR Certificate'}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">ID / Registration Number:</span>
            <span className="font-mono font-bold text-brand-700">{refugee.idNumber || 'PENDING-ENTRY'}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{refugee.campLocation || 'Transit Center'}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-600">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>Family Size: <strong>{refugee.familySize || 1}</strong></span>
          </div>

          {refugee.phone && (
            <div className="flex items-center gap-1.5 text-slate-600 sm:col-span-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>Contact: {refugee.phone}</span>
            </div>
          )}
        </div>

        {/* Uploaded Evidence Link / Preview */}
        {refugee.documentUrl ? (
          <div className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-600" />
              <div>
                <span className="text-xs font-semibold text-slate-800 block">Uploaded Registration ID Proof</span>
                <span className="text-[10px] text-slate-500">Biometric / Intake Certificate Document</span>
              </div>
            </div>
            <a
              href={refugee.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Proof
            </a>
          </div>
        ) : (
          <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 p-2.5 rounded-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>No document attachment uploaded yet. Manual verification required.</span>
          </div>
        )}

        {/* Existing Verification Audit Log */}
        {refugee.verificationNotes && (
          <div className="text-xs p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-500 font-semibold block mb-0.5">Admin Review Notes:</span>
            <p className="text-slate-700">{refugee.verificationNotes}</p>
            {refugee.verifiedBy && (
              <span className="text-[10px] text-slate-400 block mt-1">
                Reviewed by {refugee.verifiedBy} on {formatDate(refugee.verifiedAt)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Admin Action Button / Decision Hub */}
      <div className="p-4 bg-slate-50/70 border-t border-slate-100">
        {!showActionForm ? (
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setDecision(VERIFICATION_STATUS.VERIFIED);
                setShowActionForm(true);
              }}
              icon={ShieldCheck}
            >
              Review / Update Status
            </Button>
            {refugee.verificationStatus === VERIFICATION_STATUS.PENDING && (
              <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                Requires Admin Action
              </span>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 animate-fade-in">
            <h4 className="text-xs font-bold uppercase text-slate-800">Verification Decision</h4>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDecision(VERIFICATION_STATUS.VERIFIED)}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                  decision === VERIFICATION_STATUS.VERIFIED
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" /> Approve & Verify
              </button>

              <button
                type="button"
                onClick={() => setDecision(VERIFICATION_STATUS.REJECTED)}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                  decision === VERIFICATION_STATUS.REJECTED
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <XCircle className="w-4 h-4" /> Reject / Flag
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Verification Feedback / Reason Note
              </label>
              <textarea
                value={feedbackNotes}
                onChange={(e) => setFeedbackNotes(e.target.value)}
                placeholder="e.g. UNHCR registration match confirmed in database..."
                rows={2}
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-brand-500 bg-white"
                required
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowActionForm(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant={decision === VERIFICATION_STATUS.VERIFIED ? 'success' : 'danger'}
                size="sm"
              >
                Save Decision
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
