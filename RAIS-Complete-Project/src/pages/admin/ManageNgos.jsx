import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { 
  Building2, 
  Search, 
  CheckCircle2, 
  ShieldAlert, 
  Layers, 
  Phone, 
  Globe, 
  MapPin, 
  Users 
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const ManageNgos = () => {
  const { ngos, services } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNgos = ngos.filter(ngo => 
    ngo.orgName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ngo.contactPerson?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ngo.operatingArea?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ngo.registrationNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            NGO Oversight & Accreditation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Humanitarian Service Provider Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Audit registered non-governmental organizations, monitor aid capacity, and inspect service coverage.
          </p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search NGO or region..."
            className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 bg-white"
          />
        </div>
      </div>

      {/* NGOs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNgos.map(ngo => {
          const ngoServices = services.filter(s => s.ngoId === ngo.uid || s.ngoName === ngo.orgName);

          return (
            <div key={ngo.uid} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Accredited Partner
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">{ngo.orgName}</h3>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">Reg: {ngo.registrationNumber}</p>

                <p className="text-xs text-slate-600 line-clamp-3 mt-3">{ngo.description || 'Humanitarian aid provider.'}</p>

                {/* Details */}
                <div className="mt-4 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span><strong>Contact:</strong> {ngo.contactPerson}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{ngo.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{ngo.operatingArea}</span>
                  </div>
                </div>

                {/* Active Categories */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {ngo.categories?.map(cat => (
                    <span key={cat} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold">{ngoServices.length} Active Services</span>
                <span className="text-emerald-700 font-bold">Good Standing</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
