import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  PlusCircle, 
  HelpCircle, 
  MapPin, 
  Users, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  HeartHandshake 
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SERVICE_CATEGORIES, URGENCY_LEVELS } from '../../utils/constants';

export const RequestAssistance = () => {
  const { currentUser, userProfile } = useAuth();
  const { services, submitRequest } = useData();
  const navigate = useNavigate();

  const [category, setCategory] = useState('food');
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState(URGENCY_LEVELS.MEDIUM);
  const [familyCount, setFamilyCount] = useState(userProfile?.familySize || 1);
  const [location, setLocation] = useState(userProfile?.campLocation || '');
  const [submitting, setSubmitting] = useState(false);

  // Available services in chosen category
  const availableCategoryServices = services.filter(s => s.category === category && s.status === 'active');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const matchedService = services.find(s => s.id === selectedServiceId);

    try {
      await submitRequest({
        refugeeId: currentUser?.uid || 'demo-refugee',
        refugeeName: userProfile?.fullName || currentUser?.displayName || 'Registered Refugee',
        refugeeLocation: location || userProfile?.campLocation || 'Transit Center',
        refugeePhone: userProfile?.phone || '',
        serviceId: selectedServiceId || null,
        serviceTitle: matchedService?.title || `General ${category.toUpperCase()} Assistance`,
        category,
        title: title || `Aid Request: ${category.toUpperCase()}`,
        description,
        urgency,
        assignedNgoId: matchedService?.ngoId || null,
        assignedNgoName: matchedService?.ngoName || null,
        familyCount: Number(familyCount) || 1
      });

      navigate('/refugee/requests');
    } catch (err) {
      console.error('Error submitting request:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-brand-600 text-white rounded-2xl shadow-sm">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Request Humanitarian Assistance</h1>
            <p className="text-xs text-slate-500">Submit an aid request for food, shelter, medical care, or schooling</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Aid Category Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">1. Select Aid Category *</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SERVICE_CATEGORIES.slice(0, 4).map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setSelectedServiceId('');
                  }}
                  className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition ${
                    category === cat.id
                      ? 'bg-brand-50 border-brand-500 text-brand-900 ring-2 ring-brand-200'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-bold">{cat.name}</span>
                  <span className="text-[10px] text-slate-400 mt-1">{cat.shortName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Specific Service (Optional) */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              2. Link to a Specific NGO Service Offering (Optional)
            </label>
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-brand-500"
            >
              <option value="">-- General Category Request (Open to Any NGO) --</option>
              {availableCategoryServices.map(srv => (
                <option key={srv.id} value={srv.id}>
                  {srv.title} ({srv.ngoName})
                </option>
              ))}
            </select>
          </div>

          {/* Title & Description */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Request Title / Summary *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Monthly dry food ration for family of 4"
                className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 px-3.5 py-2.5 focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Description & Urgent Needs *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Provide details about your family's situation, children ages, dietary constraints, or medical conditions..."
                className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 p-3.5 focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>
          </div>

          {/* Urgency & Demographics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Urgency Priority *</label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-brand-500"
              >
                <option value={URGENCY_LEVELS.LOW}>Low / Routine Need</option>
                <option value={URGENCY_LEVELS.MEDIUM}>Medium / Standard Priority</option>
                <option value={URGENCY_LEVELS.HIGH}>High Priority</option>
                <option value={URGENCY_LEVELS.CRITICAL}>Critical / Life-Safety</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Beneficiaries Count *</label>
              <input
                type="number"
                min="1"
                max="25"
                value={familyCount}
                onChange={(e) => setFamilyCount(e.target.value)}
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Camp Location *</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Sector 4, Block B"
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('/refugee/dashboard')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={submitting}
              icon={ArrowRight}
            >
              Submit Aid Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
