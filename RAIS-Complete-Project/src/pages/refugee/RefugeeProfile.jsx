import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { firestoreService } from '../../services/firestoreService';
import { 
  User, 
  ShieldCheck, 
  Clock, 
  XCircle, 
  FileText, 
  ExternalLink, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Upload, 
  MapPin, 
  Users, 
  Globe 
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { VERIFICATION_STATUS } from '../../utils/constants';
import { getVerificationBadge, formatDate } from '../../utils/statusHelpers';

export const RefugeeProfile = () => {
  const { currentUser, userProfile, refreshProfile } = useAuth();
  const { refreshData } = useData();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    nationality: '',
    campLocation: '',
    familySize: 1,
    idType: 'UNHCR Registration Certificate',
    idNumber: '',
    documentUrl: '',
    medicalNeeds: '',
    skills: '',
    preferredLanguage: 'English'
  });

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (userProfile) {
      setFormData({
        fullName: userProfile.fullName || '',
        phone: userProfile.phone || '',
        nationality: userProfile.nationality || '',
        campLocation: userProfile.campLocation || '',
        familySize: userProfile.familySize || 1,
        idType: userProfile.idType || 'UNHCR Registration Certificate',
        idNumber: userProfile.idNumber || '',
        documentUrl: userProfile.documentUrl || '',
        medicalNeeds: userProfile.medicalNeeds || '',
        skills: userProfile.skills || '',
        preferredLanguage: userProfile.preferredLanguage || 'English'
      });
    }
  }, [userProfile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await firestoreService.updateRefugeeProfile(currentUser.uid, {
        ...formData,
        familySize: Number(formData.familySize) || 1
      });

      await refreshProfile();
      await refreshData();
      setSuccessMsg('Profile and identification details successfully updated!');
    } catch (err) {
      setErrorMsg('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleResubmitVerification = async () => {
    setSaving(true);
    try {
      await firestoreService.updateRefugeeProfile(currentUser.uid, {
        ...formData,
        verificationStatus: VERIFICATION_STATUS.PENDING,
        verificationNotes: 'Re-submitted updated ID documents for administrative verification.'
      });

      await refreshProfile();
      await refreshData();
      setSuccessMsg('Identification re-submitted for verification review!');
    } catch (err) {
      setErrorMsg('Failed to submit for verification.');
    } finally {
      setSaving(false);
    }
  };

  const vBadge = getVerificationBadge(userProfile?.verificationStatus);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
            {userProfile?.fullName ? userProfile.fullName.charAt(0).toUpperCase() : 'R'}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{userProfile?.fullName || 'Refugee Profile'}</h1>
            <p className="text-xs text-slate-500">{currentUser?.email} • ID: {currentUser?.uid}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${vBadge.bgColor}`}>
            {vBadge.icon}
            {vBadge.label}
          </span>
        </div>
      </div>

      {/* Messages */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Verification Status Feedback Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">UNHCR Digital Registry & Verification</span>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1">Official Verification Center</h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${vBadge.bgColor}`}>
            {vBadge.label}
          </span>
        </div>

        <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700 space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-300">
            <span>Submitted ID Document:</span>
            <span className="font-bold text-white">{userProfile?.idType || 'UNHCR Certificate'}</span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span>Registration / Case Code:</span>
            <span className="font-mono font-bold text-sky-300">{userProfile?.idNumber || 'PENDING'}</span>
          </div>
          {userProfile?.verifiedAt && (
            <div className="flex items-center justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-700">
              <span>Reviewed on: {formatDate(userProfile.verifiedAt)}</span>
              <span>Reviewer: {userProfile.verifiedBy || 'UNHCR Admin'}</span>
            </div>
          )}
        </div>

        {userProfile?.verificationNotes && (
          <div className="mt-4 p-3 bg-white/10 rounded-xl text-xs text-slate-200 border border-white/10">
            <strong className="block text-sky-200 mb-0.5">Administrative Notes:</strong>
            {userProfile.verificationNotes}
          </div>
        )}

        {userProfile?.verificationStatus === VERIFICATION_STATUS.REJECTED && (
          <div className="mt-4">
            <Button
              variant="warning"
              size="sm"
              onClick={handleResubmitVerification}
              loading={saving}
            >
              Re-submit For Admin Verification
            </Button>
          </div>
        )}
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleProfileSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <User className="w-5 h-5 text-brand-600" /> Personal & Demographic Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone / WhatsApp</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nationality *</label>
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Camp / Location *</label>
            <input
              type="text"
              name="campLocation"
              value={formData.campLocation}
              onChange={handleChange}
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
              max="30"
              value={formData.familySize}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Language(s)</label>
            <input
              type="text"
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        {/* Identity Verification Details */}
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 pt-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-600" /> Submitted Identification Proof
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">ID Document Type</label>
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
            <label className="block text-xs font-semibold text-slate-700 mb-1">ID / Case Reference Number *</label>
            <input
              type="text"
              name="idNumber"
              value={formData.idNumber}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 font-mono"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Document Attachment Proof URL</label>
            <input
              type="url"
              name="documentUrl"
              value={formData.documentUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        {/* Additional Needs & Skills */}
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 pt-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-brand-600" /> Vulnerabilities & Livelihood Skills
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Chronic Medical Needs / Disabilities</label>
            <input
              type="text"
              name="medicalNeeds"
              value={formData.medicalNeeds}
              onChange={handleChange}
              placeholder="e.g. Asthma, Diabetes, Infant Care..."
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Vocational Skills / Experience</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. Carpentry, Teaching, Plumbing..."
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        <div className="pt-4 flex items-center justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={saving}
            icon={Save}
          >
            Save Profile & Update Cloud Data
          </Button>
        </div>
      </form>
    </div>
  );
};
