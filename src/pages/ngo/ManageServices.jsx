import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  PlusCircle, 
  Layers, 
  Edit3, 
  Power, 
  MapPin, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Building2 
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { SERVICE_CATEGORIES } from '../../utils/constants';

export const ManageServices = () => {
  const { currentUser, userProfile } = useAuth();
  const { services, createService, updateService } = useData();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'food',
    description: '',
    location: '',
    capacity: '',
    eligibility: '',
    contactInfo: ''
  });

  const myServices = services.filter(s => s.ngoId === currentUser?.uid || s.ngoName === userProfile?.orgName);

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({
      title: '',
      category: userProfile?.categories?.[0] || 'food',
      description: '',
      location: userProfile?.operatingArea || '',
      capacity: '100 Units / Week',
      eligibility: 'Registered refugee families',
      contactInfo: `Desk hotline: ${userProfile?.phone || ''}`
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      category: service.category,
      description: service.description,
      location: service.location,
      capacity: service.capacity,
      eligibility: service.eligibility,
      contactInfo: service.contactInfo
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (service) => {
    const nextStatus = service.status === 'active' ? 'paused' : 'active';
    await updateService(service.id, { status: nextStatus });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingService) {
        await updateService(editingService.id, {
          ...formData
        });
      } else {
        await createService({
          ngoId: currentUser?.uid || 'demo-ngo',
          ngoName: userProfile?.orgName || currentUser?.displayName || 'Humanitarian NGO',
          ...formData
        });
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Failed to save service:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Aid Catalog Control
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            Manage NGO Aid Services
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Create, update, and manage the availability of essential aid programs offered by {userProfile?.orgName}.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={handleOpenCreate}
          icon={PlusCircle}
        >
          Add New Aid Service
        </Button>
      </div>

      {/* Services Grid */}
      {myServices.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <Layers className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Services Listed Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Publish your first humanitarian aid program (food distribution, emergency shelter, clinic appointments, or language classes).
          </p>
          <Button variant="primary" size="sm" onClick={handleOpenCreate} icon={PlusCircle}>
            Create First Service
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myServices.map(srv => (
            <div key={srv.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden">
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-50 text-brand-700 px-2.5 py-0.5 rounded-full border border-brand-200">
                    {srv.category}
                  </span>
                  <button
                    onClick={() => handleToggleStatus(srv)}
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 transition ${
                      srv.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <Power className="w-3 h-3" />
                    {srv.status === 'active' ? 'Active' : 'Paused'}
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">{srv.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-3 mt-2">{srv.description}</p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span><strong>Location:</strong> {srv.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span><strong>Capacity:</strong> {srv.capacity}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">ID: {srv.id}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEdit(srv)}
                  icon={Edit3}
                >
                  Edit Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Service Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Aid Service Offering' : 'Publish New Aid Service Offering'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Service Program Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Weekly Supplementary Baby Nutrition Kits"
              className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-amber-500"
              >
                {SERVICE_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Distribution Capacity *</label>
              <input
                type="text"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                placeholder="e.g. 150 Families / Week"
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description & Package Details *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="List items, medical supplies, rations, or class syllabus included..."
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Distribution Point *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Sector 4 Distribution Tent"
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Eligibility Criteria</label>
              <input
                type="text"
                value={formData.eligibility}
                onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                placeholder="e.g. Families with children under 5"
                className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={saving}
            >
              {editingService ? 'Save Changes' : 'Publish Service to Platform'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
