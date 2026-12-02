import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  ShieldCheck, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { VERIFICATION_STATUS, REQUEST_STATUS, URGENCY_LEVELS } from './constants';

export const getVerificationBadge = (status) => {
  switch (status) {
    case VERIFICATION_STATUS.VERIFIED:
      return {
        label: 'Verified',
        bgColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 inline mr-1" />
      };
    case VERIFICATION_STATUS.REJECTED:
      return {
        label: 'Rejected',
        bgColor: 'bg-rose-100 text-rose-800 border-rose-300',
        icon: <XCircle className="w-4 h-4 text-rose-600 inline mr-1" />
      };
    case VERIFICATION_STATUS.PENDING:
    default:
      return {
        label: 'Verification Pending',
        bgColor: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: <Clock className="w-4 h-4 text-amber-600 inline mr-1" />
      };
  }
};

export const getRequestStatusBadge = (status) => {
  switch (status) {
    case REQUEST_STATUS.PENDING:
      return {
        label: 'Pending Review',
        bgColor: 'bg-amber-100 text-amber-800 border-amber-300',
        dotColor: 'bg-amber-500',
        stepIndex: 0,
        icon: <Clock className="w-4 h-4" />
      };
    case REQUEST_STATUS.ACCEPTED:
      return {
        label: 'Accepted by NGO',
        bgColor: 'bg-blue-100 text-blue-800 border-blue-300',
        dotColor: 'bg-blue-500',
        stepIndex: 1,
        icon: <ShieldCheck className="w-4 h-4" />
      };
    case REQUEST_STATUS.IN_PROGRESS:
      return {
        label: 'In Progress / Dispatch',
        bgColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
        dotColor: 'bg-indigo-500',
        stepIndex: 2,
        icon: <RefreshCw className="w-4 h-4 animate-spin" />
      };
    case REQUEST_STATUS.COMPLETED:
      return {
        label: 'Completed & Delivered',
        bgColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        dotColor: 'bg-emerald-500',
        stepIndex: 3,
        icon: <CheckCircle2 className="w-4 h-4" />
      };
    case REQUEST_STATUS.REJECTED:
      return {
        label: 'Declined / Cancelled',
        bgColor: 'bg-rose-100 text-rose-800 border-rose-300',
        dotColor: 'bg-rose-500',
        stepIndex: -1,
        icon: <XCircle className="w-4 h-4" />
      };
    default:
      return {
        label: 'Unknown',
        bgColor: 'bg-slate-100 text-slate-700 border-slate-300',
        dotColor: 'bg-slate-400',
        stepIndex: 0,
        icon: <AlertCircle className="w-4 h-4" />
      };
  }
};

export const getUrgencyBadge = (urgency) => {
  switch (urgency) {
    case URGENCY_LEVELS.CRITICAL:
      return {
        label: 'Critical / Life-Safety',
        bgColor: 'bg-rose-600 text-white font-semibold animate-pulse',
        textColor: 'text-rose-600'
      };
    case URGENCY_LEVELS.HIGH:
      return {
        label: 'High Priority',
        bgColor: 'bg-orange-500 text-white font-medium',
        textColor: 'text-orange-600'
      };
    case URGENCY_LEVELS.MEDIUM:
      return {
        label: 'Medium Priority',
        bgColor: 'bg-amber-100 text-amber-900 border border-amber-300',
        textColor: 'text-amber-700'
      };
    case URGENCY_LEVELS.LOW:
    default:
      return {
        label: 'Normal / Low',
        bgColor: 'bg-slate-100 text-slate-700 border border-slate-300',
        textColor: 'text-slate-600'
      };
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return dateString;
  }
};
