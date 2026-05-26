import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertCircle, RefreshCw, X, MessageSquare, Compass, ShieldAlert } from 'lucide-react';
import { ChatMessage, City } from '../types';

interface NorteBotProps {
  selectedCity: City;
  onClose?: () => void;
  isSidebarLayout?: boolean;
}

const PRESETS = [
  { text: '¿Requisitos para renovar mi brevete?', label: 'Brevete Chiclayo/MTC' },
  { text: '¿Cuáles son los pasos del pasaporte de urgencias en Piura?', label: 'Pasaporte Piura' },
  { text: '¿Dónde comer gastronomía auténtica?', label: 'Gastronomía Norteña' },
  { text: '¿Cómo tramitar licencia de funcionamiento municipal en Trujillo?', label: 'Plataforma De Negocios' }
];

export default function NorteBot({ selectedCity, onClose, isSidebarLayout = false }: NorteBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `¡Hola, paisano! Soy **NorteBot**, tu asistente digital regional de **NorteHub**. 

Estoy configurado al 100% con conocimientos sobre **${
        selectedCity !== 'All' ? selectedCity : 'el norte peruano'
      }**. Puedo guiarte paso a paso con trámites públicos locales, bolsa de trabajo, ubicación de centros de salud oficiales y darte las mejores sugerencias culturales y gastronómicas de la región.

¿En qué te puedo servir hoy? Hazme una pregunta o selecciona una de las consultas rápidas.`,
      timestamp: new Date().toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connError, setConnError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputVal('');
    setIsLoading(true);
    setConnError(null);

    try {
      // Send history + current prompt
      const payloadMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          selectedCity,
        }),
      });

      if (!res.ok) {
        throw new Error('No se pudo establecer comunicación con el servidor.');
      }

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          content: data.content,
          timestamp: new Date().toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setConnError(err.message || 'Error de conexión. Revisa que tu servidor esté activo.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        content: `Hemos restaurado la consulta para **${
          selectedCity !== 'All' ? selectedCity : 'todo el Norte'
        }**. Hazme cualquier pregunta sobre requisitos, clínicas locales o puntos de interés y te ayudaré con gusto.`,
        timestamp: new Date().toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className={`flex flex-col h-full bg-slate-50 border ${isSidebarLayout ? 'border-none' : 'border-slate-200 rounded-2xl shadow-sm'} overflow-hidden`}>
      {/* Bot Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 px-4 py-3.5 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-500 rounded-lg text-white">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
              NorteBot Asistente IA
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-mono px-1.5 py-0.5 rounded font-bold">
                Gemini Active
              </span>
            </h3>
            <p className="text-[10px] text-slate-300 leading-tight">
              Especializado en {selectedCity !== 'All' ? `provincia de ${selectedCity}` : 'el norte del Perú'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Reiniciar chat"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Cerrar chat"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Canvas */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
          >
            <div
              className={`rounded-2xl px-3.5 py-2.5 text-sm/relaxed shadow-xs ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-slate-850 rounded-bl-none'
              }`}
            >
              {/* Elementary Markdown Parser (translates ** for headers and list bullets elegantly) */}
              <div className="space-y-1 whitespace-pre-line break-words">
                {msg.content.split('\n').map((line, linIdx) => {
                  let formattedLine = line;

                  // Recognize list elements
                  const isBullet = formattedLine.trim().startsWith('- ') || formattedLine.trim().startsWith('* ');
                  const cleanedLine = isBullet ? formattedLine.trim().substring(2) : formattedLine;

                  // Quick bold parsing
                  const parts = cleanedLine.split('**');
                  const renderedParts = parts.map((part, pIdx) =>
                    pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-slate-950 dark:text-inherit">{part}</strong> : part
                  );

                  if (isBullet) {
                    return (
                      <div key={linIdx} className="flex gap-1.5 pl-2 leading-relaxed">
                        <span className="text-indigo-500 font-bold select-none shrink-0">•</span>
                        <span>{renderedParts}</span>
                      </div>
                    );
                  }

                  return <p key={linIdx}>{line.trim() === '' ? '\u00A0' : renderedParts}</p>;
                })}
              </div>
            </div>
            <span className="text-[9px] text-slate-400 mt-1 font-mono px-1">{msg.timestamp}</span>
          </div>
        ))}

        {isLoading && (
          <div className="flex max-w-[85%] mr-auto items-start">
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-xs">
              <div className="flex items-center gap-2">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs text-slate-400 font-mono italic">Buscando fuentes oficiales...</span>
              </div>
            </div>
          </div>
        )}

        {connError && (
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-amber-900 flex gap-2 text-xs items-center leading-relaxed">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
            <div>
              <p className="font-semibold mb-0.5">El servicio está iniciando</p>
              <p className="text-slate-500">Estamos conectando tu API key de Google AI Studio. Asegúrate de reintentar en un momento.</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset Suggestions QuickBar */}
      {messages.length < 3 && !isLoading && (
        <div className="px-3 py-2 bg-slate-100/55 border-t border-slate-200/65 flex flex-wrap gap-1.5 shrink-0">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block w-full mb-1">
            Consultas Frecuentes:
          </span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => sendMessage(p.text)}
              className="text-xs py-1 px-2.5 rounded-full bg-white hover:bg-indigo-50 active:bg-indigo-100 text-slate-700 hover:text-indigo-800 border border-slate-200/90 hover:border-indigo-300 font-semibold cursor-pointer transition-colors animate-fade-in"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Typing Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(inputVal);
        }}
        className="p-3 bg-white border-t border-slate-200/90 flex gap-2 items-center shrink-0"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={`Pregúntame sobre ${selectedCity !== 'All' ? selectedCity : 'trámites y servicios'}...`}
          disabled={isLoading}
          className="flex-1 text-sm py-2 px-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-505 bg-slate-50 disabled:bg-slate-100 transition-all font-medium"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isLoading}
          className="p-2 sm:px-3.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:bg-slate-200 text-white disabled:text-slate-400 rounded-xl transition-all cursor-pointer font-semibold text-xs flex items-center justify-center gap-1 shrink-0 shadow-sm"
        >
          <span className="hidden sm:inline">Enviar</span>
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
