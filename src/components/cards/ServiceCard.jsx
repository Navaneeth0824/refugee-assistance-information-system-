import React from 'react';
import { 
  Utensils, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  ShieldAlert, 
  MapPin, 
  Users, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Info,
  Building2
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../utils/constants';
import { Button } from '../common/Button';

export const ServiceCard = ({ service, onRequest, onEdit, isNgoOwner = false, isRefugee = true }) => {
  const getCategoryMeta = (catId) => {
    const cat = SERVICE_CATEGORIES.find(c => c.id === catId);
    if (!cat) {
      return {
        name: 'General Service',
        icon: Info,
        badgeColor: 'bg-slate-100 text-slate-800 border-slate-200'
      };
    }
    const icons = {
      food: Utensils,
      shelter: Home,
      healthcare: HeartPulse,
      education: GraduationCap,
      emergency: ShieldAlert
    };
    return {
      ...cat,
      icon: icons[catId] || Info
    };
  };

  const catMeta = getCategoryMeta(service.category);
  const CategoryIcon = catMeta.icon;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition duration-200 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Header Ribbon */}
        <div className="p-5 pb-3">
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${catMeta.badgeColor}`}>
              <CategoryIcon className="w-3.5 h-3.5" />
              {catMeta.name}
            </span>

            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
              service.status === 'active' 
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              {service.status === 'active' ? 'Active Offering' : 'Paused'}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-2">
            {service.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-brand-700 font-semibold mt-1.5">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span>{service.ngoName}</span>
          </div>
        </div>

        {/* Description */}
        <div className="px-5 py-2">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
            {service.description}
          </p>

          {/* Details List */}
          <div className="mt-4 space-y-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span><strong className="text-slate-700">Location:</strong> {service.location || 'Camp Hub'}</span>
            </div>
            <div className="flex items-start gap-2">
              <Users className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span><strong className="text-slate-700">Capacity:</strong> {service.capacity || 'Open availability'}</span>
            </div>
            {service.eligibility && (
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong className="text-slate-700">Eligibility:</strong> {service.eligibility}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 pt-3 border-t border-slate-100 bg-slate-50/50 mt-3">
        {isNgoOwner ? (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onEdit && onEdit(service)}
          >
            Edit Offering
          </Button>
        ) : isRefugee ? (
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={() => onRequest && onRequest(service)}
            icon={ArrowRight}
          >
            Request This Aid
          </Button>
        ) : null}
      </div>
    </div>
  );
};
