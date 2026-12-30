// Vercel Serverless Function: Secure Gemini API proxy with in-memory IP rate limiting
// Set GEMINI_API_KEY in Vercel Environment Variables.
// Zero client-side API keys; returns strict JSON for BetSelf AI endpoints.

interface IncomingRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: {
    action?: 'bingo' | 'reality-check' | 'voice-reset';
    payload?: Record<string, unknown>;
  };
}

interface OutgoingResponse {
  status: (code: number) => OutgoingResponse;
  setHeader: (name: string, value: string) => void;
  json: (data: unknown) => void;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 18;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

const SYSTEM_RULES = `You are BetSelf's editorial AI — a sharp, warm, witty best friend.
Rules:
- Short, punchy phrases. Specific, modern, and uncomfortably relatable.
- ZERO corporate fluff, ZERO motivational-poster cliches.
- STRICTLY BANNED WORDS: delve, unleash, elevate, embark, journey, transformative, unlock, synergy, empower.
- Return ONLY valid JSON matching the exact requested schema.`;

function buildPrompt(action: string, payload: Record<string, unknown>): string {
  if (action === 'bingo') {
    const gridSize = payload.gridSize === 4 ? 4 : 3;
    const count = gridSize * gridSize;
    const vibe = String(payload.vibe || 'chaos');
    const userInput = String(payload.input || '');
    return `${SYSTEM_RULES}

Generate a ${gridSize}x${gridSize} (${count} tiles) 2027 Bingo Card.
Vibe: "${vibe}"
User personal input: "${userInput}"
Mix: ~40% real goals ("goal"), ~30% tiny realistic micro-habits ("habit"), ~30% funny, painfully accurate wildcards ("wildcard").
Each tile text MUST be 2 to 6 words max for instant Story readability.
Return JSON:
{
  "tiles": [
    { "emoji": "🔥", "text": "Short punchy goal", "category": "goal" }
  ]
}`;
  }

  if (action === 'reality-check') {
    const tiles = Array.isArray(payload.tiles) ? payload.tiles : [];
    return `${SYSTEM_RULES}

Perform a witty 2027 Resolution Autopsy ("Quitter's Day" roast) on these Bingo tiles:
${JSON.stringify(tiles)}

Return JSON:
{
  "delusionScore": 78,
  "delusionLabel": "Optimistically Unhinged",
  "predictedQuitDate": "Jan 7, 7:14 AM",
  "predictedQuitReason": "First rainy Tuesday alarm",
  "summaryRoast": "One sharp 1-sentence roast.",
  "items": [
    { "tileText": "Tile text", "emoji": "💪", "survivalOdds": 24, "verdict": "Sharp 1-liner verdict." }
  ]
}`;
  }

  const transcript = String(payload.transcript || '');
  const tiles = Array.isArray(payload.tiles) ? payload.tiles : [];
  return `${SYSTEM_RULES}

User's 30-second daily check-in: "${transcript}"
User's 2027 Bingo tiles: ${JSON.stringify(tiles)}

Triage their energy with compassion and zero streak-guilt ("Never Miss Twice").
Return JSON:
{
  "energyLevel": "low" | "medium" | "high",
  "aiNote": "Warm, witty 1-sentence response.",
  "tasks": [
    { "title": "Tiny doable action", "timeHint": "8:00 AM", "linkedTileId": "optional-id-or-empty" }
  ],
  "suggestedTileId": "optional-matching-tile-id-or-empty",
  "suggestedTileAction": "Short reason why this tile progressed"
}`;
}

export default async function handler(req: IncomingRequest, res: OutgoingResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded || 'unknown').split(',')[0].trim();

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: 'Too many requests. Take a breath and try again in a minute.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured; use client offline engine.' });
  }

  const action = req.body?.action;
  const payload = req.body?.payload || {};

  if (!action || !['bingo', 'reality-check', 'voice-reset'].includes(action)) {
    return res.status(400).json({ error: 'Invalid action' });
  }

  try {
    const prompt = buildPrompt(action, payload);
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.9,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: `Upstream Gemini error (${upstream.status})` });
    }

    const data = (await upstream.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response from Gemini' });
    }

    const parsed = JSON.parse(rawText);
    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
}
