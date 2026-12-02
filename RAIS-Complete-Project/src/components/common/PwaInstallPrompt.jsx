import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X, CheckCircle2, Shield, Share2 } from 'lucide-react';
import { Button } from './Button';

export const PwaInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already in standalone app mode
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
      setIsInstalled(true);
      return;
    }

    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    // Listen for beforeinstallprompt (Android / Chrome / Edge / Windows)
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Show banner on mobile/tablet after 2 seconds if not installed
    const timer = setTimeout(() => {
      if (!isInstalled) {
        setShowBanner(true);
      }
    }, 2000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, [isInstalled]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`[RAIS PWA] User install choice: ${outcome}`);
      setDeferredPrompt(null);
      setShowBanner(false);
    }
  };

  if (isInstalled || !showBanner) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-6 right-4 left-4 sm:left-auto sm:max-w-md z-50 animate-fade-in">
      <div className="bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 text-white rounded-3xl p-4 sm:p-5 shadow-2xl border border-brand-500/30 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-brand-600 flex items-center justify-center text-white shrink-0 shadow-md">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">Mobile App Ready</span>
              <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.2 rounded font-black">PWA</span>
            </div>
            <h4 className="text-sm font-bold text-white">Install RAIS on Your Device</h4>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Add to your phone home screen or PC desktop for instant offline access and full-screen app experience.
            </p>

            <div className="mt-3 flex items-center gap-2">
              {deferredPrompt ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleInstallClick}
                  icon={Download}
                >
                  Install App Now
                </Button>
              ) : isIOS ? (
                <div className="text-[11px] text-amber-300 bg-white/10 px-2.5 py-1 rounded-xl flex items-center gap-1.5 border border-white/10">
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Tap <strong>Share</strong>, then select <strong>'Add to Home Screen'</strong></span>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => alert("To install on PC/Android: Click the install icon (⬇️) in your browser's address bar or browser menu > 'Install RAIS'")}
                  icon={Download}
                >
                  How to Install
                </Button>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowBanner(false)}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition"
          aria-label="Close install prompt"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
