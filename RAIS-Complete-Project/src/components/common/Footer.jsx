import React from 'react';
import { Shield, Heart, Globe, Scale, ExternalLink, Mail, Phone, Lock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { firestoreService } from '../../services/firestoreService';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-20 lg:pb-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl px-3 py-1.5 shadow-sm inline-flex items-center">
                <img 
                  src="/logo.png" 
                  alt="RAIS - Refugee Assistance Information System (SDG 10)" 
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              A modern digital infrastructure and humanitarian information platform connecting displaced communities with verified aid providers, food security, shelter kits, emergency healthcare, and educational programs.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-2 bg-red-950/80 text-red-300 text-xs font-bold px-3 py-1.5 rounded-full border border-red-800/60 shadow-xs">
                <Scale className="w-3.5 h-3.5 text-red-400" />
                UN SDG 10: Reduced Inequalities
              </span>
            </div>

            <p className="text-slate-400 text-xs font-medium italic pt-1">
              "Technology for dignity, access, and reduced inequalities."
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-300 hover:text-white transition">
                  About RAIS & Workflow
                </a>
              </li>
              <li>
                <Link to="/register/refugee" className="text-slate-300 hover:text-white transition">
                  Refugee Assistance Portal
                </Link>
              </li>
              <li>
                <Link to="/register/ngo" className="text-slate-300 hover:text-white transition">
                  NGO Partners & Registration
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-300 hover:text-white transition">
                  System Administration Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Assistance Programs */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">Humanitarian Sectors</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>Food & Nutrition Security</span>
              </li>
              <li className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <span>Shelter & Winterization Kits</span>
              </li>
              <li className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span>Healthcare & Field Clinics</span>
              </li>
              <li className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                <span>Bridge Schooling & Skills</span>
              </li>
              <li className="text-slate-300 hover:text-white transition flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                <span>Emergency Disaster Triage</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform & Compliance */}
          <div className="space-y-3">
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider">Technology & Trust</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Google Cloud Firestore DB</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Mobile PWA Offline Caching</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Verified Identity Triage</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Role-Based Privacy Access</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Cross-Device Data Backup & Sharing Toolbar */}
        <div className="my-8 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Lock className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">Sharing Project Files with Friends?</span>
              <span className="text-slate-400">Export registered accounts to JSON or import a shared data backup on any device.</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                const dataStr = firestoreService.exportSystemData();
                if (dataStr) {
                  const blob = new Blob([dataStr], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'rais_shared_data.json';
                  a.click();
                  URL.revokeObjectURL(url);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold transition flex items-center gap-1.5"
            >
              <span>📥 Export Shared Data (JSON)</span>
            </button>
            <label className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold cursor-pointer transition flex items-center gap-1.5">
              <span>📤 Import Shared Data</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const success = firestoreService.importSystemData(event.target?.result);
                      if (success) {
                        alert('System data imported successfully! Accounts and records are now restored on this device.');
                        window.location.reload();
                      } else {
                        alert('Failed to parse data file. Please ensure it is a valid RAIS JSON backup.');
                      }
                    };
                    reader.readAsText(file);
                  }
                }}
              />
            </label>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} RAIS - Refugee Assistance Information System. All Rights Reserved.</p>
          
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <span className="hover:text-slate-200 transition cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-200 transition cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-200 transition cursor-pointer">Contact Humanitarian Desk</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
