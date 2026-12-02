import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Info, 
  Utensils, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle2,
  Footprints,
  Compass
} from 'lucide-react';

export const AidMap = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedStation, setSelectedStation] = useState(null);
  const [showRoutes, setShowRoutes] = useState(true);

  // User's current location pin (e.g. Registered Family Tent in Sector 4)
  const userLocation = {
    x: '15%',
    y: '25%',
    name: 'Your Tent (Sector 4, Block B)'
  };

  const stations = [
    {
      id: 'st-1',
      name: 'Central Food Distribution Gate 2',
      category: 'food',
      coords: { x: '28%', y: '38%' },
      ngo: 'Crescent Relief International',
      hours: '08:00 - 15:00 Daily',
      status: 'Open Today',
      distance: '380 meters',
      walkTime: '5 mins',
      routeDesc: 'Follow Main Boulevard past Water Point 3 to Gate 2',
      description: 'Monthly ration baskets, flour, cooking oil, rice, and child nutritional milk distribution.'
    },
    {
      id: 'st-2',
      name: 'Emergency Shelter Transit Depot',
      category: 'shelter',
      coords: { x: '58%', y: '25%' },
      ngo: 'ShelterFirst International',
      hours: '09:00 - 18:00 Daily',
      status: 'Open Today',
      distance: '620 meters',
      walkTime: '8 mins',
      routeDesc: 'Head East along Northern Perimeter Road to Warehouse Gate B',
      description: 'Thermal winterization tarpaulins, plastic ground mats, and family emergency transit bedding.'
    },
    {
      id: 'st-3',
      name: 'Red Crescent Mobile Health Clinic',
      category: 'healthcare',
      coords: { x: '42%', y: '65%' },
      ngo: 'Red Crescent Medical Unit',
      hours: '24/7 Emergency Triage',
      status: '24/7 Active',
      distance: '450 meters',
      walkTime: '6 mins',
      routeDesc: 'Walk South through Central Crossroads into Medical Sector Delta',
      description: 'Primary medical consultations, pediatric vaccines, maternal healthcare, and pharmacy dispensary.'
    },
    {
      id: 'st-4',
      name: 'Youth Bridge Learning Lab (Hub 2)',
      category: 'education',
      coords: { x: '75%', y: '50%' },
      ngo: 'Horizon Education & Hope',
      hours: '10:00 - 16:00 Mon-Fri',
      status: 'Active Class Sessions',
      distance: '780 meters',
      walkTime: '11 mins',
      routeDesc: 'Follow Solar-lit path East past Community Center to Zone B tent',
      description: 'Accelerated literacy classes, language integration, digital skills training, and school kits.'
    },
    {
      id: 'st-5',
      name: 'Emergency Crisis Intake Office',
      category: 'emergency',
      coords: { x: '18%', y: '72%' },
      ngo: 'UNHCR Rapid Triage',
      hours: '24/7 On-Call',
      status: 'Immediate Response',
      distance: '320 meters',
      walkTime: '4 mins',
      routeDesc: 'Head Southwest directly toward Main Camp Security Post',
      description: 'New family arrival intake, rapid vulnerability evaluation, and emergency shelter allocation.'
    }
  ];

  const filteredStations = activeCategory === 'all' 
    ? stations 
    : stations.filter(s => s.category === activeCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'food': return <Utensils className="w-4 h-4 text-amber-500" />;
      case 'shelter': return <Home className="w-4 h-4 text-blue-500" />;
      case 'healthcare': return <HeartPulse className="w-4 h-4 text-emerald-500" />;
      case 'education': return <GraduationCap className="w-4 h-4 text-purple-500" />;
      default: return <AlertTriangle className="w-4 h-4 text-rose-500" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
      
      {/* Map Control Header */}
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-black uppercase tracking-wider mb-2 border border-blue-200">
            <Navigation className="w-3.5 h-3.5 text-blue-600" />
            <span>Interactive Humanitarian Camp Map</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">Relief Hubs & Aid Distribution Stations</h3>
          <p className="text-xs text-slate-500 mt-0.5">Locate nearby food pickup gates, medical triage centers, and walking routes.</p>
        </div>

        {/* Action Controls & Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Walking Route Toggle Button */}
          <button
            onClick={() => setShowRoutes(!showRoutes)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
              showRoutes 
                ? 'bg-sky-50 text-sky-700 border-sky-300 shadow-xs' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Footprints className="w-3.5 h-3.5 text-sky-600" />
            <span>{showRoutes ? 'Walking Routes: Active' : 'Show Walking Routes'}</span>
          </button>

          {['all', 'food', 'shelter', 'healthcare', 'education', 'emergency'].map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedStation(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Simulated Map Canvas */}
      <div className="relative bg-slate-950 min-h-[420px] sm:min-h-[460px] overflow-hidden flex items-center justify-center p-6 select-none">
        
        {/* Background Grid & Contour Map Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Sector Overlay Labels */}
        <div className="absolute top-8 left-8 text-[11px] font-black text-slate-500 uppercase tracking-widest pointer-events-none">
          Sector Alpha (Main Camp Gate)
        </div>
        <div className="absolute bottom-8 right-8 text-[11px] font-black text-slate-500 uppercase tracking-widest pointer-events-none">
          Sector Delta (Transit & Medical)
        </div>

        {/* SVG Route Pathways Overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {/* Static Camp Road Networks (Camp Secondary Pathways) */}
          <path
            d="M 150 115 Q 280 180 350 250 T 580 115"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="opacity-40"
          />
          <path
            d="M 350 250 Q 420 300 420 380 T 750 230"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="opacity-40"
          />
          <path
            d="M 150 115 Q 180 250 180 330"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="opacity-40"
          />

          {/* Dynamic Active Walking Route (Connecting User Tent to Selected Station) */}
          {showRoutes && selectedStation && (
            <g className="animate-fade-in">
              {/* Highlight Glow Underline */}
              <line
                x1={userLocation.x}
                y1={userLocation.y}
                x2={selectedStation.coords.x}
                y2={selectedStation.coords.y}
                stroke="#0284c7"
                strokeWidth="6"
                strokeOpacity="0.3"
                strokeLinecap="round"
              />
              {/* Animated Dashed Route Line */}
              <line
                x1={userLocation.x}
                y1={userLocation.y}
                x2={selectedStation.coords.x}
                y2={selectedStation.coords.y}
                stroke="url(#routeGradient)"
                strokeWidth="3"
                strokeDasharray="8 6"
                strokeLinecap="round"
                className="animate-pulse"
              />
            </g>
          )}
        </svg>

        {/* User Location Pin ("You Are Here") */}
        <div
          style={{ left: userLocation.x, top: userLocation.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
          title={userLocation.name}
        >
          <span className="animate-ping absolute -inset-2 rounded-full bg-sky-400 opacity-75 pointer-events-none" />
          <div className="relative p-2.5 rounded-2xl bg-sky-600 text-white shadow-2xl border-2 border-white ring-4 ring-sky-500/30">
            <Compass className="w-4 h-4 text-white animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 -top-8 pointer-events-none whitespace-nowrap bg-sky-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-lg border border-sky-400">
            📍 You Are Here
          </div>
        </div>

        {/* Map Station Pins */}
        {filteredStations.map(station => {
          const isSelected = selectedStation?.id === station.id;
          return (
            <div
              key={station.id}
              style={{ left: station.coords.x, top: station.coords.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedStation(station)}
            >
              {/* Pulse Ring */}
              <span className={`animate-ping absolute -inset-2 rounded-full opacity-60 pointer-events-none ${
                station.category === 'food' ? 'bg-amber-400' :
                station.category === 'shelter' ? 'bg-blue-400' :
                station.category === 'healthcare' ? 'bg-emerald-400' :
                station.category === 'education' ? 'bg-purple-400' : 'bg-rose-400'
              }`} />
              
              {/* Pin Icon Bubble */}
              <div className={`relative p-2.5 rounded-2xl shadow-xl border-2 transition-transform transform group-hover:scale-125 ${
                isSelected 
                  ? 'bg-white border-white scale-125 ring-4 ring-sky-400/50' 
                  : 'bg-slate-900 border-slate-700 text-white'
              }`}>
                {getCategoryIcon(station.category)}
              </div>

              {/* Station Label Tooltip */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 pointer-events-none whitespace-nowrap bg-slate-900/90 text-white text-[10px] font-bold px-2 py-1 rounded-md border border-slate-700 shadow-md">
                {station.name.split(' ')[0]} {station.name.split(' ')[1]}
              </div>
            </div>
          );
        })}

        {/* Selected Station Pop-over Card with Navigation Route Info */}
        {selectedStation && (
          <div className="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-5 sm:w-84 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-slate-200 z-30 animate-fade-in text-slate-900">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-slate-100">{getCategoryIcon(selectedStation.category)}</span>
                <span className="text-xs font-black capitalize text-slate-800">{selectedStation.category} Station</span>
              </div>
              <button 
                onClick={() => setSelectedStation(null)} 
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>
            
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">{selectedStation.name}</h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{selectedStation.description}</p>
            
            {/* Live Walking Route Navigation Banner */}
            <div className="mt-3 p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-sky-800 tracking-wider flex items-center gap-1">
                  <Footprints className="w-3.5 h-3.5 text-sky-600" /> Walking Route Active
                </span>
                <span className="text-[10px] font-bold bg-sky-600 text-white px-2 py-0.5 rounded-md">
                  {selectedStation.distance}
                </span>
              </div>
              <div className="text-xs font-black text-slate-900 mt-1">
                ⏱️ Estimated Time: ~{selectedStation.walkTime}
              </div>
              <p className="text-[10px] text-slate-600 mt-0.5 font-medium">
                {selectedStation.routeDesc}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-200/80 grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-semibold">
              <div>Provider: <strong className="text-slate-800 block truncate">{selectedStation.ngo}</strong></div>
              <div>Operating: <strong className="text-emerald-700 block">{selectedStation.hours}</strong></div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Route Legend Bar */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-bold text-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Your Tent
          </span>
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="w-4 h-0.5 bg-slate-400 border-b border-dashed border-slate-400" /> Camp Pathway
          </span>
          <span className="flex items-center gap-1.5 text-sky-700 font-bold">
            <span className="w-4 h-0.5 bg-sky-500" /> Active Walking Route
          </span>
        </div>
        <div className="text-[11px] text-slate-500 font-medium">
          💡 Click any station pin above to calculate walking time and draw the direct path.
        </div>
      </div>

    </div>
  );
};
