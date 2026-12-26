import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const VALID_CATEGORIES = new Set([
  'NEGARA',
  'BUNGA',
  'TUMBUHAN',
  'HEWAN',
  'TOKOH',
  'KOTA',
  'ACARA TV',
  'FILM',
  'OLAHRAGA',
  'MAKANAN',
  'PROFESI',
  'BUAH',
  'SAYURAN',
  'MINUMAN',
  'ALAT MUSIK',
  'KENDARAAN',
  'TEMPAT WISATA',
  'SAINS',
  'ANTARIKSA',
  'BUDAYA',
]);

interface GeneratedWord {
  word: string;
  category: string;
  level: 1 | 2 | 3;
  hint: string;
  fact: string;
}

function normalizePhrase(raw: string): string {
  return String(raw || '')
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function fetchFromWikipediaFallback(
  category: string,
  level: 1 | 2 | 3,
  count: number,
  excludeSet: Set<string>
): Promise<{ words: GeneratedWord[]; sources: Array<{ url: string; title?: string }> }> {
  const targetCat = category === 'CAMPURAN' ? 'NEGARA' : category;
  const searchTerms: Record<string, string> = {
    NEGARA: 'daftar negara di dunia',
    BUNGA: 'bunga hias indonesia',
    TUMBUHAN: 'tumbuhan asli indonesia',
    HEWAN: 'fauna endemik indonesia',
    TOKOH: 'pahlawan nasional indonesia',
    KOTA: 'daftar kota di indonesia',
    'ACARA TV': 'program televisi indonesia',
    FILM: 'film indonesia terbaik',
    OLAHRAGA: 'cabang olahraga olimpiade',
    MAKANAN: 'masakan khas indonesia',
    PROFESI: 'daftar profesi pekerjaan',
    BUAH: 'buah tropis indonesia',
    SAYURAN: 'jenis sayuran hijau',
    MINUMAN: 'minuman tradisional indonesia',
    'ALAT MUSIK': 'alat musik tradisional indonesia',
    KENDARAAN: 'jenis alat transportasi',
    'TEMPAT WISATA': 'tempat wisata indonesia',
    SAINS: 'istilah ilmu pengetahuan alam',
    ANTARIKSA: 'planet tata surya astronomi',
    BUDAYA: 'tarian dan budaya indonesia',
  };

  const query = encodeURIComponent(searchTerms[targetCat] || targetCat);
  const url = `https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=${query}&srlimit=30&format=json&origin=*`;
  const resp = await fetch(url, {
    headers: { 'User-Agent': 'TebakHurufEducationalGame/1.0' },
  });
  if (!resp.ok) {
    throw new Error(`Wikipedia API responded with ${resp.status}`);
  }
  const data = (await resp.json()) as {
    query?: { search?: Array<{ title: string; snippet: string }> };
  };
  const items = data.query?.search ?? [];

  const collected: GeneratedWord[] = [];
  for (const item of items) {
    const cleanedTitle = normalizePhrase(item.title.replace(/\(.*?\)/g, ''));
    const words = cleanedTitle.split(' ').filter(Boolean);
    if (words.length !== level) continue;
    const totalChars = cleanedTitle.replace(/\s/g, '').length;
    if (totalChars < 3 || totalChars > 26) continue;
    if (excludeSet.has(cleanedTitle)) continue;

    const cleanSnippet = item.snippet
      .replace(/<[^>]+>/g, '')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();

    excludeSet.add(cleanedTitle);
    collected.push({
      word: cleanedTitle,
      category: targetCat,
      level,
      hint: `Termasuk topik ${targetCat.toLowerCase()} — ditemukan di ensiklopedia daring.`,
      fact: cleanSnippet
        ? `${cleanSnippet.slice(0, 140)}${cleanSnippet.length > 140 ? '...' : ''}`
        : `Entri edukatif dari kategori ${targetCat} yang diperbarui dari Wikipedia Bahasa Indonesia.`,
    });

    if (collected.length >= count) break;
  }

  return {
    words: collected,
    sources: [{ url: `https://id.wikipedia.org/wiki/Special:Search?search=${query}`, title: 'Wikipedia Bahasa Indonesia' }],
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Endpoint: Fetch fresh, verified Indonesian words from the internet (Gemini + Search Grounding)
  app.post('/api/words/fetch', async (req, res) => {
    try {
      const rawCategory = String(req.body?.category || 'NEGARA').toUpperCase();
      const rawLevel = Number(req.body?.level) || 1;
      const level = (Math.min(3, Math.max(1, rawLevel)) as 1 | 2 | 3);
      const count = Math.min(30, Math.max(5, Number(req.body?.count) || 20));
      const excludeList: string[] = Array.isArray(req.body?.excludeWords)
        ? req.body.excludeWords.slice(0, 300).map((w: unknown) => normalizePhrase(String(w)))
        : [];
      const excludeSet = new Set(excludeList);

      const category =
        rawCategory === 'CAMPURAN' || VALID_CATEGORIES.has(rawCategory) ? rawCategory : 'NEGARA';

      const ai = getGeminiClient();

      if (ai) {
        try {
          const categoryInstruction =
            category === 'CAMPURAN'
              ? `acak secara merata dari kategori berikut: ${Array.from(VALID_CATEGORIES).join(', ')}`
              : `khusus dari kategori "${category}"`;

          const excludeSnippet =
            excludeList.length > 0
              ? `JANGAN ulangi kata-kata berikut: ${excludeList.slice(0, 120).join(', ')}.`
              : '';

          const prompt = [
            `Buatkan tepat ${count} entri tebak kata edukatif berbahasa Indonesia yang faktual, nyata, ramah segala umur, dan menarik ${categoryInstruction}.`,
            `ATURAN WAJIB: Setiap "word" HARUS terdiri dari TEPAT ${level} KATA (pisahkan dengan 1 spasi tunggal jika lebih dari 1 kata). Hanya gunakan huruf alfabet A-Z tanpa tanda hubung, tanpa angka, tanpa tanda baca.`,
            `Panjang huruf tanpa spasi antara 3 hingga 24 huruf.`,
            excludeSnippet,
            `Berikan "hint" (petunjuk singkat yang membantu menebak tanpa menyebutkan kata jawabannya) dan "fact" (1 kalimat fakta edukatif menarik dalam bahasa Indonesia).`,
          ].join('\n');

          const interaction = await ai.interactions.create({
            model: 'gemini-helium',
            input: prompt,
            tools: [{ type: 'google_search' }],
            store: false,
            generation_config: { thinking_level: 'minimal' },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    word: { type: 'string' },
                    category: { type: 'string' },
                    hint: { type: 'string' },
                    fact: { type: 'string' },
                  },
                  required: ['word', 'category', 'hint', 'fact'],
                },
              },
            },
          });

          const rawText = interaction.output_text?.trim() || '[]';
          const parsed = JSON.parse(rawText) as Array<{
            word: string;
            category: string;
            hint: string;
            fact: string;
          }>;

          const validWords: GeneratedWord[] = [];
          for (const item of Array.isArray(parsed) ? parsed : []) {
            const cleaned = normalizePhrase(item.word);
            const parts = cleaned.split(' ').filter(Boolean);
            const letterCount = cleaned.replace(/\s/g, '').length;
            if (parts.length !== level) continue;
            if (letterCount < 3 || letterCount > 26) continue;
            if (excludeSet.has(cleaned)) continue;

            const normalizedCat = normalizePhrase(item.category);
            const finalCat =
              category !== 'CAMPURAN'
                ? category
                : VALID_CATEGORIES.has(normalizedCat)
                  ? normalizedCat
                  : 'SAINS';

            const hintText = String(item.hint || '').trim();
            const factText = String(item.fact || '').trim();
            if (!hintText || !factText) continue;

            excludeSet.add(cleaned);
            validWords.push({
              word: cleaned,
              category: finalCat,
              level,
              hint: hintText,
              fact: factText,
            });
          }

          // Extract url_citation sources if present
          const sources: Array<{ url: string; title?: string }> = [];
          const seenUrls = new Set<string>();
          for (const step of interaction.steps ?? []) {
            if (step.type === 'model_output') {
              for (const block of step.content ?? []) {
                if (block.type === 'text') {
                  for (const ann of block.annotations ?? []) {
                    if (ann.type === 'url_citation' && ann.url && !seenUrls.has(ann.url)) {
                      seenUrls.add(ann.url);
                      sources.push({ url: ann.url, title: ann.title });
                    }
                  }
                }
              }
            }
          }

          if (validWords.length > 0) {
            res.json({
              words: validWords,
              provider: 'internet-live',
              fetchedAt: new Date().toISOString(),
              sources: sources.slice(0, 5),
            });
            return;
          }
        } catch (geminiErr) {
          console.warn('Primary online generator failed, trying Wikipedia fallback:', geminiErr);
        }
      }

      // Live fallback to Indonesian Wikipedia REST search API
      const wikiResult = await fetchFromWikipediaFallback(category, level, count, excludeSet);
      res.json({
        words: wikiResult.words,
        provider: 'wikipedia-id',
        fetchedAt: new Date().toISOString(),
        sources: wikiResult.sources,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengambil kata baru dari internet';
      res.status(502).json({ error: message, words: [] });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, categories: VALID_CATEGORIES.size });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TEBAK HURUF server running on http://localhost:${PORT}`);
  });
}

void startServer();
