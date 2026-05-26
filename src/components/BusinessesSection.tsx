import { useState, FormEvent } from 'react';
import { Compass, Star, MapPin, Phone, MessageSquare, Plus, ExternalLink, Sparkles } from 'lucide-react';
import { MOCK_BUSINESSES } from '../data';
import { City, BusinessItem } from '../types';

interface BusinessesSectionProps {
  selectedCity: City;
  searchQuery: string;
}

export default function BusinessesSection({ selectedCity, searchQuery }: BusinessesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [successAdd, setSuccessAdd] = useState<boolean>(false);
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', category: 'Restaurante', city: 'Piura', phone: '', address: '', desc: '' });

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setSuccessAdd(true);
    setIsRegistering(false);
  };

  const filteredBusinesses = MOCK_BUSINESSES.filter((b) => {
    const matchesCity = selectedCity === 'All' || b.city === selectedCity;
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Directory intro */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              Directorio de Comercios y Emprendedores
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Encuentra los comercios más valorados en gastronomía norteña, agencias de turismo regional y servicios locales.
            </p>
          </div>

          <button
            onClick={() => {
              setIsRegistering(true);
              setSuccessAdd(false);
            }}
            className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold font-sans flex items-center gap-1.5 transition-all shadow-sm shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Registrar mi Negocio gratis
          </button>
        </div>

        {/* Categories selector horizontal list */}
        <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100">
          {['All', 'Restaurante', 'Turismo', 'Servicios'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs font-bold'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat === 'All' ? 'Todas las categorías' : cat}
            </button>
          ))}
        </div>
      </div>

      {successAdd && (
        <div className="bg-indigo-50 border border-indigo-250 rounded-2xl p-4 text-indigo-900 text-center text-xs font-semibold">
          🎉 ¡Solicitud recibida! El equipo de soporte de NorteHub validará la ficha de tu negocio en un lapso de 24 horas y se publicará gratis.
        </div>
      )}

      {isRegistering && (
        <form onSubmit={handleRegister} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="border-b border-slate-150 pb-2.5">
            <h3 className="text-sm font-bold text-slate-950 flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-indigo-600" />
              Solicitud de registro en Directorio Local
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Potencia el alcance de tu empresa y el seo local en la región.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="businessName" className="text-[11px] font-bold text-slate-600 block">Nombre del comercio:</label>
              <input
                id="businessName"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="Ej. Cevichería El Churre"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label htmlFor="businessCategory" className="text-[11px] font-bold text-slate-600 block">Categoría:</label>
                <select
                  id="businessCategory"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl cursor-pointer"
                >
                  <option value="Restaurante">Restaurante</option>
                  <option value="Turismo">Turismo</option>
                  <option value="Servicios">Servicios</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="businessCity" className="text-[11px] font-bold text-slate-600 block">Ciudad:</label>
                <select
                  id="businessCity"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl cursor-pointer"
                >
                  <option value="Piura">Piura</option>
                  <option value="Trujillo">Trujillo</option>
                  <option value="Chiclayo">Chiclayo</option>
                  <option value="Cajamarca">Cajamarca</option>
                  <option value="Tumbes">Tumbes</option>
                  <option value="Tarapoto">Tarapoto</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="businessPhone" className="text-[11px] font-bold text-slate-600 block">Teléfono / WhatsApp de contacto:</label>
              <input
                id="businessPhone"
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none"
                placeholder="Ej. 984567890"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="businessAddress" className="text-[11px] font-bold text-slate-600 block">Dirección comercial física:</label>
              <input
                id="businessAddress"
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none"
                placeholder="Ej. Av. Grau 405, Piura Centro"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="businessDesc" className="text-[11px] font-bold text-slate-600 block">Reseña o descripción corta:</label>
            <textarea
              id="businessDesc"
              rows={2}
              required
              value={formData.desc}
              onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              className="w-full text-xs p-2 border border-slate-200 bg-white rounded-xl focus:outline-none"
              placeholder="Describe lo que ofrece tu negocio..."
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsRegistering(false)}
              className="py-2 px-4 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="py-2 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold cursor-pointer font-bold"
            >
              Enviar Solicitud
            </button>
          </div>
        </form>
      )}

      {/* Directory items grid */}
      {filteredBusinesses.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
          <Compass className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No hay comercios registrados con estos filtros</p>
          <p className="text-xs text-slate-400 mt-1">Navega seleccionando "Todo el Norte" en la barra superior o cambia de categoría.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBusinesses.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Cover Image with referrer policy constraints */}
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img
                    src={b.imageUrl}
                    alt={b.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {b.featured && (
                    <span className="absolute top-3 left-3 bg-slate-900/95 backdrop-blur-md text-indigo-400 text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-full border border-indigo-505 shadow-sm flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Destacado
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded-lg font-sans">
                    {b.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-mono text-slate-400 font-bold flex items-center gap-1">
                      📍 {b.city}
                    </span>
                    
                    {/* Stars ratings */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-650 font-semibold font-mono">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                      <span>{b.rating}</span>
                      <span className="text-slate-400">({b.reviewCount})</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-snug">
                    {b.name}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {b.description}
                  </p>
                  
                  <p className="text-xs font-medium text-slate-400 py-1 flex items-start gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-300 shrink-0" />
                    <span className="truncate leading-none block">{b.address}</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-4 pb-4 grid grid-cols-2 gap-2 mt-2 shrink-0">
                <a
                  href={`tel:${b.phone}`}
                  className="py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold font-sans text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-450" />
                  Llamar
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(b.name + ' ' + b.city)}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold font-sans text-center flex items-center justify-center gap-1 bg-gradient-to-r transition-all cursor-pointer"
                >
                  Colocar GPS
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
