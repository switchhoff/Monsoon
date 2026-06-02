import type { MarketDay } from '../types';

export const MARKET_DAYS: MarketDay[] = [
  // ─── TIER 1 ──────────────────────────────────────────────────────────────────
  {
    id: 'MKT-1A', tier: 1,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
  },
  {
    id: 'MKT-1B', tier: 1,
    first:  [{ type: 'TRUST', faction: 'ANY', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    second: [{ type: 'RESOURCE', resource: 'GLD', amount: 3 }],
    third:  [{ type: 'RESOURCE', resource: 'GLD', amount: 2 }],
  },
  {
    id: 'MKT-1C', tier: 1,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'GLD', amount: 2 }],
  },
  {
    id: 'MKT-1D', tier: 1,
    first:  [{ type: 'TRUST', faction: 'ANY', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
  },

  // ─── TIER 2 ──────────────────────────────────────────────────────────────────
  {
    id: 'MKT-2A', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }, { type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
  },
  {
    id: 'MKT-2B', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }, { type: 'FLAG', space: 'FLOR-DE-LA-MAR' }],
    second: [{ type: 'RESOURCE', resource: 'MAP', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
  },
  {
    id: 'MKT-2C', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }, { type: 'FLAG', space: 'BOMBAY' }],
    second: [{ type: 'RESOURCE', resource: 'GLD', amount: 4 }],
    third:  [{ type: 'RESOURCE', resource: 'GLD', amount: 2 }],
  },
  {
    id: 'MKT-2D', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }, { type: 'FLAG', space: 'LAMU' }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
  },
  {
    id: 'MKT-2E', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }, { type: 'BURN' }],
    second: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    notes: '1st: trash card from hand for bonus',
  },
  {
    id: 'MKT-2F', tier: 2,
    first:  [{ type: 'TRUST', faction: 'ANY', amount: 1 }, { type: 'TRUST', faction: 'ANY', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    notes: '1st: gain Trust in 2 different factions',
  },
  {
    id: 'MKT-2G', tier: 2,
    first:  [{ type: 'TRUST', faction: 'ANY', amount: 1 }, { type: 'RESOURCE', resource: 'SCR', amount: 2 }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    third:  [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }],
  },
  {
    id: 'MKT-2H', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    notes: '1st: Yeoman of York board space bonus + SCR',
  },
  {
    id: 'MKT-2I', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'GLD', amount: 6 }],
    second: [{ type: 'RESOURCE', resource: 'GLD', amount: 4 }],
    third:  [{ type: 'RESOURCE', resource: 'GLD', amount: 2 }],
  },
  {
    id: 'MKT-2J', tier: 2,
    first:  [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 3 }],
    second: [{ type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
  },

  // ─── TIER 3 ──────────────────────────────────────────────────────────────────
  {
    id: 'MKT-3A', tier: 3,
    first:  [{ type: 'TRUST', faction: 'ANY', amount: 2 }, { type: 'RESOURCE', resource: 'SCR', amount: 1 }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 3 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 3 }],
  },
  {
    id: 'MKT-3B', tier: 3,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 2 }, { type: 'FLAG', space: 'BOMBAY' }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    third:  [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 2 }],
    notes: '2nd: choose 2 of SCR / IVR×2 / GLD×3',
  },
  {
    id: 'MKT-3C', tier: 3,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 2 }, { type: 'FLAG', space: 'FLOR-DE-LA-MAR' }],
    second: [{ type: 'RESOURCE', resource: 'IVR', amount: 5 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 3 }],
  },
  {
    id: 'MKT-3D', tier: 3,
    first:  [{ type: 'RESOURCE', resource: 'LGY', amount: 2 }, { type: 'FLAG', space: 'LAMU' }],
    second: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }, { type: 'RESOURCE', resource: 'IVR', amount: 3 }],
    third:  [{ type: 'RESOURCE', resource: 'IVR', amount: 3 }],
  },
];

export const MARKET_DAY_BY_ID = Object.fromEntries(MARKET_DAYS.map(m => [m.id, m])) as Record<string, MarketDay>;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Build shuffled market deck: 1×Tier1, 5×Tier2, 4×Tier3 (all) — total 10 cards. */
export function buildMarketDeck(): string[] {
  const tier1 = shuffle(MARKET_DAYS.filter(m => m.tier === 1).map(m => m.id));
  const tier2 = shuffle(MARKET_DAYS.filter(m => m.tier === 2).map(m => m.id));
  const tier3 = shuffle(MARKET_DAYS.filter(m => m.tier === 3).map(m => m.id));
  return [
    ...tier1.slice(0, 1),  // 1 random Tier 1
    ...tier2.slice(0, 5),  // 5 random Tier 2
    ...tier3,              // all 4 Tier 3
  ];
}
