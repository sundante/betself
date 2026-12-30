import {
  BingoTile,
  DailyTask,
  GridSize,
  RealityCheckItem,
  RealityCheckResult,
  TileCategory,
  VibeId,
} from '../types/betself';

interface RawTileTemplate {
  emoji: string;
  text: string;
  category: TileCategory;
}

const VIBE_POOLS: Record<VibeId, RawTileTemplate[]> = {
  career: [
    { emoji: '💼', text: 'Ask for the raise', category: 'goal' },
    { emoji: '📅', text: 'Decline 3 pointless meetings', category: 'habit' },
    { emoji: '🧠', text: 'Stop replying at 11 PM', category: 'habit' },
    { emoji: '🚀', text: 'Ship 1 flagship project', category: 'goal' },
    { emoji: '☕', text: 'Actually take lunch breaks', category: 'habit' },
    { emoji: '🤝', text: 'Coffee with 4 mentors', category: 'goal' },
    { emoji: '🎤', text: 'Speak up in big rooms', category: 'goal' },
    { emoji: '🔕', text: 'Mute Slack on weekends', category: 'wildcard' },
    { emoji: '📄', text: 'Update resume before panic', category: 'wildcard' },
    { emoji: '🧾', text: 'Keep a weekly brag doc', category: 'habit' },
    { emoji: '✈️', text: 'Use every PTO day', category: 'goal' },
    { emoji: '🧊', text: 'Zero Sunday Scaries', category: 'wildcard' },
    { emoji: '🎯', text: 'Finish top 1 task by noon', category: 'habit' },
    { emoji: '💬', text: 'Say no without a 5-line essay', category: 'wildcard' },
    { emoji: '📚', text: 'Learn 1 scary new skill', category: 'goal' },
    { emoji: '🏆', text: 'Get poached or promoted', category: 'goal' },
  ],
  'soft-life': [
    { emoji: '🕯️', text: 'In bed by 10:30 PM', category: 'habit' },
    { emoji: '📵', text: 'No phone first 20 mins', category: 'habit' },
    { emoji: '🌿', text: '15-min sunlight walk daily', category: 'habit' },
    { emoji: '📖', text: 'Read 12 books for fun', category: 'goal' },
    { emoji: '🍵', text: 'Make matcha at home', category: 'habit' },
    { emoji: '🌊', text: 'Solo weekend recharge trip', category: 'goal' },
    { emoji: '🫧', text: 'Cancel plans guilt-free', category: 'wildcard' },
    { emoji: '🧘', text: 'Protect my peace ruthlessly', category: 'goal' },
    { emoji: '🪴', text: 'Keep 1 plant alive all year', category: 'wildcard' },
    { emoji: '🛁', text: 'Zero doomscrolling in bed', category: 'wildcard' },
    { emoji: '🍳', text: 'Cook 3 real dinners/week', category: 'goal' },
    { emoji: '🎧', text: 'Romanticize boring errands', category: 'wildcard' },
    { emoji: '💧', text: 'Drink water before coffee', category: 'habit' },
    { emoji: '🎨', text: 'Hobby with zero monetization', category: 'goal' },
    { emoji: '💌', text: 'Call mom every Sunday', category: 'habit' },
    { emoji: '✨', text: 'Leave drama in 2026', category: 'wildcard' },
  ],
  fitness: [
    { emoji: '🏋️', text: 'Actually use the gym pass', category: 'goal' },
    { emoji: '🏃', text: 'Run a 5K without crying', category: 'goal' },
    { emoji: '🚶', text: '8,000 steps most days', category: 'habit' },
    { emoji: '🥗', text: 'Eat protein at breakfast', category: 'habit' },
    { emoji: '💧', text: 'Refill the emotional water bottle', category: 'wildcard' },
    { emoji: '🧘', text: 'Stretch for 10 mins nightly', category: 'habit' },
    { emoji: '😴', text: '7.5 hours sleep average', category: 'goal' },
    { emoji: '💪', text: 'First unassisted pull-up', category: 'goal' },
    { emoji: '👟', text: 'Buy shoes, actually run', category: 'wildcard' },
    { emoji: '🥤', text: 'Cut 2 AM snack raids', category: 'wildcard' },
    { emoji: '🚴', text: 'Try 1 intimidating class', category: 'goal' },
    { emoji: '🩹', text: 'Respect rest days', category: 'habit' },
    { emoji: '🍳', text: 'Sunday meal prep 10x', category: 'goal' },
    { emoji: '🧊', text: 'Survive a cold plunge', category: 'wildcard' },
    { emoji: '🫀', text: 'Lower resting heart rate', category: 'goal' },
    { emoji: '🪞', text: 'Post zero humble-brag gym pics', category: 'wildcard' },
  ],
  money: [
    { emoji: '💸', text: '3-month emergency fund', category: 'goal' },
    { emoji: '📦', text: 'Zero 1 AM impulse carts', category: 'wildcard' },
    { emoji: '🧾', text: 'Cancel zombie subscriptions', category: 'habit' },
    { emoji: '📈', text: 'Auto-invest every payday', category: 'habit' },
    { emoji: '🍱', text: 'Stop $24 delivery lunches', category: 'wildcard' },
    { emoji: '🏦', text: 'Check bank app without fear', category: 'wildcard' },
    { emoji: '💰', text: 'Save first, spend leftovers', category: 'habit' },
    { emoji: '📊', text: '10-min Sunday money audit', category: 'habit' },
    { emoji: '🛍️', text: '48-hour rule before buying', category: 'habit' },
    { emoji: '💳', text: 'Pay credit card in full', category: 'goal' },
    { emoji: '✈️', text: 'Cash-fund 1 dream trip', category: 'goal' },
    { emoji: '☕', text: 'Iced coffee at home 4x/wk', category: 'habit' },
    { emoji: '🏠', text: 'Sell 10 unused things', category: 'goal' },
    { emoji: '📉', text: 'No-spend weekend monthly', category: 'goal' },
    { emoji: '🧠', text: 'Negotiate 1 recurring bill', category: 'goal' },
    { emoji: '🪙', text: 'Stop saying "I deserve this"', category: 'wildcard' },
  ],
  builder: [
    { emoji: '🚀', text: 'Ship before it feels ready', category: 'goal' },
    { emoji: '🌐', text: 'Zero new unused domains', category: 'wildcard' },
    { emoji: '💰', text: 'First $1 from internet', category: 'goal' },
    { emoji: '✍️', text: 'Post 20 build-in-public logs', category: 'habit' },
    { emoji: '🛠️', text: 'Kill 1 zombie side project', category: 'wildcard' },
    { emoji: '🗣️', text: 'Talk to 15 real users', category: 'goal' },
    { emoji: '⏱️', text: '30-min deep build daily', category: 'habit' },
    { emoji: '🧪', text: 'Launch on Product Hunt', category: 'goal' },
    { emoji: '🧹', text: 'Close 50 browser tabs', category: 'wildcard' },
    { emoji: '📦', text: 'Finish the MVP in 14 days', category: 'goal' },
    { emoji: '🤖', text: 'Automate 1 boring weekly chore', category: 'habit' },
    { emoji: '📓', text: 'Write specs before coding', category: 'habit' },
    { emoji: '👀', text: 'Stop redesigning the logo', category: 'wildcard' },
    { emoji: '🔥', text: '100 paying users milestone', category: 'goal' },
    { emoji: '🤝', text: 'DM 5 builders I admire', category: 'habit' },
    { emoji: '😴', text: 'No 3 AM refactors', category: 'wildcard' },
  ],
  chaos: [
    { emoji: '🎲', text: 'Say yes to 1 weird invite', category: 'wildcard' },
    { emoji: '✈️', text: 'Book a spontaneous flight', category: 'goal' },
    { emoji: '📱', text: 'Text back within 24 hours', category: 'wildcard' },
    { emoji: '🍜', text: 'Cook 1 viral recipe well', category: 'habit' },
    { emoji: '🎤', text: 'Sing karaoke completely sober', category: 'wildcard' },
    { emoji: '📵', text: '24 hours offline once', category: 'habit' },
    { emoji: '🌅', text: 'Watch a sunrise on purpose', category: 'goal' },
    { emoji: '💬', text: 'Send the risky text', category: 'wildcard' },
    { emoji: '📸', text: 'Print 20 real photos', category: 'goal' },
    { emoji: '🚶', text: 'Walk somewhere new weekly', category: 'habit' },
    { emoji: '🧠', text: 'Quit 1 toxic group chat', category: 'wildcard' },
    { emoji: '🎸', text: 'Be bad at a new hobby', category: 'goal' },
    { emoji: '😴', text: 'Fix sleep schedule (for real)', category: 'habit' },
    { emoji: '💌', text: 'Host 1 chaotic dinner night', category: 'goal' },
    { emoji: '💸', text: 'Track money for 30 days', category: 'habit' },
    { emoji: '🏆', text: 'Surprise everyone in Q4', category: 'goal' },
  ],
};

function makeId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clampWords(text: string, maxWords = 6): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  const words = cleaned.split(' ');
  if (words.length <= maxWords) return cleaned;
  return words.slice(0, maxWords).join(' ');
}

function extractCustomTiles(input: string): RawTileTemplate[] {
  if (!input.trim()) return [];
  const pieces = input
    .split(/[,.\n;!?]+|\band\b/gi)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4);

  const emojiMap: Array<[RegExp, string, TileCategory]> = [
    [/gym|run|fit|workout|weight|abs|walk/i, '💪', 'goal'],
    [/money|save|debt|invest|spend|budget|uber|coffee/i, '💸', 'goal'],
    [/sleep|bed|scroll|phone|tiktok|insta|doom/i, '📵', 'wildcard'],
    [/job|career|promo|raise|work|boss|client/i, '💼', 'goal'],
    [/ship|app|code|build|startup|launch|saas/i, '🚀', 'goal'],
    [/read|book|write|journal|study|learn/i, '📖', 'habit'],
    [/travel|trip|japan|europe|flight|beach/i, '✈️', 'goal'],
    [/cook|eat|sugar|junk|diet|water/i, '🥗', 'habit'],
    [/quit|stop|leave|less|no more/i, '🚫', 'wildcard'],
  ];

  const custom: RawTileTemplate[] = [];
  for (const piece of pieces.slice(0, 4)) {
    const match = emojiMap.find(([regex]) => regex.test(piece));
    const emoji = match ? match[1] : '🎯';
    const category: TileCategory = match ? match[2] : 'goal';
    const formatted = clampWords(
      piece.charAt(0).toUpperCase() + piece.slice(1).replace(/^i want to /i, '')
    );
    if (formatted.length >= 4) {
      custom.push({ emoji, text: formatted, category });
    }
  }
  return custom;
}

async function callServerAI<T>(
  action: 'bingo' | 'reality-check' | 'voice-reset',
  payload: Record<string, unknown>
): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload }),
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function generateBingoCard(
  input: string,
  gridSize: GridSize,
  vibe: VibeId
): Promise<BingoTile[]> {
  const count = gridSize * gridSize;

  // Attempt live Gemini backend if available and user supplied personal prompt
  if (input.trim().length > 0) {
    const remote = await callServerAI<{ tiles?: RawTileTemplate[] }>('bingo', {
      input,
      gridSize,
      vibe,
    });
    if (remote?.tiles && remote.tiles.length >= count) {
      return remote.tiles.slice(0, count).map((t) => ({
        id: makeId('tile'),
        emoji: t.emoji || '✨',
        text: clampWords(t.text || 'Big 2027 energy'),
        category: t.category || 'goal',
        done: false,
      }));
    }
  }

  // Rich offline/local generator (40% goals, 30% habits, 30% wildcards)
  const pool = VIBE_POOLS[vibe] || VIBE_POOLS.chaos;
  const customTiles = extractCustomTiles(input);

  const goals = shuffle(pool.filter((t) => t.category === 'goal'));
  const habits = shuffle(pool.filter((t) => t.category === 'habit'));
  const wildcards = shuffle(pool.filter((t) => t.category === 'wildcard'));

  const targetGoals = Math.max(1, Math.round(count * 0.4) - customTiles.length);
  const targetHabits = Math.round(count * 0.3);
  const targetWildcards = Math.max(1, count - customTiles.length - targetGoals - targetHabits);

  const selected: RawTileTemplate[] = [
    ...customTiles,
    ...goals.slice(0, targetGoals),
    ...habits.slice(0, targetHabits),
    ...wildcards.slice(0, targetWildcards),
  ];

  // Fill any shortfall from remaining pool
  const usedTexts = new Set(selected.map((s) => s.text.toLowerCase()));
  for (const item of shuffle(pool)) {
    if (selected.length >= count) break;
    if (!usedTexts.has(item.text.toLowerCase())) {
      selected.push(item);
      usedTexts.add(item.text.toLowerCase());
    }
  }

  return shuffle(selected.slice(0, count)).map((t) => ({
    id: makeId('tile'),
    emoji: t.emoji,
    text: t.text,
    category: t.category,
    done: false,
  }));
}

export function rerollSingleTile(vibe: VibeId, existingTexts: string[]): BingoTile {
  const existingSet = new Set(existingTexts.map((t) => t.toLowerCase()));
  const pool = [...VIBE_POOLS[vibe], ...VIBE_POOLS.chaos];
  const candidates = shuffle(pool).filter((t) => !existingSet.has(t.text.toLowerCase()));
  const pick = candidates[0] || { emoji: '✨', text: 'Surprise plot twist', category: 'wildcard' as TileCategory };
  return {
    id: makeId('tile'),
    emoji: pick.emoji,
    text: pick.text,
    category: pick.category,
    done: false,
  };
}

export async function generateRealityCheck(
  tiles: BingoTile[],
  customLines?: string[]
): Promise<RealityCheckResult> {
  const sourceItems =
    customLines && customLines.length > 0
      ? customLines.map((line) => ({ emoji: '🎯', text: clampWords(line, 7) }))
      : tiles.slice(0, 5).map((t) => ({ emoji: t.emoji, text: t.text }));

  const remote = await callServerAI<Omit<RealityCheckResult, 'generatedAt'>>('reality-check', {
    tiles: sourceItems,
  });
  if (remote && typeof remote.delusionScore === 'number' && Array.isArray(remote.items)) {
    return {
      ...remote,
      generatedAt: new Date().toISOString(),
    };
  }

  // Sharp, funny offline Resolution Autopsy
  const roastsByPattern: Array<[RegExp, number, string]> = [
    [/gym|run|5k|pull-up|workout|fit|cold plunge/i, 22, 'One chilly Tuesday morning and those sneakers become decor.'],
    [/sleep|10:30|bed|sunrise|5 am/i, 19, 'Your 11:45 PM TikTok thumb has other plans.'],
    [/phone|scroll|offline|slack|screen/i, 17, 'Bold words from someone checking notifications mid-sentence.'],
    [/money|save|invest|cart|delivery|coffee|spend|bill/i, 31, 'Survives until your first bad Wednesday treats-yourself spiral.'],
    [/ship|launch|domain|mvp|users|build|code/i, 38, '90% chance you spend week two picking a new font instead.'],
    [/read|book|cook|meal prep|plant/i, 44, 'Strong January energy; February takeout is undefeated.'],
    [/raise|job|promoted|meeting|pto|say no/i, 58, 'Actually doable if you stop apologizing in Slack threads.'],
  ];

  const fallbackRoasts = [
    'Sounds heroic right now. Let’s check back on Jan 9.',
    'Ambitious. Needs a calendar block, not just vibes.',
    'Honestly? You might actually pull this one off.',
    'High drama, medium odds. Respect the confidence.',
    'Your future self is already negotiating this down by 50%.',
  ];

  const items: RealityCheckItem[] = sourceItems.map((item, idx) => {
    const matched = roastsByPattern.find(([rx]) => rx.test(item.text));
    if (matched) {
      return {
        tileText: item.text,
        emoji: item.emoji,
        survivalOdds: matched[1],
        verdict: matched[2],
      };
    }
    const odds = 28 + ((item.text.length * 7 + idx * 13) % 48);
    return {
      tileText: item.text,
      emoji: item.emoji,
      survivalOdds: odds,
      verdict: fallbackRoasts[idx % fallbackRoasts.length],
    };
  });

  const avgSurvival =
    items.reduce((sum, item) => sum + item.survivalOdds, 0) / Math.max(1, items.length);
  const delusionScore = Math.min(96, Math.max(42, Math.round(108 - avgSurvival)));

  const quitScenarios = [
    { date: 'Jan 6, 7:14 AM', reason: 'First rainy Tuesday alarm' },
    { date: 'Jan 8, 9:42 PM', reason: 'Quitter’s Day takeout relapse' },
    { date: 'Jan 11, 2:15 PM', reason: 'Sunday couch gravity' },
    { date: 'Jan 14, 11:08 PM', reason: '“Just one more video” incident' },
  ];
  const scenario = quitScenarios[delusionScore % quitScenarios.length];

  const delusionLabel =
    delusionScore >= 82
      ? 'Certified Delusional'
      : delusionScore >= 68
        ? 'Optimistically Unhinged'
        : 'Dangerously Realistic';

  const summaryRoast =
    delusionScore >= 80
      ? 'You wrote a whole movie montage for a person who hits snooze three times.'
      : delusionScore >= 65
        ? 'Half genuinely smart, half pure New Year’s Eve adrenaline.'
        : 'Suspiciously grounded. Shrink these by 20% and you actually win 2027.';

  return {
    delusionScore,
    delusionLabel,
    predictedQuitDate: scenario.date,
    predictedQuitReason: scenario.reason,
    summaryRoast,
    items,
    generatedAt: new Date().toISOString(),
  };
}

export function deDelusionizeIntoTasks(tiles: BingoTile[]): DailyTask[] {
  const openTiles = tiles.filter((t) => !t.done).slice(0, 3);
  const hints = ['8:30 AM', '1:15 PM', '9:30 PM'];

  const shrinkTask = (text: string): string => {
    if (/gym|run|fit|workout|pull-up|5k/i.test(text)) return '10-min walk or stretch (zero heroics)';
    if (/sleep|bed|scroll|phone/i.test(text)) return 'Plug phone in across room at 10:30 PM';
    if (/money|save|cart|delivery|coffee|spend/i.test(text)) return 'Pack lunch or skip 1 impulse order';
    if (/ship|launch|build|mvp|code/i.test(text)) return '20-min focused build block (no tweaking logos)';
    if (/read|book/i.test(text)) return 'Read 5 pages before checking messages';
    if (/cook|meal|protein|water/i.test(text)) return '1 glass of water + real breakfast';
    return `15-min tiny step toward "${clampWords(text, 4)}"`;
  };

  if (openTiles.length === 0) {
    return [
      {
        id: makeId('task'),
        title: 'Pick 1 small win for tomorrow morning',
        timeHint: '8:30 AM',
        done: false,
        source: 'reality-check',
      },
      {
        id: makeId('task'),
        title: '15-min distraction-free sprint',
        timeHint: '1:00 PM',
        done: false,
        source: 'reality-check',
      },
      {
        id: makeId('task'),
        title: 'Wind down 20 mins earlier tonight',
        timeHint: '10:00 PM',
        done: false,
        source: 'reality-check',
      },
    ];
  }

  return openTiles.map((tile, idx) => ({
    id: makeId('task'),
    title: shrinkTask(tile.text),
    timeHint: hints[idx % hints.length],
    done: false,
    linkedTileId: tile.id,
    source: 'reality-check',
  }));
}

export interface VoiceTriageOutput {
  energyLevel: 'low' | 'medium' | 'high';
  aiNote: string;
  tasks: DailyTask[];
  suggestedTileId?: string;
  suggestedTileAction?: string;
}

export async function processDailyVoiceCheckIn(
  transcript: string,
  currentTiles: BingoTile[]
): Promise<VoiceTriageOutput> {
  const remote = await callServerAI<{
    energyLevel?: 'low' | 'medium' | 'high';
    aiNote?: string;
    tasks?: Array<{ title: string; timeHint: string; linkedTileId?: string }>;
    suggestedTileId?: string;
    suggestedTileAction?: string;
  }>('voice-reset', {
    transcript,
    tiles: currentTiles.map((t) => ({ id: t.id, text: t.text, done: t.done })),
  });

  if (remote?.tasks && remote.tasks.length > 0) {
    return {
      energyLevel: remote.energyLevel || 'medium',
      aiNote: remote.aiNote || 'Adjusted tomorrow to match your real battery.',
      tasks: remote.tasks.slice(0, 3).map((t) => ({
        id: makeId('task'),
        title: t.title,
        timeHint: t.timeHint || 'Flexible',
        done: false,
        linkedTileId: t.linkedTileId || undefined,
        source: 'voice',
      })),
      suggestedTileId: remote.suggestedTileId || undefined,
      suggestedTileAction: remote.suggestedTileAction || undefined,
    };
  }

  // Smart local voice check-in parser
  const lower = transcript.toLowerCase();
  const isTired = /tired|exhaust|5 hour|4 hour|bad sleep|burnout|skipped|drained|sick|stressed/.test(lower);
  const isHighEnergy = /crushed|finished|great|pumped|energized|gym|ran|shipped|proud/.test(lower);
  const energyLevel: 'low' | 'medium' | 'high' = isTired
    ? 'low'
    : isHighEnergy
      ? 'high'
      : 'medium';

  const tasks: DailyTask[] = [];

  if (/gym|workout|run|skip/.test(lower)) {
    tasks.push({
      id: makeId('task'),
      title: isTired ? '12-min stretch or easy walk (Never Miss Twice)' : '30-min movement session',
      timeHint: '8:00 AM',
      done: false,
      source: 'voice',
    });
  } else {
    tasks.push({
      id: makeId('task'),
      title: isTired ? '10-min morning sunlight walk' : '25-min deep focus block before Slack',
      timeHint: '8:30 AM',
      done: false,
      source: 'voice',
    });
  }

  if (/deck|work|client|code|ship|email|project|meeting/.test(lower)) {
    tasks.push({
      id: makeId('task'),
      title: '20-min clean wrap-up on top work deliverable',
      timeHint: '11:00 AM',
      done: false,
      source: 'voice',
    });
  } else {
    tasks.push({
      id: makeId('task'),
      title: 'One 20-min priority block — phone in another room',
      timeHint: '1:30 PM',
      done: false,
      source: 'voice',
    });
  }

  if (/sleep|late|scroll|tired|5 hour|4 hour/.test(lower)) {
    tasks.push({
      id: makeId('task'),
      title: 'Screens down & in bed by 10:30 PM',
      timeHint: '10:15 PM',
      done: false,
      source: 'voice',
    });
  } else {
    tasks.push({
      id: makeId('task'),
      title: '30-sec evening reset + prep tomorrow’s 1 win',
      timeHint: '9:30 PM',
      done: false,
      source: 'voice',
    });
  }

  // Find best matching open Bingo tile
  const openTiles = currentTiles.filter((t) => !t.done);
  const words = lower.split(/\W+/).filter((w) => w.length > 3);
  let matchedTile = openTiles.find((tile) =>
    words.some((w) => tile.text.toLowerCase().includes(w))
  );
  if (!matchedTile && openTiles.length > 0) {
    matchedTile = openTiles[0];
  }

  const aiNote =
    energyLevel === 'low'
      ? 'Low battery day logged — zero guilt. I shrunk tomorrow so you protect momentum without burning out.'
      : energyLevel === 'high'
        ? 'Solid momentum today. Locked in a clean Top 3 so tomorrow rides the same wave.'
        : 'Got it. Trimmed the noise down to 3 realistic wins for tomorrow.';

  return {
    energyLevel,
    aiNote,
    tasks,
    suggestedTileId: matchedTile?.id,
    suggestedTileAction: matchedTile
      ? `Counts as progress on "${matchedTile.text}" — tap to stamp or log.`
      : undefined,
  };
}
