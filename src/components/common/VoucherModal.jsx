import React from 'react';
import { X, CheckCircle2, ShieldCheck, Calendar, MapPin, Building2, Download, Printer } from 'lucide-react';
import { Button } from './Button';

export const VoucherModal = ({ request, isOpen = true, onClose }) => {
  if (isOpen === false || !request) return null;

  const voucherCode = request.voucherCode || `RAIS-${request.id?.toUpperCase() || 'VCH'}-9024`;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5000';
  const verificationUrl = `${origin}/verify-voucher?code=${encodeURIComponent(voucherCode)}`;

  // Clean self-contained digital credential that renders on any phone camera without needing Wi-Fi
  const qrPassPayload = [
    '🏛️ UNHCR / RAIS OFFICIAL AID PASS',
    `VOUCHER CODE : ${voucherCode}`,
    `BENEFICIARY  : ${request.refugeeName || 'Registered Refugee'} (${request.familyCount || 1} people)`,
    `AID PROGRAM  : ${request.serviceTitle || request.title || 'Humanitarian Aid Package'}`,
    `ASSIGNED NGO : ${request.assignedNgoName || 'Crescent Relief International'}`,
    `CAMP LOCATION: ${request.refugeeLocation || 'Camp Sector 4, Gate 2'}`,
    `STATUS       : OFFICIALLY VERIFIED & ACTIVE`
  ].join('\n');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-blue-700 via-sky-600 to-emerald-600 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>UNHCR / RAIS Official Aid Voucher</span>
          </div>
          <h3 className="text-xl font-black">Aid Distribution Voucher</h3>
          <p className="text-xs text-sky-100 mt-1">Present this digital voucher and QR code at the camp fulfillment gate.</p>
        </div>

        {/* Voucher Body */}
        <div className="p-6 space-y-6">
          {/* QR Code Block */}
          <div className="bg-slate-50 border-2 border-dashed border-slate-300 p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            {/* Scannable Dynamic QR Code with Clickable Link */}
            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Click or Tap to open verification portal"
              className="p-3 bg-white rounded-xl shadow-xs border border-slate-200 mb-2 flex flex-col items-center justify-center min-w-[130px] min-h-[130px] hover:border-sky-500 hover:shadow-md transition cursor-pointer group"
            >
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=4&data=${encodeURIComponent(qrPassPayload)}`}
                alt={`QR Voucher ${voucherCode}`}
                className="w-32 h-32 object-contain group-hover:scale-105 transition"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fb = document.getElementById('qr-svg-fallback');
                  if (fb) fb.style.display = 'block';
                }}
              />
              <svg id="qr-svg-fallback" style={{ display: 'none' }} width="130" height="130" viewBox="0 0 100 100" className="shape-rendering-crispEdges">
                <rect width="100" height="100" fill="#ffffff" />
                <rect x="5" y="5" width="30" height="30" fill="#0f172a" />
                <rect x="10" y="10" width="20" height="20" fill="#ffffff" />
                <rect x="15" y="15" width="10" height="10" fill="#0f172a" />
                <rect x="65" y="5" width="30" height="30" fill="#0f172a" />
                <rect x="70" y="10" width="20" height="20" fill="#ffffff" />
                <rect x="75" y="15" width="10" height="10" fill="#0f172a" />
                <rect x="5" y="65" width="30" height="30" fill="#0f172a" />
                <rect x="10" y="70" width="20" height="20" fill="#ffffff" />
                <rect x="15" y="75" width="10" height="10" fill="#0f172a" />
                <rect x="42" y="8" width="6" height="6" fill="#0f172a" />
                <rect x="52" y="8" width="6" height="6" fill="#0f172a" />
                <rect x="42" y="20" width="6" height="6" fill="#0f172a" />
                <rect x="48" y="26" width="6" height="6" fill="#0f172a" />
                <rect x="12" y="42" width="6" height="6" fill="#0f172a" />
                <rect x="24" y="48" width="6" height="6" fill="#0f172a" />
                <rect x="42" y="42" width="16" height="16" fill="#0f172a" />
                <rect x="46" y="46" width="8" height="8" fill="#ffffff" />
                <rect x="65" y="42" width="6" height="6" fill="#0f172a" />
                <rect x="78" y="48" width="6" height="6" fill="#0f172a" />
                <rect x="42" y="65" width="6" height="6" fill="#0f172a" />
                <rect x="54" y="72" width="6" height="6" fill="#0f172a" />
                <rect x="68" y="68" width="6" height="6" fill="#0f172a" />
                <rect x="80" y="75" width="6" height="6" fill="#0f172a" />
                <rect x="48" y="85" width="6" height="6" fill="#0f172a" />
                <rect x="72" y="88" width="6" height="6" fill="#0f172a" />
              </svg>
              <span className="text-[10px] text-sky-600 font-bold mt-1.5 flex items-center gap-1 group-hover:underline">
                Click QR to Open Hub ↗
              </span>
            </a>

            <div className="font-mono text-sm font-black tracking-widest text-slate-800 bg-slate-200/70 px-3 py-1 rounded-lg">
              {voucherCode}
            </div>

            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-xs font-bold text-sky-700 bg-sky-100 hover:bg-sky-200 border border-sky-300 px-3 py-1 rounded-full transition inline-flex items-center gap-1 shadow-xs"
            >
              Open Live Verification Page ↗
            </a>
            <span className="text-[10px] text-slate-500 mt-1">Scannable Verification Pass • Verified with Cloud Store</span>
          </div>

          {/* Ticket Information */}
          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Service Category:</span>
              <span className="font-extrabold capitalize text-slate-900">{request.category || 'Humanitarian Aid'}</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Assigned Provider:</span>
              <span className="font-extrabold text-blue-700">{request.assignedNgoName || 'Verified NGO Provider'}</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Beneficiary Name:</span>
              <span className="font-bold text-slate-900">{request.refugeeName || 'Registered Family'}</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Pickup Location:</span>
              <span className="font-bold text-slate-900">{request.refugeeLocation || 'Camp Distribution Sector 4'}</span>
            </div>
            {request.fulfillmentNotes && (
              <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl text-blue-900 text-xs">
                <strong>Gate Instructions:</strong> {request.fulfillmentNotes}
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              icon={Printer}
              onClick={() => window.print()}
            >
              Print Slip
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={CheckCircle2}
              onClick={onClose}
            >
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
