import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Users, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  Globe, 
  FileText, 
  ArrowRight, 
  AlertCircle, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { USER_ROLES, VERIFICATION_STATUS } from '../../utils/constants';

export const RegisterRefugee = () => {
  const { register } = useAuth();
  const { refreshData } = useData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    nationality: '',
    campLocation: '',
    familySize: '1',
    idType: 'UNHCR Registration Certificate',
    idNumber: '',
    documentUrl: '',
    medicalNeeds: '',
    skills: '',
    preferredLanguage: 'English'
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register(
      formData.email,
      formData.password,
      USER_ROLES.REFUGEE,
      {
        fullName: formData.fullName,
        phone: formData.phone,
        nationality: formData.nationality,
        campLocation: formData.campLocation,
        familySize: Number(formData.familySize) || 1,
        idType: formData.idType,
        idNumber: formData.idNumber || `UNHCR-REG-${Date.now().toString().slice(-6)}`,
        documentUrl: formData.documentUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
        medicalNeeds: formData.medicalNeeds,
        skills: formData.skills,
        preferredLanguage: formData.preferredLanguage,
        verificationStatus: VERIFICATION_STATUS.PENDING,
        verificationNotes: 'New registration submitted. Awaiting administrative review.'
      }
    );

    setLoading(false);

    if (result.success) {
      await refreshData();
      navigate('/refugee/dashboard');
    } else {
      setError(result.error || 'Failed to complete registration.');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-brand-600 text-white shadow-md mb-2">
            <Users className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Refugee Assistance Registration
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
            Create your protected digital profile to access emergency aid, food rations, shelter kits, healthcare, and education.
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
            {/* Account Credentials */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-700 border-b border-slate-100 pb-2">
                1. Account Credentials
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Full Legal Name"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="refugee@example.com"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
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
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                    minLength={6}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone / WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+962 79 123 4567"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
            </div>

            {/* Displacement & Family Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-700 border-b border-slate-100 pb-2">
                2. Location & Family Demographics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nationality *</label>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    placeholder="e.g. Syrian / Sudanese / Afghan"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Camp / Current Location *</label>
                  <input
                    type="text"
                    name="campLocation"
                    value={formData.campLocation}
                    onChange={handleChange}
                    placeholder="e.g. Zaatari Sector 4 / Transit Hub"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Family Members Count *</label>
                  <input
                    type="number"
                    name="familySize"
                    min="1"
                    max="25"
                    value={formData.familySize}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Identification & Verification Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-700 border-b border-slate-100 pb-2">
                3. Identification & Verification (For Status Review)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Identification Document Type *</label>
                  <select
                    name="idType"
                    value={formData.idType}
                    onChange={handleChange}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 bg-white"
                  >
                    <option value="UNHCR Registration Certificate">UNHCR Registration Certificate</option>
                    <option value="National Passport / Emergency Travel Doc">National Passport / Emergency Travel Doc</option>
                    <option value="National Identity Card / Tazkira">National Identity Card / Tazkira</option>
                    <option value="Camp Authority Intake Slip">Camp Authority Intake Slip</option>
                    <option value="Temporary Border Registration">Temporary Border Registration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Document / Case Number *</label>
                  <input
                    type="text"
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleChange}
                    placeholder="e.g. UNHCR-JOR-2024-98421"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Proof Image URL (Optional during demo)
                </label>
                <input
                  type="url"
                  name="documentUrl"
                  value={formData.documentUrl}
                  onChange={handleChange}
                  placeholder="https://... (defaults to sample official document if empty)"
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Your submitted identification will be reviewed by UNHCR/Admin coordinators to approve full verification.
                </span>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              icon={ShieldCheck}
            >
              Complete Registration & Submit for Verification
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-brand-600 hover:text-brand-800 underline">
              Sign In here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
