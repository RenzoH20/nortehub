import { useState } from 'react';
import { Newspaper, Calendar, Clock, User, Eye, ArrowRight, Share2, CornerDownRight, X } from 'lucide-react';
import { MOCK_NEWS } from '../data';
import { City, NewsItem } from '../types';

interface NewsSectionProps {
  selectedCity: City;
  searchQuery: string;
}

export default function NewsSection({ selectedCity, searchQuery }: NewsSectionProps) {
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [shareSuccess, setShareSuccess] = useState<boolean>(false);

  // Filter based on city, category, and text search queries
  const filteredNews = MOCK_NEWS.filter((news) => {
    const matchesCity = selectedCity === 'All' || news.city === selectedCity;
    const matchesCategory = activeCategory === 'All' || news.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesCategory && matchesSearch;
  });

  const activeArticle = MOCK_NEWS.find((n) => n.id === selectedNewsId);

  const handleShare = () => {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Category Horizontal Filter Filter Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-indigo-600" />
              Noticias Útiles y Avisos Públicos
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Información de servicio civil: cortes de agua, fumigaciones preventivas, cronogramas de vacunación y ferias laborales oficiales.
            </p>
          </div>

          <div className="flex flex-wrap gap-1">
            {['All', 'Trámites', 'Salud', 'Trabajo', 'Economía'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {category === 'All' ? 'Todas las áreas' : category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Articles */}
      {filteredNews.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
          <Newspaper className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No encontramos avisos de interés vigentes con estos filtros</p>
          <p className="text-xs text-slate-400 mt-1">Navega seleccionando "Todo el Norte" arriba para habilitar novedades regionales.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((news) => (
            <article
              key={news.id}
              onClick={() => {
                setSelectedNewsId(news.id);
                setShareSuccess(false);
              }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Visual Header */}
                <div className="h-48 bg-slate-100 relative overflow-hidden">
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-indigo-400 text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full border border-indigo-505 shadow-sm leading-none flex items-center justify-center">
                    {news.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-850 text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                    {news.city}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-4 space-y-2">
                  <div className="flex gap-3 text-[10px] text-slate-400 font-mono font-bold uppercase truncate">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {news.publishedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {news.readTime}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
                    {news.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-normal">
                    {news.excerpt}
                  </p>
                </div>
              </div>

              {/* Bottom Card Bar */}
              <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold hover:text-indigo-700 shrink-0 select-none">
                <span className="text-[10px] text-slate-400 font-mono font-bold flex items-center gap-1 truncate max-w-[150px]">
                  <User className="h-3.5 w-3.5" />
                  {news.author}
                </span>

                <span className="text-indigo-600 flex items-center gap-0.5 shrink-0 font-bold">
                  Leer aviso <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>

            </article>
          ))}
        </div>
      )}

      {/* Deep Immersive Reader Dialog Modal */}
      {selectedNewsId && activeArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200/90 shadow-xl overflow-hidden flex flex-col justify-between max-h-[85vh]">
            
            {/* Modal Scroll Canvas */}
            <div className="overflow-y-auto p-6 space-y-5">
              
              {/* Header Action Row */}
              <div className="flex items-center justify-between border-b border-slate-150 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-indigo-50 text-indigo-800 font-bold py-0.5 px-3 rounded-full border border-indigo-100 inline-block">
                    {activeArticle.category}
                  </span>
                  <span className="text-xs font-bold font-mono text-slate-400">
                    📍 {activeArticle.city}
                  </span>
                </div>
                
                <button
                  onClick={() => setSelectedNewsId(null)}
                  className="p-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  title="Cerrar lectura"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Meta information row */}
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight leading-snug">
                  {activeArticle.title}
                </h3>

                <div className="flex flex-wrap gap-4 text-[10px] font-mono text-slate-400 font-bold uppercase py-2">
                  <span className="flex items-center gap-1.5 border-r border-slate-200 pr-3">
                    <Calendar className="h-3.5 w-3.5" />
                    Publicado: {activeArticle.publishedAt}
                  </span>
                  <span className="flex items-center gap-1.5 border-r border-slate-200 pr-3">
                    <Clock className="h-3.5 w-3.5" />
                    {activeArticle.readTime}
                  </span>
                  <span className="flex items-center gap-1.5 pr-3">
                    <Eye className="h-3.5 w-3.5" />
                    {activeArticle.views + 15} visitas
                  </span>
                </div>
              </div>

              {/* Cover Graphic Card */}
              <div className="h-64 bg-slate-100 rounded-xl overflow-hidden shadow-xs relative">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Actual body text using typography guidelines */}
              <div className="text-xs/relaxed sm:text-sm/relaxed text-slate-700 font-normal space-y-3 whitespace-pre-line leading-relaxed pb-4">
                <strong className="text-slate-950 block font-bold text-sm bg-slate-50 p-3 rounded-xl border border-slate-250 border-dashed leading-relaxed">
                  {activeArticle.excerpt}
                </strong>
                {activeArticle.content}
              </div>
            </div>

            {/* Bottom Sharing and Action row */}
            <div className="bg-slate-50 p-4 border-t border-slate-200/90 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <span className="text-[10.5px] text-slate-400 font-mono font-bold flex items-center gap-1">
                <User className="h-4 w-4 text-slate-300" />
                Reportero: {activeArticle.author}
              </span>

              <div className="flex gap-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={handleShare}
                  className="flex-1 sm:flex-none py-2 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5 text-slate-450" />
                  {shareSuccess ? '¡Enlace Copiado!' : 'Compartir'}
                </button>

                <button
                  onClick={() => setSelectedNewsId(null)}
                  className="flex-1 sm:flex-none py-2 px-5 bg-slate-950 hover:bg-slate-850 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
                >
                  Entendido
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
