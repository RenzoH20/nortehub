import { useState } from 'react';
import { Sparkles, FileText, Briefcase, HeartPulse, Compass, Newspaper, Calculator, ShieldAlert, ArrowRight, Star, ExternalLink, HelpCircle } from 'lucide-react';
import { MOCK_NEWS, MOCK_TRAMITES, MOCK_JOBS, COMPONENT_THEME, FAQS_LIST, CITIES_LIST } from './data';
import { City } from './types';

// Component imports
import Navbar from './components/Navbar';
import NorteBot from './components/NorteBot';
import Calculators from './components/Calculators';
import TramitesSection from './components/TramitesSection';
import JobsSection from './components/JobsSection';
import HealthSection from './components/HealthSection';
import BusinessesSection from './components/BusinessesSection';
import NewsSection from './components/NewsSection';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'home' | 'tramites' | 'jobs' | 'health' | 'directory' | 'news' | 'tools'>('home');
  const [isBotOpen, setIsBotOpen] = useState<boolean>(false);
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);

  // Filter regional items for Bento Grid Display
  const regionalNews = MOCK_NEWS.filter(n => selectedCity === 'All' || n.city === selectedCity);
  const regionalJobs = MOCK_JOBS.filter(j => selectedCity === 'All' || j.city === selectedCity);
  const regionalTramites = MOCK_TRAMITES.filter(t => selectedCity === 'All' || t.city === selectedCity);

  // Generator of personalized regional greetings
  const getRegionalGreeting = () => {
    switch (selectedCity) {
      case 'Piura':
        return { text: '¡Qué tal, churre! Bienvenido a la central de Piura.', sub: 'Calor, playas hermosas y ceviche insuperable.' };
      case 'Trujillo':
        return { text: '¡Qué tal, paisano! Bienvenido a la central de Trujillo.', sub: 'Capital de la marinera, el calzado artesanal y cultura Chimú.' };
      case 'Chiclayo':
        return { text: '¡Hola, causita! Bienvenido a Chiclayo, Capital de la Amistad.', sub: 'Seco de cabrito, espeso norteño y tradiciones vivas.' };
      case 'Cajamarca':
        return { text: '¡Qué tal, don / doña! Bienvenido a Cajamarca.', sub: 'Cuna del Imperio, quesos artesanales y aguas termales relajantes.' };
      case 'Tumbes':
        return { text: '¡Hola, pariente! Bienvenido a la frontera de Tumbes.', sub: 'Manglares tropicales, playas cálidas y conchas negras frescas.' };
      case 'Tarapoto':
        return { text: '¡Buenas vibras, paisano! Bienvenido a Tarapoto.', sub: 'Naturaleza amazónica, cataratas de cuento y café de altura.' };
      default:
        return { text: '¡Bienvenido a NorteHub!', sub: 'El hub tecnológico de trámites, empleos y utilidades regional para el norte peruano.' };
    }
  };

  const currentGreeting = getRegionalGreeting();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      
      {/* 1. Navbar */}
      <Navbar
        selectedCity={selectedCity}
        onCityChange={(city) => {
          setSelectedCity(city);
          setSearchQuery(''); // Reset search when switching cities for convenience
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenBot={() => setIsBotOpen(true)}
      />

      {/* 2. Primary Page Layout Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Active Regional Banner Greeting */}
        <div className="relative bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-6 md:p-8 overflow-hidden shadow-lg border border-indigo-900/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-indigo-300">
              ⚡ NorteHub • Startup de Utilidad Pública
            </span>
            <h1 className="text-xl md:text-2xl font-black tracking-tight font-sans leading-none">
              {currentGreeting.text}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              {currentGreeting.sub} 
            </p>

            <button
              onClick={() => setIsBotOpen(true)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white py-2 px-5 rounded-full text-xs font-bold transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 animate-pulse" />
              Preguntar a NorteBot IA al toque
            </button>
          </div>
        </div>

        {/* 3. Navigation tabs (Desktop & Mobile scrolling slider menu) */}
        <div className="flex overflow-x-auto pb-1.5 scrollbar-none gap-2 border-b border-slate-200/95 sticky top-[104px] z-20 bg-slate-50/95 backdrop-blur-md pt-2">
          {[
            { id: 'home', label: 'Inicio', icon: Compass },
            { id: 'tramites', label: 'Trámites', icon: FileText },
            { id: 'jobs', label: 'Empleos', icon: Briefcase },
            { id: 'health', label: 'Salud', icon: HeartPulse },
            { id: 'directory', label: 'Comercios', icon: Compass },
            { id: 'news', label: 'Noticias', icon: Newspaper },
            { id: 'tools', label: 'calculadoras', icon: Calculator },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSearchQuery(''); // Reset search on tab click
                }}
                className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  isTabActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-350'
                }`}
              >
                <IconComp className={`h-4 w-4 ${isTabActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="capitalize">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4. Filter Indicators (Displays on active search queries) */}
        {searchQuery.trim() !== '' && (
          <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">
              Resultados para la búsqueda: <strong className="text-slate-900">"{searchQuery}"</strong>
            </span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-indigo-600 hover:underline font-bold"
            >
              Limpiar búsqueda
            </button>
          </div>
        )}

        {/* 5. Central Dynamic view toggles rendering active modular components */}
        <div className="space-y-6">
          
          {/* TAB 1: Dashboard Home (Bento Grid) */}
          {activeTab === 'home' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 1. LEFT BENTO GRID AREA: News and procedure shortcuts (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Recent News section */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400 block px-1">
                        Avisos y Noticias Útiles del día ({regionalNews.length})
                      </span>
                      <button
                        onClick={() => setActiveTab('news')}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5"
                      >
                        Ver todo <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {regionalNews.slice(0, 2).map((news) => (
                        <div
                          key={news.id}
                          onClick={() => setActiveTab('news')}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-sm hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between"
                        >
                          <div className="p-4 space-y-2.5">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] uppercase font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/40 py-0.5 px-2 rounded-md">
                                {news.category}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono font-bold">
                                {news.publishedAt}
                              </span>
                            </div>

                            <h3 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
                              {news.title}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                              {news.excerpt}
                            </p>
                          </div>
                          
                          <div className="bg-slate-50 px-4 py-2 border-t border-slate-150 flex items-center justify-between text-[11px] font-semibold text-slate-650">
                            <span>📍 {news.city}</span>
                            <span className="text-indigo-600">Leer aviso →</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlighted Trámite */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400 block px-1">
                        Trámites Regionales Destacados
                      </span>
                      <button
                        onClick={() => setActiveTab('tramites')}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5"
                      >
                        Ver guías express <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {regionalTramites.slice(0, 1).map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setActiveTab('tramites')}
                        className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-all cursor-pointer flex flex-col sm:flex-row gap-5 justify-between items-start sm:items-center"
                      >
                        <div className="space-y-2">
                          <div className="flex gap-2 items-center">
                            <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-200/50 uppercase font-black py-0.5 px-2.5 rounded-md">
                              {t.category}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-400">
                              📍 {t.city}
                            </span>
                          </div>
                          
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                            {t.title}
                          </h3>
                          <p className="text-xs text-slate-500 leading-normal max-w-xl">
                            {t.description}
                          </p>
                        </div>

                        <div className="py-2 px-4 bg-slate-950 text-white text-xs font-bold rounded-xl flex items-center gap-1 shrink-0">
                          Iniciar Autochequeo
                          <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Jobs Highlights */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-400 block px-1">
                        Bolsa de Trabajo con Planilla Directa
                      </span>
                      <button
                        onClick={() => setActiveTab('jobs')}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-0.5"
                      >
                        Ver vacantes <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {regionalJobs.slice(0, 2).map((j) => (
                        <div
                          key={j.id}
                          onClick={() => setActiveTab('jobs')}
                          className="bg-white border border-slate-200 rounded-2xl p-4 hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] bg-rose-50 border border-rose-200/50 text-rose-700 py-0.5 px-2 rounded-md uppercase font-black">
                                {j.type}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400 font-bold">📍 {j.city}</span>
                            </div>
                            
                            <h3 className="text-xs sm:text-sm font-bold text-slate-950 tracking-tight line-clamp-1">
                              {j.title}
                            </h3>
                            <p className="text-[10.5px] text-slate-500 font-semibold">
                              {j.company}
                            </p>
                          </div>

                          <div className="border-t border-slate-100 pt-2.5 mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-650">
                            <span className="font-mono text-slate-800">{j.salary}</span>
                            <span className="text-indigo-600">Postular al instante →</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* 2. RIGHT BENTO GRID AREA: Mini calculators shortcut & Chat Ad (4 cols) */}
                <div className="lg:col-span-4 h-fit space-y-6">
                  
                  {/* Calculadora widget embedded */}
                  <Calculators selectedCity={selectedCity} />

                  {/* NorteBot IA contextual card */}
                  <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-5 border border-indigo-900 shadow-sm relative overflow-hidden">
                    <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-indigo-500/25 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-indigo-500 rounded-lg text-white">
                          <Sparkles className="h-4.5 w-4.5 animate-pulse" />
                        </div>
                        <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest leading-none block">
                          NorteBot Inteligencia Artificial
                        </h4>
                      </div>

                      <h3 className="text-sm font-extrabold tracking-tight leading-snug">
                        ¿Requisitos de licencias, playas o ceviche? Consúltale al Bot
                      </h3>
                      
                      <p className="text-[11px] text-slate-300 leading-normal font-normal">
                        Nuestra IA local de NorteHub te responde paso a paso con el dialecto cálido de la región y bases institucionales oficiales.
                      </p>

                      <button
                        onClick={() => setIsBotOpen(true)}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-extrabold transition-all cursor-pointer shadow-sm text-center"
                      >
                        Iniciar chat inteligente ahora
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* 3. Programmatic & Local SEO FAQs Section */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                <div className="border-b border-slate-100 pb-3 mb-5">
                  <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <HelpCircle className="h-5 w-5 text-indigo-600 animate-pulse" />
                    Preguntas Frecuentes Regionales (FAQs)
                  </h3>
                  <p className="text-xs text-slate-500 leading-normal mt-0.5">
                    Respuestas rápidas para guiar a los ciudadanos del norte de Perú sobre el uso de la central unificada.
                  </p>
                </div>

                <div className="space-y-3">
                  {FAQS_LIST.map((faq, idx) => {
                    const isExpanded = expandedFaqIdx === idx;
                    return (
                      <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden transition-all">
                        <button
                          onClick={() => setExpandedFaqIdx(isExpanded ? null : idx)}
                          className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 flex justify-between items-center transition-colors cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-bold text-slate-900">{faq.question}</span>
                          <span className="text-slate-400 font-extrabold text-sm font-mono">{isExpanded ? '−' : '+'}</span>
                        </button>
                        
                        {isExpanded && (
                          <div className="p-4 bg-white text-xs text-slate-600 border-t border-slate-100 leading-relaxed font-medium">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Trámites Express Page */}
          {activeTab === 'tramites' && (
            <TramitesSection selectedCity={selectedCity} searchQuery={searchQuery} />
          )}

          {/* TAB 3: Bolsa de Empleos Page */}
          {activeTab === 'jobs' && (
            <JobsSection selectedCity={selectedCity} searchQuery={searchQuery} />
          )}

          {/* TAB 4: Salud Directorio Page */}
          {activeTab === 'health' && (
            <HealthSection selectedCity={selectedCity} searchQuery={searchQuery} />
          )}

          {/* TAB 5: Local Classifieds Directory Page */}
          {activeTab === 'directory' && (
            <BusinessesSection selectedCity={selectedCity} searchQuery={searchQuery} />
          )}

          {/* TAB 6: Noticias Section Page */}
          {activeTab === 'news' && (
            <NewsSection selectedCity={selectedCity} searchQuery={searchQuery} />
          )}

          {/* TAB 7: Calculators Extended Display */}
          {activeTab === 'tools' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <Calculators selectedCity={selectedCity} />
              </div>

              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
                <div className="border-b border-slate-100 pb-2 flex items-center gap-1.5 text-slate-800">
                  <ShieldAlert className="h-5 w-5 text-indigo-600" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Compromiso Legal y Tributario</h4>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Las calculadoras y conversiones de cambio monetario provistas en NorteHub actúan de carácter referencial para agilizar las estimaciones mensuales de tus beneficios y tributos.
                </p>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/50 text-[11px] font-medium text-slate-600 space-y-2">
                  <span className="font-bold text-slate-800 block">Fuentes Reguladas consideradas:</span>
                  <p>✔ Tasa de Impuesto General a las Ventas (IGV): Delibera el 18% legislativo ordinario de la SUNAT.</p>
                  <p>✔ CTS Semestre: Norma del Decreto Legislativo N° 650 para el régimen privado peruano laboral.</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </main>

      {/* 6. Footer section */}
      <footer className="bg-slate-900 text-slate-405 py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-12 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          
          <div>
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <span className="text-lg font-black text-white tracking-tight">
                NORTE<span className="text-indigo-500 font-extrabold">HUB</span>
              </span>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-mono px-2 py-0.5 rounded font-bold">
                PROREGIONAL
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 max-w-sm">
              Plataforma digital integrada de servicio civil y fomento de empleo para Piura, Chiclayo, Trujillo, Cajamarca, Tumbes y Tarapoto.
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-slate-500 font-medium">
            <p>Hecho con honestidad y orgullo por el norte del Perú • © {new Date().getFullYear()} NorteHub S.A.</p>
            <div className="flex justify-center sm:justify-end gap-3 font-semibold text-[11px] text-slate-400">
              <a href="https://www.gob.pe" target="_blank" referrerPolicy="no-referrer" className="hover:text-white transition-colors">Gobierno del Perú</a>
              <span>•</span>
              <a href="https://www.sunat.gob.pe" target="_blank" referrerPolicy="no-referrer" className="hover:text-white transition-colors">Portal SUNAT</a>
              <span>•</span>
              <button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors cursor-pointer">Inicio</button>
            </div>
          </div>

        </div>
      </footer>

      {/* 7. Collapsible Sliding Lateral Drawer for NorteBot IA */}
      {isBotOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col justify-between">
            
            {/* Slide Bot Frame */}
            <div className="flex-1 overflow-hidden">
              <NorteBot
                selectedCity={selectedCity}
                onClose={() => setIsBotOpen(false)}
                isSidebarLayout={true}
              />
            </div>

          </div>
        </div>
      )}

      {/* Quick floating pulse button shortcut to pop up NorteBot IA anytime */}
      {!isBotOpen && (
        <button
          onClick={() => setIsBotOpen(true)}
          className="fixed bottom-5 right-5 z-40 p-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-full shadow-lg shadow-indigo-600/30 flex items-center justify-center cursor-pointer hover:scale-105 transition-all outline-none"
          title="Abrir Asistente IA NorteBot"
          aria-label="Abrir Asistente IA NorteBot"
        >
          <Sparkles className="h-5.5 w-5.5 animate-pulse" />
        </button>
      )}

    </div>
  );
}
