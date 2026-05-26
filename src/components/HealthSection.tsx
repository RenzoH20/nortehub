import { useState } from 'react';
import { HeartPulse, MapPin, Phone, Clock, Compass, ShieldAlert, BadgeCheck, ExternalLink, Activity } from 'lucide-react';
import { MOCK_HEALTH } from '../data';
import { City, HealthCenter } from '../types';

interface HealthSectionProps {
  selectedCity: City;
  searchQuery: string;
}

export default function HealthSection({ selectedCity, searchQuery }: HealthSectionProps) {
  const [selectedType, setSelectedType] = useState<string>('All');

  const filteredHealth = MOCK_HEALTH.filter(h => {
    const matchesCity = selectedCity === 'All' || h.city === selectedCity;
    const matchesType = selectedType === 'All' || h.type === selectedType;
    const matchesSearch = searchQuery.trim() === '' || 
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-indigo-600 animate-pulse" />
              Directorio Sanitario y Clínicas Regionales
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Índice verificado de centros públicos (MINSA/EsSalud), clínicas privadas y farmacias locales reguladas.
            </p>
          </div>

          {/* Quick filter buttons */}
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Hospital', 'Clínica', 'Farmacia'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {type === 'All' ? 'Todos' : type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency alert bar */}
      <div className="bg-rose-50 border border-rose-250 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-rose-950">
        <div className="flex gap-2 text-xs leading-relaxed">
          <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0" />
          <div>
            <span className="font-bold block">🚨 Central de Emergencias Médicas a nivel nacional</span>
            <p className="text-slate-550 text-rose-900 font-medium">Línea gratuita de bomberos (116) y ambulancias del SAMU (106) habilitadas las 24 horas.</p>
          </div>
        </div>
        <a
          href="tel:106"
          className="py-1.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer"
        >
          Llamar SAMU (106)
        </a>
      </div>

      {filteredHealth.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
          <HeartPulse className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No se encontraron centros de salud con estos filtros</p>
          <p className="text-xs text-slate-400 mt-1">Modifica tus filtros de búsqueda en el menú superior o navega "Todo el Norte".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHealth.map((h) => (
            <div
              key={h.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden bg-white hover:shadow-md ${
                h.onDutyThisWeek 
                  ? 'border-indigo-400 ring-2 ring-indigo-500/10 shadow-indigo-500/5' 
                  : 'border-slate-200'
              }`}
            >
              {/* Highlight badge for open pharmacies */}
              {h.onDutyThisWeek && (
                <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[9px] uppercase tracking-widest font-black px-3 py-1 rounded-bl-xl shadow-xs">
                  FARMACIA DE TURNO
                </div>
              )}

              <div className="space-y-3.5">
                {/* Micro header */}
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-md border ${
                    h.type === 'Hospital' ? 'bg-indigo-50 text-indigo-700 border-indigo-200/50' :
                    h.type === 'Clínica' ? 'bg-purple-50 text-purple-700 border-purple-200/50' :
                    'bg-amber-50 text-amber-800 border-amber-200/50'
                  }`}>
                    {h.type}
                  </span>
                  
                  <span className="text-[10px] font-mono text-slate-400 font-bold">
                    📍 {h.city}
                  </span>
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-snug">
                    {h.name}
                  </h3>
                  
                  {h.isEmergency24h && (
                    <span className="text-[9.5px] text-rose-700 font-bold flex items-center gap-1 mt-1 font-mono uppercase">
                      <Activity className="h-3 w-3 animate-ping" />
                      Guardia / Emergencias 24 Horas
                    </span>
                  )}
                </div>

                {/* Details list */}
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex gap-2 items-start">
                    <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{h.address}</span>
                  </div>

                  <div className="flex gap-2 items-start">
                    <Clock className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-500 leading-normal">{h.schedule}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons footer */}
              <div className="grid grid-cols-2 gap-2 mt-5 pt-3.5 border-t border-slate-100/90 shrink-0">
                <a
                  href={`tel:${h.phone}`}
                  className="py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold font-sans text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  Llamar
                </a>

                <a
                  href={h.mapsLink}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold font-sans text-center flex items-center justify-center gap-1 bg-gradient-to-r transition-all cursor-pointer"
                >
                  Ver Mapa GPS
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
