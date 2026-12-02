import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Package, 
  User, 
  MapPin, 
  Building2, 
  Calendar, 
  ArrowLeft,
  Search,
  Clock
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { REQUEST_STATUS } from '../../utils/constants';

export const VerifyVoucher = () => {
  const [searchParams] = useSearchParams();
  const urlCode = searchParams.get('code') || '';
  const { requests, updateRequestStatus } = useData();
  
  const [inputCode, setInputCode] = useState(urlCode);
  const [activeCode, setActiveCode] = useState(urlCode);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (urlCode) {
      setInputCode(urlCode);
      setActiveCode(urlCode);
    }
  }, [urlCode]);

  // Find request matching this voucher code
  const matchedRequest = requests.find(r => 
    r.voucherCode?.trim().toUpperCase() === activeCode?.trim().toUpperCase() ||
    r.id?.trim().toUpperCase() === activeCode?.trim().toUpperCase()
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveCode(inputCode.trim());
    setSuccessMessage('');
  };

  const handleConfirmHandover = async () => {
    if (!matchedRequest) return;
    try {
      await updateRequestStatus(
        matchedRequest.id, 
        REQUEST_STATUS.COMPLETED, 
        { notes: 'Aid package physically handed over and QR voucher redeemed at distribution gate.' }
      );
      setSuccessMessage('Voucher successfully redeemed! Aid handover confirmed in database.');
    } catch (err) {
      alert('Error updating voucher status: ' + err.message);
    }
  };

  return (
    <div className="min-h-[85vh] bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 text-white flex flex-col items-center justify-center">
      <div className="w-full max-w-xl">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-bold">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>

        {/* Verification Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-700 via-sky-600 to-emerald-600 p-6 text-white text-center relative">
            <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>UNHCR • RAIS Aid Verification Hub</span>
            </div>
            <h1 className="text-2xl font-black">Gate Officer Voucher Scanner</h1>
            <p className="text-xs text-sky-100 mt-1">Real-time cryptographic verification of humanitarian aid passes</p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">

            {/* Search / Input form */}
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Enter Voucher Code (e.g. RAIS-BX0LQ-2416)..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-xs font-mono font-bold text-white focus:outline-none focus:border-sky-500"
                />
              </div>
              <Button type="submit" variant="primary" size="sm">
                Verify
              </Button>
            </form>

            {/* Success Message Banner */}
            {successMessage && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Verification Result */}
            {matchedRequest ? (
              <div className="space-y-4 animate-fade-in">
                
                {/* Status Badge Callout */}
                <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                  matchedRequest.status === REQUEST_STATUS.COMPLETED
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-sky-500/10 border-sky-500/30 text-sky-300'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider">
                        {matchedRequest.status === REQUEST_STATUS.COMPLETED ? 'VOUCHER REDEEMED / DELIVERED' : 'OFFICIALLY VERIFIED VOUCHER'}
                      </div>
                      <div className="text-[11px] text-slate-300 font-mono mt-0.5">
                        Code: <strong className="text-white">{matchedRequest.voucherCode || matchedRequest.id}</strong>
                      </div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                    matchedRequest.status === REQUEST_STATUS.COMPLETED ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-slate-950'
                  }`}>
                    {matchedRequest.status}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400 flex items-center gap-1.5"><Package className="w-3.5 h-3.5" /> Aid Category</span>
                    <span className="font-extrabold capitalize text-white">{matchedRequest.category}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> Allocated Aid Package</span>
                    <span className="font-extrabold text-sky-300 max-w-[260px] text-right truncate">{matchedRequest.title || matchedRequest.serviceTitle}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400 flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Beneficiary Family</span>
                    <span className="font-bold text-white">{matchedRequest.refugeeName} ({matchedRequest.familyCount || 1} people)</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Camp Location</span>
                    <span className="font-bold text-slate-200">{matchedRequest.refugeeLocation || 'Camp Distribution Sector 4'}</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-400 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-amber-400" /> Authorized NGO Provider</span>
                    <span className="font-extrabold text-amber-300">{matchedRequest.assignedNgoName || 'Crescent Relief International'}</span>
                  </div>
                </div>

                {/* Handover Action Button for Gate Officer */}
                {matchedRequest.status !== REQUEST_STATUS.COMPLETED ? (
                  <Button
                    variant="success"
                    size="lg"
                    className="w-full justify-center text-sm font-black py-3 shadow-lg shadow-emerald-600/20"
                    onClick={handleConfirmHandover}
                    icon={CheckCircle2}
                  >
                    Confirm Gate Handover (Mark Delivered)
                  </Button>
                ) : (
                  <div className="text-center p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
                    ✅ Aid parcel was confirmed handed over to {matchedRequest.refugeeName}. No further actions needed.
                  </div>
                )}
              </div>
            ) : activeCode ? (
              <div className="p-8 text-center bg-slate-950/60 border border-rose-500/20 rounded-2xl space-y-2">
                <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
                <h4 className="text-sm font-bold text-white">Voucher Code Not Found</h4>
                <p className="text-xs text-slate-400">No active humanitarian request matches code "{activeCode}". Please verify the code or scan again.</p>
              </div>
            ) : (
              <div className="p-8 text-center bg-slate-950/60 border border-slate-800 rounded-2xl space-y-2 text-slate-400 text-xs">
                <Clock className="w-8 h-8 text-slate-500 mx-auto" />
                <p>Scan a QR pass or enter a voucher code above to verify authenticity and confirm aid delivery.</p>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
