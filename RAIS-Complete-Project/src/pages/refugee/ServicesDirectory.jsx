import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, 
  Filter, 
  Utensils, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Clock
} from 'lucide-react';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { SERVICE_CATEGORIES, URGENCY_LEVELS } from '../../utils/constants';

export const ServicesDirectory = () => {
  const { services, submitRequest } = useData();
  const { currentUser, userProfile } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Form State for Request Modal
  const [urgency, setUrgency] = useState(URGENCY_LEVELS.MEDIUM);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  useEffect(() => {
    const catFromUrl = searchParams.get('category');
    if (catFromUrl) setSelectedCategory(catFromUrl);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  const handleOpenRequestModal = (service) => {
    setSelectedService(service);
    setDescription(`Request for assistance under ${service.title}. Immediate aid needed for family.`);
    setRequestModalOpen(true);
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!selectedService) return;

    setSubmitting(true);
    try {
      await submitRequest({
        refugeeId: currentUser?.uid || 'guest-refugee',
        refugeeName: userProfile?.fullName || currentUser?.displayName || 'Registered Refugee',
        refugeeLocation: userProfile?.campLocation || 'Transit Center',
        refugeePhone: userProfile?.phone || '',
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        category: selectedService.category,
        title: `Aid Request: ${selectedService.title}`,
        description,
        urgency,
        assignedNgoId: selectedService.ngoId,
        assignedNgoName: selectedService.ngoName,
        familyCount: userProfile?.familySize || 1
      });

      setRequestModalOpen(false);
      setSuccessModal(true);
    } catch (err) {
      console.error('Failed to submit request:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // Filter services
  const filteredServices = services.filter((srv) => {
    const matchesCategory = selectedCategory === 'all' || srv.category === selectedCategory;
    const matchesSearch = 
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.ngoName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.location?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Essential Aid Catalog
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
            Find & Request Essential Services
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Browse verified humanitarian offerings across Food, Shelter, Healthcare, and Education. Request aid with one click and track progress in real time.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mt-6 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by service name, NGO, location or description..."
              className="w-full text-sm pl-12 pr-4 py-3 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 shadow-xs"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Offerings ({services.length})
            </button>

            {SERVICE_CATEGORIES.map(cat => {
              const count = services.filter(s => s.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.shortName}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Services Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No active aid offerings match your current search query or category filter. Try clearing your filters.
          </p>
          <Button variant="outline" size="sm" onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(srv => (
            <ServiceCard
              key={srv.id}
              service={srv}
              isRefugee={true}
              onRequest={handleOpenRequestModal}
            />
          ))}
        </div>
      )}

      {/* Request Submission Modal */}
      <Modal
        isOpen={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        title="Submit Assistance Request"
      >
        {selectedService && (
          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <div className="bg-brand-50 border border-brand-200 p-3.5 rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-700">Selected Aid Service</span>
              <h4 className="text-sm font-bold text-brand-950 mt-0.5">{selectedService.title}</h4>
              <p className="text-xs text-brand-800 mt-1">Provided by <strong>{selectedService.ngoName}</strong></p>
            </div>

            {/* Urgency Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Urgency Level *</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setUrgency(URGENCY_LEVELS.MEDIUM)}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition ${
                    urgency === URGENCY_LEVELS.MEDIUM
                      ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Medium / Regular
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency(URGENCY_LEVELS.HIGH)}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition ${
                    urgency === URGENCY_LEVELS.HIGH
                      ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  High Priority
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency(URGENCY_LEVELS.CRITICAL)}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition ${
                    urgency === URGENCY_LEVELS.CRITICAL
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Critical / Urgent
                </button>
              </div>
            </div>

            {/* Description / Specific Needs */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Describe your specific family situation / needs *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-brand-500"
                placeholder="Include specific requirements, children ages, or medical conditions..."
                required
              />
            </div>

            {/* Beneficiary Demographics Summary */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Location:</span>
                <strong className="text-slate-800">{userProfile?.campLocation || 'Transit Center'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Family Members Supported:</span>
                <strong className="text-slate-800">{userProfile?.familySize || 1} People</strong>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRequestModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                loading={submitting}
              >
                Submit Aid Request to Cloud
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={successModal}
        onClose={() => setSuccessModal(false)}
        title="Assistance Request Submitted!"
      >
        <div className="text-center space-y-4 py-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your request has been registered in the cloud database and routed to the corresponding NGO provider.
            You can track its status live from your requests page.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSuccessModal(false)}
            >
              Browse More Services
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/refugee/requests')}
            >
              Track My Requests
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
