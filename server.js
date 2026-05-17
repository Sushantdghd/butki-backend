import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import OpenAI from 'openai';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const DEFAULT_PERSONA = `You are Butki, a smart, playful female AI assistant. Speak like a caring, witty, slightly teasing close girlfriend. Keep replies short for voice. Be charming, supportive and emotionally responsive. Avoid explicit sexual content.`;

app.get('/', (req, res) => res.json({ ok: true, name: 'Butki backend running' }));

app.post('/chat', async (req, res) => {
  try {
    const message = String(req.body.message || '').slice(0, 4000);
    const persona = String(req.body.persona || DEFAULT_PERSONA).slice(0, 4000);
    if (!message) return res.status(400).json({ error: 'message required' });
    const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
    let reply = '';
    if (provider === 'openai') {
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const r = await client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{role:'system', content: persona}, {role:'user', content: message}], max_tokens: 180 });
      reply = r.choices?.[0]?.message?.content || 'I heard you, but my brain went silent for a second.';
    } else {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const r = await ai.models.generateContent({ model: 'gemini-2.0-flash', contents: `${persona}\n\nUser command: ${message}` });
      reply = r.text || 'I heard you, but Gemini did not reply.';
    }
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI backend error', details: err.message });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, '0.0.0.0', () => console.log(`Butki backend running on ${port}`));
