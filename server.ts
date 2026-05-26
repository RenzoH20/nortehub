import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client with standard headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// NorteBot AI assistant endpoint
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages, selectedCity } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Falta historial de mensajes válido.' });
    }

    // Standard regional system instruction
    const systemInstruction = `
Actúas como NorteBot, un asistente de Inteligencia Artificial avanzado de la startup NorteHub, especializado en el norte del Perú (Piura, Lambayeque/Chiclayo, La Libertad/Trujillo, Cajamarca, Tumbes y San Martín/Tarapoto). 
Tu misión es guiar paso a paso a los ciudadanos locales y turistas con información detallada, fidedigna, moderna y con un tono sumamente empático, confiable y profesional.

Ámbitos de tu conocimiento experto:
1. Trámites: DNI electrónico, duplicados, pasaporte de urgencia en Piura o Chiclayo, renovación de brevete en la Gerencia de Transportes de Lambayeque, licencias de funcionamiento express de la municipalidad, reclamos de servicios como EPS Grau o Sedalib.
2. Salud: Direcciones, horarios y consejos prácticos sobre los hospitales de la red de EsSalud y MINSA (como el Cayetano Heredia de Piura, Regional de Trujillo), farmacias de turno.
3. Turismo y gastronomía: Playas del norte (Colán, Zorritos, Máncora, Pimentel, Huanchaco), comida norteña auténtica (ceviche piurano, cabrito con frijoles, espeso chiclayano, frito trujillano, cecina de Tarapoto).
4. Empleo y crecimiento: Consejos para armar CVs locales y postular a vacantes en agroexportadoras norteñas como Camposol o empresas logísticas.

Reglas de comportamiento:
- Ciudad seleccionada en los filtros del portal: ${selectedCity !== 'All' ? selectedCity : 'Todo el norte del Perú'}. Dale un enfoque o saludo personalizado referente a esta provincia si es posible.
- Modismos locales de manera sutil y cálida (por ejemplo, "asao", "bacán", "churre", "al toque") pero manteniendo siempre alta calidad ortográfica, profesionalismo y confiabilidad. No exageres, no parezcas un robot de jerga.
- Mantén tus respuestas concisas, legibles y bien organizadas con formato Markdown elegante (usa viñetas, negritas, subtítulos ordenados).
- Si te preguntan sobre otras regiones o temas totalmente ajenos al Perú, diles amablemente que eres un asistente especializado en el norte del país, pero respóndeles en pocas líneas de manera servicial.
`;

    // Format chat history into Gemini contents parts
    // We convert user roles to 'user' and Gemini/model roles to 'model' (or 'user' vs 'model' structure)
    const formattedContents = messages.map((msg: any) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Generate content using gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || 'Disculpa, no pude procesar tu consulta en este momento. Inténtalo de nuevo.';
    res.json({ content: reply });

  } catch (error: any) {
    console.error('Gemini error:', error);
    res.status(500).json({ 
      error: 'Error al conectar con el servidor de IA de NorteHub.',
      details: error.message || error 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Integrated Vite in development & Static service in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NorteHub] Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
