import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Building2, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  FileText, 
  ArrowRight, 
  AlertCircle, 
  CheckSquare, 
  Square,
  Globe
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { USER_ROLES, SERVICE_CATEGORIES } from '../../utils/constants';

export const RegisterNGO = () => {
  const { register } = useAuth();
  const { refreshData } = useData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    orgName: '',
    registrationNumber: '',
    email: '',
    password: '',
    contactPerson: '',
    phone: '',
    operatingArea: '',
    website: '',
    description: '',
    categories: ['food', 'shelter']
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleCategory = (catId) => {
    setFormData(prev => {
      const exists = prev.categories.includes(catId);
      if (exists) {
        return { ...prev, categories: prev.categories.filter(c => c !== catId) };
      } else {
        return { ...prev, categories: [...prev.categories, catId] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.categories.length === 0) {
      setError('Please select at least one aid service category your organization provides.');
      return;
    }

    setError('');
    setLoading(true);

    const result = await register(
      formData.email,
      formData.password,
      USER_ROLES.NGO,
      {
        orgName: formData.orgName,
        registrationNumber: formData.registrationNumber || `NGO-INT-${Date.now().toString().slice(-5)}`,
        contactPerson: formData.contactPerson,
        phone: formData.phone,
        operatingArea: formData.operatingArea,
        website: formData.website,
        description: formData.description,
        categories: formData.categories,
        isVerified: true
      }
    );

    setLoading(false);

    if (result.success) {
      await refreshData();
      navigate('/ngo/dashboard');
    } else {
      setError(result.error || 'Failed to complete NGO partner registration.');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-amber-600 text-white shadow-md mb-2">
            <Building2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            NGO / Humanitarian Provider Registration
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
            Partner with RAIS to coordinate humanitarian aid, list active services, and triage assistance requests seamlessly.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xl">
          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Organization Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800 border-b border-slate-100 pb-2">
                1. Organization Credentials
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Organization Name *</label>
                  <input
                    type="text"
                    name="orgName"
                    value={formData.orgName}
                    onChange={handleChange}
                    placeholder="e.g. Oasis Humanitarian Aid"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">UN / NGO Registration No. *</label>
                  <input
                    type="text"
                    name="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    placeholder="e.g. NGO-UN-88492"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="contact@organization.org"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                    minLength={6}
                  />
                </div>
              </div>
            </div>

            {/* Aid Service Domains */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800 border-b border-slate-100 pb-2">
                2. Aid Service Sectors Provided *
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SERVICE_CATEGORIES.map(cat => {
                  const isChecked = formData.categories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition ${
                        isChecked
                          ? 'bg-amber-50 border-amber-400 text-amber-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-amber-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className="text-xs">{cat.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Operational Demographics */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800 border-b border-slate-100 pb-2">
                3. Operations & Contact Desk
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lead Contact Person *</label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="e.g. Elena Rodriguez"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Hotline / Contact Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 555 019 2834"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Operating Region / Camps Served *</label>
                  <input
                    type="text"
                    name="operatingArea"
                    value={formData.operatingArea}
                    onChange={handleChange}
                    placeholder="e.g. Zaatari Camp, Kakuma Transit Hub, Urban Centers"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Brief Humanitarian Mission</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Describe your organization's aid delivery capacity..."
                    className="w-full text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="warning"
              size="lg"
              fullWidth
              loading={loading}
              icon={ArrowRight}
            >
              Register NGO Organization & Open Portal
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-amber-600 hover:text-amber-800 underline">
              Sign In here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
