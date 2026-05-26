import { useState, useEffect } from 'react';
import { Search, MapPin, Clock, Calendar, CheckSquare, Sparkles } from 'lucide-react';
import { CITIES_LIST, COMPONENT_THEME } from '../data';
import { City } from '../types';

interface NavbarProps {
  selectedCity: City;
  onCityChange: (city: City) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenBot: () => void;
}

export default function Navbar({
  selectedCity,
  onCityChange,
  searchQuery,
  onSearchChange,
  onOpenBot
}: NavbarProps) {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format Peruvian time
      const timeStr = now.toLocaleTimeString('es-PE', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      const dateStr = now.toLocaleDateString('es-PE', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      });
      setCurrentTime(timeStr);
      setCurrentDate(dateStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm transition-all">
      {/* Utility Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-[10px] px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between font-medium tracking-wider uppercase">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Piura: 28°C
          </span>
          <span className="opacity-40">|</span>
          <span>Trujillo: 22°C</span>
          <span className="opacity-40">|</span>
          <span>Chiclayo: 24°C</span>
        </div>
        <div className="flex gap-6 items-center">
          <span className="hover:text-white cursor-pointer hidden sm:inline">Accesibilidad</span>
          <span className="hover:text-white cursor-pointer hidden sm:inline">Trámites Rápidos</span>
          <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-0.5 rounded text-white font-mono">
            <span>USD: 3.74</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
          
          {/* Brand & Left Section */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-950 block">
                  NORTE<span className="text-indigo-600 font-black">HUB</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-semibold block -mt-1">
                  Portal de Utilidad Regional
                </span>
              </div>
            </div>

            {/* AI Assistant Direct Shortcut on Mobile */}
            <button
              onClick={onOpenBot}
              className="md:hidden flex items-center gap-1 text-xs font-semibold py-1.5 px-3 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/60 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
              NorteBot IA
            </button>
          </div>

          {/* Center Search Inputs */}
          <div className="flex flex-1 max-w-2xl gap-2 w-full">
            {/* City Selector */}
            <div className="relative flex-shrink-0 w-44 md:w-52">
              <span className="absolute left-3 top-2.5 text-slate-400">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <select
                value={selectedCity}
                onChange={(e) => onCityChange(e.target.value as City)}
                className="w-full text-sm py-2.5 pl-9 pr-3 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium appearance-none cursor-pointer"
                title="Selecciona tu ciudad en el norte"
              >
                {CITIES_LIST.map((city) => (
                  <option key={city.value} value={city.value}>
                    {city.label}
                  </option>
                ))}
              </select>
              <span className="absolute right-3 top-3.5 w-1.5 h-1.5 border-b-2 border-r-2 border-slate-500 transform rotate-45 pointer-events-none"></span>
            </div>

            {/* General Search Input */}
            <div className="relative flex-1">
              <span className="absolute left-3 top-2.5 text-slate-400">
                <Search className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Busca trámites, empleos, salud o noticias..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full text-sm py-2.5 pl-9 pr-3 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
              />
            </div>
          </div>

          {/* Right Clock & Info bar */}
          <div className="hidden lg:flex items-center gap-4 text-slate-650 text-xs">
            <div className="flex items-center gap-1.5 bg-slate-50 py-1.5 px-3 rounded-xl border border-slate-200/60 shadow-xs">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span className="capitalize font-semibold text-slate-700">{currentDate}</span>
            </div>
            
            <div className="flex items-center gap-1.5 bg-slate-50 py-1.5 px-3 rounded-xl border border-slate-200/60 shadow-xs">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-mono text-slate-800 font-bold">{currentTime}</span>
            </div>

            <button
              onClick={onOpenBot}
              className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 py-1.5 px-4 rounded-xl border border-indigo-200/70 font-bold transition-all shadow-xs shrink-0 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
              NorteBot IA
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
