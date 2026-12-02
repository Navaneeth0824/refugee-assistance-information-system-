import React, { useState, useEffect } from 'react';
import { Cloud, Wifi, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

export const CloudStatusIndicator = () => {
  const [status, setStatus] = useState({ online: true, checking: true });

  useEffect(() => {
    let isMounted = true;
    const checkConnection = async () => {
      const health = await api.checkHealth();
      if (isMounted) {
        setStatus({ online: health.online, checking: false });
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors bg-slate-900/80 backdrop-blur-md border-slate-700 text-slate-300">
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${status.online ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
        <span className={`relative inline-flex rounded-full h-2 w-2 ${status.online ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
      </span>
      <Cloud className="w-3.5 h-3.5 text-sky-400" />
      <span className="hidden sm:inline">
        {status.online ? 'Cloud Engine: Connected' : 'Local Cache Active'}
      </span>
    </div>
  );
};
