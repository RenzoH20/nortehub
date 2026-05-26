import { useState } from 'react';
import { FileText, Clock, CreditCard, ChevronRight, CheckCircle2, ChevronDown, CheckSquare, ExternalLink, Sparkles, PhoneCall } from 'lucide-react';
import { MOCK_TRAMITES } from '../data';
import { City, TramiteItem } from '../types';

interface TramitesSectionProps {
  selectedCity: City;
  searchQuery: string;
}

export default function TramitesSection({ selectedCity, searchQuery }: TramitesSectionProps) {
  const [selectedTramiteId, setSelectedTramiteId] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<{ [tramiteId: string]: { [stepNumber: number]: boolean } }>({});
  const [checkedReqs, setCheckedReqs] = useState<{ [tramiteId: string]: { [reqIdx: number]: boolean } }>({});

  const toggleStep = (tramiteId: string, stepNum: number) => {
    setCheckedSteps(prev => ({
      ...prev,
      [tramiteId]: {
        ...(prev[tramiteId] || {}),
        [stepNum]: !(prev[tramiteId]?.[stepNum])
      }
    }));
  };

  const toggleReq = (tramiteId: string, idx: number) => {
    setCheckedReqs(prev => ({
      ...prev,
      [tramiteId]: {
        ...(prev[tramiteId] || {}),
        [idx]: !(prev[tramiteId]?.[idx])
      }
    }));
  };

  // Filter based on Selected City AND Search query
  const filteredTramites = MOCK_TRAMITES.filter(t => {
    const matchesCity = selectedCity === 'All' || t.city === selectedCity;
    const matchesSearch = searchQuery.trim() === '' || 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 text-white rounded-2xl p-6 shadow-md border border-indigo-900/40">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <FileText className="h-6 w-6 text-indigo-300" />
          Guías de Trámites Express
        </h2>
        <p className="text-indigo-100 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
          Evita tramitadores y colas. Revisa los requisitos oficiales vigentes y sigue nuestro asistente interactivo paso a paso para trámites en el norte del Perú.
        </p>

        {selectedCity !== 'All' && (
          <div className="mt-4 inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-white/10 border border-white/10 text-xs font-semibold">
            <span>Ubicación activa:</span>
            <span className="text-indigo-300 font-bold">{selectedCity}</span>
          </div>
        )}
      </div>

      {filteredTramites.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
          <FileText className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No encontramos trámites regulados para estos filtros</p>
          <p className="text-xs text-slate-400 mt-1">Prueba seleccionando "Todo el Norte" en la barra de navegación o cambia tu búsqueda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Interactive List of Trámites */}
          <div className="lg:col-span-5 h-fit space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block mb-1 px-1">
              Trámites Disponibles ({filteredTramites.length})
            </span>
            {filteredTramites.map((t) => {
              const isSelected = selectedTramiteId === t.id;
              
              // Calculate progress
              const stepsObj = checkedSteps[t.id] || {};
              const checkedCount = Object.values(stepsObj).filter(Boolean).length;
              const totalSteps = t.steps.length;
              const percent = Math.round((checkedCount / totalSteps) * 105); // scaling for visual satisfaction
              const displaysPercent = Math.min(100, percent);

              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTramiteId(t.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-2.5 cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-indigo-50/50 border-indigo-500 shadow-sm ring-1 ring-indigo-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/50 py-0.5 px-2 rounded-md">
                      {t.category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      📍 {t.city}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-snug">
                      {t.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-normal">
                      {t.description}
                    </p>
                  </div>

                  {/* Horizontal Meta Info bar */}
                  <div className="flex flex-wrap gap-4 text-[11px] text-slate-500 font-medium pt-2 border-t border-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {t.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="h-3.5 w-3.5 text-slate-400" />
                      {t.price}
                    </span>
                  </div>

                  {/* Interactive Mini Progress Bar */}
                  {checkedCount > 0 && (
                    <div className="mt-2.5 w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full transition-all duration-300"
                        style={{ width: `${displaysPercent}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Concrete Details Canvas */}
          <div className="lg:col-span-7">
            {selectedTramiteId ? (
              (() => {
                const tramite = MOCK_TRAMITES.find(t => t.id === selectedTramiteId)!;
                const reqsObj = checkedReqs[tramite.id] || {};
                const stepsObj = checkedSteps[tramite.id] || {};
                
                const percentDone = Math.round(
                  (Object.values(stepsObj).filter(Boolean).length / tramite.steps.length) * 100
                );

                return (
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-6">
                    {/* Header */}
                    <div className="border-b border-slate-150 pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">
                          Asistente del Ciudadano
                        </span>
                        <span className="text-xs bg-indigo-50 text-indigo-800 font-bold py-0.5 px-3 rounded-full border border-indigo-100">
                          {tramite.city}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                        {tramite.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-normal">
                        {tramite.description}
                      </p>
                    </div>

                    {/* Quick Specs Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 block">Duración Promedio</span>
                        <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{tramite.duration}</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 block">Costo / Tasas</span>
                        <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">{tramite.price}</span>
                      </div>
                    </div>

                    {/* 1. Requirements Checklist */}
                    <div className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-200/85">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center justify-between">
                        <span>📋 Requisitos obligatorios a presentar:</span>
                        <span className="text-[10px] text-indigo-650 font-bold lowercase">Selecciona los que ya tienes</span>
                      </h4>

                      <div className="space-y-2">
                        {tramite.requirements.map((req, idx) => {
                          const isHave = !!reqsObj[idx];
                          return (
                            <button
                              key={idx}
                              onClick={() => toggleReq(tramite.id, idx)}
                              className="w-full text-left p-2.5 rounded-lg border text-xs font-medium transition-all flex items-start gap-3 cursor-pointer bg-white border-slate-200 hover:bg-slate-100"
                            >
                              <div className={`mt-0.5 shrink-0 h-4.5 w-4.5 rounded border flex items-center justify-center transition-all ${
                                isHave ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-slate-50'
                              }`}>
                                {isHave && <CheckCircle2 className="h-3 w-3" />}
                              </div>
                              <span className={`leading-relaxed ${isHave ? 'text-slate-400 line-through font-medium' : 'text-slate-750'}`}>
                                {req}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Interactive Step by Step */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                          <CheckSquare className="h-4 w-4 text-indigo-650" />
                          Ejecutor de Pasos interactivo ({percentDone}% completado)
                        </h4>
                      </div>

                      {/* Bar indicating progress */}
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-full transition-all duration-300"
                          style={{ width: `${percentDone}%` }}
                        />
                      </div>

                      <div className="relative border-l-2 border-slate-200 pl-4 ml-2.5 space-y-5">
                        {tramite.steps.map((step) => {
                          const isDone = !!stepsObj[step.number];
                          return (
                            <div key={step.number} className="relative">
                              {/* Step circle bullet index */}
                              <button
                                onClick={() => toggleStep(tramite.id, step.number)}
                                className={`absolute -left-[27px] top-0.5 h-6 w-6 rounded-full border flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                                  isDone
                                    ? 'bg-indigo-600 border-indigo-600 text-white'
                                    : 'bg-white border-slate-300 text-slate-600 hover:border-indigo-500 hover:bg-indigo-50'
                                }`}
                                title={`Paso ${step.number}`}
                              >
                                {isDone ? '✓' : step.number}
                              </button>

                              <div className="space-y-1">
                                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold leading-none block">
                                  Paso {step.number} {step.isOnline && '• Habilitado Online'}
                                </span>
                                <h5 className={`text-xs font-bold text-slate-800 leading-tight ${isDone ? 'line-through text-slate-400' : ''}`}>
                                  {step.title}
                                </h5>
                                <p className={`text-xs text-slate-500 leading-normal ${isDone ? 'text-slate-300 font-medium' : ''}`}>
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Official Channels Redirections */}
                    <div className="pt-4 border-t border-slate-150 flex flex-col sm:flex-row gap-3 items-center justify-between">
                      {tramite.contactNumber && (
                        <a
                          href={`tel:${tramite.contactNumber}`}
                          className="text-slate-600 hover:text-slate-900 text-xs font-bold flex items-center gap-1.5 transition-colors"
                        >
                          <PhoneCall className="h-4 w-4 text-slate-400" />
                          Soporte Local: {tramite.contactNumber}
                        </a>
                      )}

                      {tramite.officialUrl && (
                        <a
                          href={tramite.officialUrl}
                          target="_blank"
                          referrerPolicy="no-referrer"
                          className="py-2 px-4 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 transition-all shadow-xs shrink-0 cursor-pointer"
                        >
                          Ir a la Ventanilla Digital Oficial
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                  </div>
                );
              })()
            ) : (
              <div className="h-full bg-slate-50 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
                <Sparkles className="h-8 w-8 text-indigo-550 dynamic text-indigo-600 animate-pulse mb-3" />
                <p className="text-slate-700 font-bold text-sm">Selecciona un trámite de la lista</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm leading-relaxed">
                  Para habilitar el asistente de auto-chequeo interactivo, requisitos descargables y ver los pasos oficiales.
                </p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
