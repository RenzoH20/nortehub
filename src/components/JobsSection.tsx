import { useState, FormEvent } from 'react';
import { Briefcase, MapPin, DollarSign, Calendar, Mail, FileUp, ShieldCheck, Sparkles, ChevronRight, CheckCircle2, X } from 'lucide-react';
import { MOCK_JOBS } from '../data';
import { City, JobItem } from '../types';

interface JobsSectionProps {
  selectedCity: City;
  searchQuery: string;
}

export default function JobsSection({ selectedCity, searchQuery }: JobsSectionProps) {
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [isApplying, setIsApplying] = useState<boolean>(false);
  const [applyForm, setApplyForm] = useState({ name: '', email: '', exp: '1-3', filename: '' });
  const [appliedJobsList, setAppliedJobsList] = useState<string[]>([]);
  const [applySuccess, setApplySuccess] = useState<boolean>(false);

  // Filters state
  const [selectedType, setSelectedType] = useState<string>('All');

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    // Simulate upload
    setAppliedJobsList(prev => [...prev, selectedJob.id]);
    setApplySuccess(true);
    setIsApplying(false);
  };

  // Filter based on city, type, and search query
  const filteredJobs = MOCK_JOBS.filter(j => {
    const matchesCity = selectedCity === 'All' || j.city === selectedCity;
    const matchesType = selectedType === 'All' || j.type === selectedType;
    const matchesSearch = searchQuery.trim() === '' || 
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-indigo-600" />
              Bolsa de Empleo del Norte
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Conexión directa con agroexportadoras, consorcios de distribución y startups de tecnología en la región.
            </p>
          </div>

          {/* Quick filter pill set */}
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Full-time', 'Híbrido', 'Remoto'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {type === 'All' ? 'Todos los tipos' : type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
          <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No hay ofertas de empleo registradas con estos filtros</p>
          <p className="text-xs text-slate-400 mt-1">Intenta desactivando los filtros de tipo de contrato o busca en "Todo el Norte".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left: Jobs List */}
          <div className="md:col-span-6 space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block mb-1 px-1">
              Vacantes Habilitadas ({filteredJobs.length})
            </span>
            {filteredJobs.map((j) => {
              const isSelected = selectedJob?.id === j.id;
              const hasApplied = appliedJobsList.includes(j.id);

              return (
                <div
                  key={j.id}
                  onClick={() => {
                    setSelectedJob(j);
                    setApplySuccess(false);
                  }}
                  className={`p-4 rounded-xl border transition-all flex flex-col gap-2.5 cursor-pointer hover:bg-slate-50/50 ${
                    isSelected
                      ? 'bg-indigo-50/20 border-indigo-500 shadow-xs ring-1 ring-indigo-500/10'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-snug">
                        {j.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold mt-0.5">
                        {j.company}
                      </p>
                    </div>

                    <span className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/50 py-0.5 px-2 rounded-md shrink-0">
                      {j.type}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      📍 {j.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5 text-slate-400" />
                      {j.salary}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {j.description}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-1">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                      🕒 Publicado {j.postedAt}
                    </span>
                    
                    {hasApplied ? (
                      <span className="text-[10.5px] font-bold text-indigo-700 flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                        Ya Postulado
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5">
                        Ver Detalles <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Rich Job Details View */}
          <div className="md:col-span-6">
            {selectedJob ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-6">
                
                {/* Header */}
                <div className="border-b border-slate-150 pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-slate-400 uppercase">
                      Detalle de Empleo Oficial
                    </span>
                    <span className="text-xs bg-indigo-50 text-indigo-800 font-bold py-0.5 px-3 rounded-full border border-indigo-100">
                      🏢 {selectedJob.city}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
                    {selectedJob.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 mt-1">
                    {selectedJob.company}
                  </p>
                </div>

                {/* Job Info Grid */}
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/50">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block leading-none">Remuneración</span>
                    <span className="text-xs font-bold font-mono text-slate-800 mt-1.5 block leading-none">{selectedJob.salary}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block leading-none">Experiencia</span>
                    <span className="text-xs font-bold text-slate-800 mt-1.5 block leading-none">{selectedJob.experience}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs uppercase font-mono tracking-wide font-bold text-slate-800">Descripción del Puesto:</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {selectedJob.description}
                  </p>
                </div>

                {/* Requirements */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-wide font-bold text-slate-800">Requisitos indispensables:</h4>
                  <ul className="space-y-1.5">
                    {selectedJob.requirements.map((req, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                        <span className="text-indigo-500 font-bold mt-0.5 shrink-0">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-mono tracking-wide font-bold text-slate-800">Beneficios ofrecidos:</h4>
                  <ul className="space-y-1.5">
                    {selectedJob.benefitList.map((ben, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                        <span className="text-indigo-500 font-bold mt-0.5 shrink-0">✓</span>
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apply Mechanics */}
                {applySuccess ? (
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200/60 text-center space-y-2.5">
                    <CheckCircle2 className="h-8 w-8 text-indigo-600 mx-auto" />
                    <div>
                      <h4 className="text-sm font-bold text-indigo-900 leading-none">¡Postulación Enviada con Éxito!</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                        Rellenamos tu expediente regional. Se envió una notificación automática al departamento de Reclutamiento de <strong className="font-bold">{selectedJob.company}</strong> al correo <span className="font-mono underline text-slate-700">{selectedJob.contactEmail}</span>.
                      </p>
                    </div>

                    <div className="p-2.5 bg-white rounded-lg border border-indigo-100 text-[11px] text-slate-700 leading-normal flex items-start gap-2 text-left">
                      <Sparkles className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-indigo-805">Recomendación de NorteHub IA:</span>
                        <p className="mt-0.5 text-slate-600">
                          {selectedJob.city === 'Chiclayo' && 'Asegúrate de llevar tus certificados de inocuidad física (tasa digestiva alimenticia) por tratarse del rubro empaque agroindustrial.'}
                          {selectedJob.city === 'Piura' && 'Como este puesto requiere logísticas, te sugerimos adjuntar tu certificado único laboral del MTPE con tus antecedentes activos.'}
                          {selectedJob.city === 'Trujillo' && 'Por ser posición remota tech, optimiza tu portafolio adjuntando links comprobables de tus deploys del front.'}
                          {!['Chiclayo','Piura','Trujillo'].includes(selectedJob.city) && 'Mantén tu currículum actualizado en formato PDF de una sola página para agilizar tu evaluación rápida.'}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : isApplying ? (
                  <form onSubmit={handleApplySubmit} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3.5">
                    <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                        <Mail className="h-4 w-4 text-indigo-600" />
                        Formulario de Postulación de Empleo
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsApplying(false)}
                        className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        title="Cerrar formulario"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-[11px] font-bold text-slate-600 block">Nombre Completo:</label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={applyForm.name}
                        onChange={(e) => setApplyForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        placeholder="Ingresa tus nombres y apellidos"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-[11px] font-bold text-slate-600 block">Correo de Contacto:</label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={applyForm.email}
                          onChange={(e) => setApplyForm(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none"
                          placeholder="ejemplo@gmail.com"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="experience" className="text-[11px] font-bold text-slate-600 block">Experiencia previa:</label>
                        <select
                          id="experience"
                          value={applyForm.exp}
                          onChange={(e) => setApplyForm(prev => ({ ...prev, exp: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl cursor-pointer"
                        >
                          <option value="Sin experiencia">Sin experiencia previa</option>
                          <option value="6 meses a 1 año">6 meses a 1 año</option>
                          <option value="1 a 3 años">1 a 3 años de experiencia</option>
                          <option value="Mas de 3 años">Mas de 3 años de experiencia</option>
                        </select>
                      </div>
                    </div>

                    {/* Drag-and-drop or Simulated file input */}
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-100 transition-colors relative">
                      <input
                        type="file"
                        id="cvUpload"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => setApplyForm(prev => ({ ...prev, filename: e.target.files?.[0]?.name || '' }))}
                        title="Selecciona archivo PDF de CV"
                      />
                      <FileUp className="h-6 w-6 text-indigo-500 mx-auto mb-1" />
                      <span className="text-xs font-semibold text-slate-700 block">
                        {applyForm.filename || 'Selecciona tu Currículum Vitae (PDF)'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">Límite de tamaño: 5MB • Formatos: PDF</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      Confirmar y enviar mi curriculum
                    </button>
                  </form>
                ) : (
                  <div className="pt-4 border-t border-slate-150 flex items-center justify-between">
                    <span className="text-xs text-slate-500 leading-none block">
                      Canal de postulación unificado de NorteHub
                    </span>

                    <button
                      onClick={() => setIsApplying(true)}
                      className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                    >
                      Postular a esta vacante al instante
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

              </div>
            ) : (
              <div className="h-full bg-slate-50 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-8 text-center min-h-[350px]">
                <Briefcase className="h-8 w-8 text-indigo-550 dynamic text-indigo-600 animate-pulse mb-3" />
                <p className="text-slate-700 font-bold text-sm">Selecciona una oferta de empleo</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm leading-relaxed">
                  Para habilitar la información extendida sobre requisitos mínimos, remuneración proporcional de planilla y enviar tus datos directamente.
                </p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
