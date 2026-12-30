import { ChallengePayload } from '../types/betself';

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToUtf8(base64Url: string): string {
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengeLink(payload: ChallengePayload): string {
  const compact = {
    n: payload.creatorName.trim() || 'Alex',
    v: payload.vibe,
    g: payload.gridSize,
    th: payload.theme,
    t: payload.tiles.map((tile) => [tile.id, tile.emoji, tile.text, tile.done ? 1 : 0]),
  };
  const encoded = utf8ToBase64Url(JSON.stringify(compact));
  const origin =
    typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://betself.app/';
  return `${origin}?challenge=${encoded}`;
}

export function decodeChallengeFromUrl(search: string): ChallengePayload | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('challenge');
    if (!raw) return null;

    const json = base64UrlToUtf8(raw);
    const parsed = JSON.parse(json) as {
      n?: string;
      v?: ChallengePayload['vibe'];
      g?: ChallengePayload['gridSize'];
      th?: ChallengePayload['theme'];
      t?: Array<[string, string, string, number]>;
    };

    if (!Array.isArray(parsed.t) || parsed.t.length < 9) return null;

    return {
      creatorName: parsed.n || 'A Friend',
      vibe: parsed.v || 'chaos',
      gridSize: parsed.g === 4 ? 4 : 3,
      theme: parsed.th || 'warm-cream',
      tiles: parsed.t.map(([id, emoji, text, done], idx) => ({
        id: id || `c-${idx}`,
        emoji: emoji || '✨',
        text: text || 'Mystery Goal',
        done: done === 1,
      })),
    };
  } catch {
    return null;
  }
}

export function getChallengeStorageKey(payload: ChallengePayload): string {
  const sig = payload.tiles
    .slice(0, 4)
    .map((t) => t.text.slice(0, 8))
    .join('|');
  return `betself_votes_${payload.creatorName}_${sig}`;
}
