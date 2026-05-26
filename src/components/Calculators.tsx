import { useState } from 'react';
import { Calculator, DollarSign, CloudSun, CreditCard, RefreshCw, Compass, Sun, CloudRain, Wind, HelpCircle } from 'lucide-react';
import { MOCK_WEATHER } from '../data';
import { City } from '../types';

interface CalculatorsProps {
  selectedCity: City;
}

export default function Calculators({ selectedCity }: CalculatorsProps) {
  const [activeTool, setActiveTool] = useState<'igv' | 'cts' | 'currency' | 'weather'>('igv');

  // IGV Calculation State
  const [igvInputMode, setIgvInputMode] = useState<'base' | 'total'>('base');
  const [igvAmount, setIgvAmount] = useState<number>(1000);
  const igvRate = 0.18;
  
  const calculateIgv = () => {
    let subtotal = 0;
    let igvVal = 0;
    let total = 0;

    if (igvInputMode === 'base') {
      subtotal = igvAmount;
      igvVal = igvAmount * igvRate;
      total = subtotal + igvVal;
    } else {
      total = igvAmount;
      subtotal = igvAmount / (1 + igvRate);
      igvVal = total - subtotal;
    }

    return {
      subtotal: subtotal.toFixed(2),
      igv: igvVal.toFixed(2),
      total: total.toFixed(2)
    };
  };

  const igvResult = calculateIgv();

  // CTS Calculation State
  const [ctsSalary, setCtsSalary] = useState<number>(2000);
  const [ctsMonths, setCtsMonths] = useState<number>(6);
  const [hasAsignacion, setHasAsignacion] = useState<boolean>(false);

  const calculateCts = () => {
    // Basic remuneration + 1/6 of latest Gratificación (1/6 * sueldo)
    const baseSalary = hasAsignacion ? ctsSalary + 102.50 : ctsSalary; // Asignación familiar is 102.50 soles
    const gratificacionProportional = baseSalary / 6;
    const computedBase = baseSalary + gratificacionProportional;
    const estimatedCts = (computedBase / 360) * (ctsMonths * 30);
    return estimatedCts.toFixed(2);
  };

  // USD to PEN Currency State
  const [currencyDirection, setCurrencyDirection] = useState<'usd-pen' | 'pen-usd'>('usd-pen');
  const [currencyAmount, setCurrencyAmount] = useState<number>(100);
  const exchangeRateBuy = 3.715;
  const exchangeRateSell = 3.748;

  const convertCurrency = () => {
    if (currencyDirection === 'usd-pen') {
      const result = currencyAmount * exchangeRateSell;
      return { result: result.toFixed(2), label: 'Soles (PEN)' };
    } else {
      const result = currencyAmount / exchangeRateBuy;
      return { result: result.toFixed(2), label: 'Dólares (USD)' };
    }
  };

  const conversion = convertCurrency();

  // Get active weather based on selected city filter
  const cityWeatherKey = selectedCity !== 'All' ? selectedCity : 'Piura';
  const cityWeather = MOCK_WEATHER[cityWeatherKey as keyof typeof MOCK_WEATHER] || MOCK_WEATHER.Piura;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-5">
        <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Calculator className="h-5 w-5 text-indigo-600" />
          Herramientas Digitales y Calculadoras
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Utilidades locales optimizadas para finanzas, impuestos del Perú y control del clima regional.
        </p>
      </div>

      {/* Grid Menu Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        <button
          onClick={() => setActiveTool('igv')}
          className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
            activeTool === 'igv'
              ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-105 hover:border-slate-350'
          }`}
        >
          <CreditCard className={`h-4.5 w-4.5 ${activeTool === 'igv' ? 'text-indigo-600' : 'text-slate-400'}`} />
          Impuesto IGV (18%)
        </button>

        <button
          onClick={() => setActiveTool('cts')}
          className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
            activeTool === 'cts'
              ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-105 hover:border-slate-350'
          }`}
        >
          <Calculator className={`h-4.5 w-4.5 ${activeTool === 'cts' ? 'text-indigo-600' : 'text-slate-400'}`} />
          Cálculo de CTS
        </button>

        <button
          onClick={() => setActiveTool('currency')}
          className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
            activeTool === 'currency'
              ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-105 hover:border-slate-350'
          }`}
        >
          <DollarSign className={`h-4.5 w-4.5 ${activeTool === 'currency' ? 'text-indigo-600' : 'text-slate-400'}`} />
          Cambio de Dólar
        </button>

        <button
          onClick={() => setActiveTool('weather')}
          className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
            activeTool === 'weather'
              ? 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-105 hover:border-slate-350'
          }`}
        >
          <CloudSun className={`h-4.5 w-4.5 ${activeTool === 'weather' ? 'text-indigo-600' : 'text-slate-400'}`} />
          Clima Regional
        </button>
      </div>

      {/* Dynamic Content Display */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
        
        {/* 1. IGV Calculator Tool */}
        {activeTool === 'igv' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Modo de Ingreso:</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setIgvInputMode('base')}
                  className={`py-1 px-3 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    igvInputMode === 'base'
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  Desde Base Imponible
                </button>
                <button
                  onClick={() => setIgvInputMode('total')}
                  className={`py-1 px-3 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    igvInputMode === 'total'
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  Desde Monto Total
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="igvAmount" className="text-xs font-semibold text-slate-600 block">
                Monto Referido (S/):
              </label>
              <input
                id="igvAmount"
                type="number"
                min="1"
                value={igvAmount}
                onChange={(e) => setIgvAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full text-sm font-semibold p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
              />
            </div>

            {/* Results Display */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-200/60 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 block mb-0.5">Subtotal</span>
                <span className="text-sm font-bold text-slate-800">S/ {igvResult.subtotal}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-indigo-150 bg-indigo-50/20">
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-indigo-650 block mb-0.5">IGV (18%)</span>
                <span className="text-sm font-extrabold text-indigo-700">S/ {igvResult.igv}</span>
              </div>
              <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-xs">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-100 block mb-0.5">Total General</span>
                <span className="text-sm font-extrabold">S/ {igvResult.total}</span>
              </div>
            </div>
          </div>
        )}

        {/* 2. CTS Calculator Tool */}
        {activeTool === 'cts' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ctsSalary" className="text-xs font-semibold text-slate-600 block">
                  Sueldo Bruto Mensual (S/):
                </label>
                <input
                  id="ctsSalary"
                  type="number"
                  value={ctsSalary}
                  onChange={(e) => setCtsSalary(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full text-sm font-semibold p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ctsMonths" className="text-xs font-semibold text-slate-600 block">
                  Meses laborados en el semestre:
                </label>
                <select
                  id="ctsMonths"
                  value={ctsMonths}
                  onChange={(e) => setCtsMonths(parseInt(e.target.value))}
                  className="w-full text-sm font-semibold p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6].map((m) => (
                    <option key={m} value={m}>
                      {m} meses trabajados
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="familyAllowance"
                type="checkbox"
                checked={hasAsignacion}
                onChange={(e) => setHasAsignacion(e.target.checked)}
                className="h-4 w-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
              />
              <label htmlFor="familyAllowance" className="text-xs font-semibold text-slate-750 cursor-pointer">
                Recibo Asignación Familiar (Hijos de edad escolar: +S/ 102.50)
              </label>
            </div>

            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-200/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-indigo-805 block text-indigo-900">CTS Estimada a depositar:</span>
                <span className="text-[10px] text-indigo-650 font-medium">Fórmula legal: (Remuneración computable / 360) * días</span>
              </div>
              <span className="text-xl font-black text-indigo-750 text-indigo-850">S/ {calculateCts()}</span>
            </div>
          </div>
        )}

        {/* 3. Currency Converter Tool */}
        {activeTool === 'currency' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Tipo de cambio aproximado</span>
                <div className="flex gap-4 mt-0.5">
                  <span className="text-xs text-slate-600">Compra: <strong className="font-bold text-slate-800 font-mono">S/{exchangeRateBuy}</strong></span>
                  <span className="text-xs text-slate-600">Venta: <strong className="font-bold text-slate-800 font-mono">S/{exchangeRateSell}</strong></span>
                </div>
              </div>
              
              <button
                onClick={() => setCurrencyDirection(prev => prev === 'usd-pen' ? 'pen-usd' : 'usd-pen')}
                className="p-2 bg-white rounded-xl border border-slate-200 hover:bg-slate-150 transition-colors flex items-center justify-center cursor-pointer"
                title="Alternar sentido"
                aria-label="Alternar sentido del cambio"
              >
                <RefreshCw className="h-4 w-4 text-indigo-600" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="currencyAmount" className="text-xs font-semibold text-slate-600 block">
                  Monto a Cambiar ({currencyDirection === 'usd-pen' ? '$' : 'S/'}):
                </label>
                <input
                  id="currencyAmount"
                  type="number"
                  min="1"
                  value={currencyAmount}
                  onChange={(e) => setCurrencyAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full text-sm font-semibold p-2 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col justify-center">
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block mb-0.5">
                  Monto Estimado Recibido:
                </span>
                <span className="text-lg font-black text-slate-900 font-mono">
                  {currencyDirection === 'usd-pen' ? 'S/' : '$'} {conversion.result}
                </span>
                <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider font-mono">
                  {conversion.label}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 4. Weather Checker Tool */}
        {activeTool === 'weather' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div className="flex items-center gap-2">
                <CloudSun className="h-5 w-5 text-indigo-600" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide leading-tight">
                    Clima en {selectedCity === 'All' ? 'Piura (Referencial)' : cityWeatherKey}
                  </h4>
                  <span className="text-[10px] text-slate-400 leading-tight">MeteoNorte Actualizado</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-slate-900 font-mono tracking-tighter leading-none block">
                  {cityWeather.temp}
                </span>
                <span className="text-[10px] text-slate-500 leading-none">
                  {cityWeather.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-2.5 rounded-xl border border-slate-150 flex items-center gap-2.5">
                <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
                  <Wind className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-semibold block leading-none">Vientos</span>
                  <span className="text-xs font-bold font-mono text-slate-800 leading-tight">{cityWeather.wind}</span>
                </div>
              </div>

              <div className="bg-white p-2.5 rounded-xl border border-slate-150 flex items-center gap-2.5">
                <div className="p-1.5 bg-rose-50 rounded-lg text-rose-600">
                  <Sun className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-400 font-semibold block leading-none">Humedad</span>
                  <span className="text-xs font-bold font-mono text-slate-800 leading-tight">{cityWeather.hum}</span>
                </div>
              </div>
            </div>

            {selectedCity === 'All' && (
              <p className="text-[10px] text-slate-404 leading-tight text-center italic mt-1 bg-slate-100 rounded p-1 text-slate-550">
                ⚡ Filtra por ciudad arriba para ver el reporte de Trujillo, Chiclayo, Cajamarca, Tumbes o Tarapoto.
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
