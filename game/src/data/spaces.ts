import type { BoardSpace } from '../types';

export const SPACES: BoardSpace[] = [
  // ── Faction: East India Trading Company ─────────────────────────────────────
  {
    id: 'CHARTER-RIGHTS', name: 'Charter Rights', colour: 'FACTION', faction: 'EI', agentLimit: 1,
    // Free — gives player one Company Charter card directly to their discard pile
    onAgentPlace: [
      { type: 'TRUST', faction: 'EI', amount: 1 },
      { type: 'GAIN_CARD', cardId: 'S2' }, // Company Charter → player discard
    ],
  },
  {
    id: 'TRADING-EXP', name: 'Trading Expedition', colour: 'FACTION', faction: 'EI', agentLimit: 1,
    isPort: true,  // PORT — can commit any/all of the 5 cargo gained here to market
    cost: { resource: 'IVR', amount: 6 },
    onAgentPlace: [
      { type: 'TRUST', faction: 'EI', amount: 1 },
      { type: 'RESOURCE', resource: 'CGO', amount: 5 },
      { type: 'RESOURCE', resource: 'MAP', amount: 2 },
    ],
  },

  // ── Faction: Omani Empire ────────────────────────────────────────────────────
  {
    id: 'COURT-WHISPERS', name: 'Court Whispers', colour: 'FACTION', faction: 'OM', agentLimit: 1,
    // Free — grants a secret card (draw from Secrets deck)
    onAgentPlace: [
      { type: 'TRUST', faction: 'OM', amount: 1 },
      { type: 'RESOURCE', resource: 'SCR', amount: 1 },
    ],
  },
  {
    id: 'POLITICAL-PURGE', name: 'Political Purge', colour: 'FACTION', faction: 'OM', agentLimit: 1,
    cost: { resource: 'IVR', amount: 2 },
    // Trash one card from hand or visible played area, then draw 2 from deck
    onAgentPlace: [
      { type: 'TRUST', faction: 'OM', amount: 1 },
      { type: 'TRASH_DRAW', drawCount: 2 },
    ],
  },

  // ── Faction: Crown / England ─────────────────────────────────────────────────
  {
    id: 'CROWN-LEVY', name: 'Crown Levy', colour: 'FACTION', faction: 'CR', agentLimit: 1,
    // Free — simple gold income
    onAgentPlace: [
      { type: 'TRUST', faction: 'CR', amount: 1 },
      { type: 'RESOURCE', resource: 'GLD', amount: 2 },
    ],
  },
  {
    id: 'ROYAL-EXCHANGE', name: 'Royal Exchange', colour: 'FACTION', faction: 'CR', agentLimit: 1,
    cost: { resource: 'IVR', amount: 4 },
    // NOT a port — cargo goes to stall only, cannot be committed to market here
    onAgentPlace: [
      { type: 'TRUST', faction: 'CR', amount: 1 },
      { type: 'RESOURCE', resource: 'GLD', amount: 5 },
      { type: 'RESOURCE', resource: 'CGO', amount: 2 },
    ],
  },

  // ── Faction: The Swallow / Pirates ──────────────────────────────────────────
  {
    id: 'UNCHARTED-WATERS', name: 'Uncharted Waters', colour: 'FACTION', faction: 'SW', agentLimit: 1,
    // Free — grants navigation charts
    onAgentPlace: [
      { type: 'TRUST', faction: 'SW', amount: 1 },
      { type: 'RESOURCE', resource: 'MAP', amount: 1 },
    ],
  },
  {
    id: 'SECRET-CHANNEL', name: 'Secret Channel', colour: 'FACTION', faction: 'SW', agentLimit: 1,
    isPort: true,  // PORT — the 2 cargo can be committed to market here
    cost: { resource: 'MAP', amount: 1 },
    onAgentPlace: [
      { type: 'TRUST', faction: 'SW', amount: 1 },
      { type: 'RESOURCE', resource: 'CGO', amount: 2 },
    ],
  },

  // ── Dark Blue: Indian Ocean ────────────────────────────────────────────────
  {
    id: 'LETTER-OF-MARQUE', name: 'Letter of Marque', colour: 'DARK_BLUE', agentLimit: 1,
    oncePerGame: true, // player may only visit once per game
    cost: { resource: 'GLD', amount: 5 },
    onAgentPlace: [
      { type: 'PERM_INFLUENCE', amount: 2 }, // permanently +2 influence every HARBOUR
    ],
  },
  {
    id: 'SHIP-OF-THE-LINE', name: 'Ship of the Line', colour: 'DARK_BLUE', agentLimit: 1,
    cost: { resource: 'GLD', amount: 2 },
    onAgentPlace: [
      { type: 'DRAW', amount: 1 }, // draw 1 card to hand
      { type: 'AGT' },             // extra agent this round (Sail only; resets after HARBOUR)
    ],
  },
  {
    id: 'MARKET-PURCHASE', name: 'Market Purchase', colour: 'DARK_BLUE', agentLimit: 1,
    // NOT a port — 4 cargo goes to stall only, cannot be committed to market
    cost: { resource: 'GLD', amount: 4 },
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'CGO', amount: 4 },
    ],
  },
  {
    id: 'NAVAL-ACQUISITION', name: 'Naval Acquisition', colour: 'DARK_BLUE', agentLimit: 1,
    oncePerGame: true, // player may only visit once per game
    cost: { resource: 'GLD', amount: 8 },
    onAgentPlace: [
      { type: 'PERM_AGENT' }, // permanently unlocks 3rd agent ship for this player
    ],
  },
  {
    id: 'LEADENHALL-STREET', name: 'Leadenhall Street', colour: 'DARK_BLUE', agentLimit: 1,
    // Free. NOT a port — cargo goes to stall only.
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'CGO', amount: 1 },
      { type: 'TEMP_INFLUENCE', amount: 1 }, // +1 influence for this round's HARBOUR only
    ],
  },

  // ── Purple: Port Cities ────────────────────────────────────────────────────
  {
    id: 'MUSCAT', name: 'Muscat', colour: 'PURPLE', agentLimit: 1, isPort: true,
    cost: { resource: 'MAP', amount: 2 },
    onAgentPlace: [
      { type: 'DRAW', amount: 3 }, // draw 3 cards to hand
      // isPort: existing cargo (up to 2) can be pushed to market from stall
    ],
  },
  {
    id: 'BOMBAY', name: 'Bombay', colour: 'PURPLE', agentLimit: 1, isFlag: true, isPort: true,
    // Flag: controller gains +1 GLD when any agent visits. Free.
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'CGO', amount: 1 },
      { type: 'DRAW', amount: 1 },
    ],
  },
  {
    id: 'LAMU', name: 'Lamu', colour: 'PURPLE', agentLimit: 1, isFlag: true, isPort: true,
    // Flag: controller gains +1 GLD when any agent visits. Free.
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'CGO', amount: 1 },
      { type: 'RESOURCE', resource: 'SCR', amount: 1 },
    ],
  },
  {
    id: 'ZANZIBAR', name: 'Zanzibar', colour: 'PURPLE', agentLimit: 1, isPort: true,
    // Locked: player must have SW trust ≥ 2. Free.
    trustGate: { faction: 'SW', minLevel: 2 },
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'CGO', amount: 1 },
      { type: 'RESOURCE', resource: 'MAP', amount: 1 },
    ],
  },

  // ── Orange: Ivory & Trade Routes ─────────────────────────────────────────────
  {
    id: 'CAPE-TOWN', name: 'Cape Town', colour: 'ORANGE', agentLimit: 1, isPort: true,
    cost: { resource: 'MAP', amount: 2 },
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'IVR', amount: 3 },
    ],
  },
  {
    id: 'FORT-PROVIDENCE', name: 'Fort Providence', colour: 'ORANGE', agentLimit: 1, isPort: true,
    cost: { resource: 'MAP', amount: 1 },
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'IVR', amount: 2 },
    ],
  },
  {
    id: 'FLOR-DE-LA-MAR', name: 'Flor de la Mar', colour: 'ORANGE', agentLimit: 1, isFlag: true, isPort: true,
    // Flag: controller gains +1 IVR when any agent visits
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'IVR', amount: 1 },
    ],
  },
  {
    id: 'SELL-IVORY', name: 'Sell Ivory', colour: 'ORANGE', agentLimit: 1,
    // Requires IVR ≥ 2. Player chooses: 2→6 GLD | 3→8 GLD | 4→10 GLD | 5→12 GLD
    onAgentPlace: [
      {
        type: 'CHOICE', options: [
          [{ type: 'RESOURCE', resource: 'IVR', amount: -2 }, { type: 'RESOURCE', resource: 'GLD', amount: 6 }],
          [{ type: 'RESOURCE', resource: 'IVR', amount: -3 }, { type: 'RESOURCE', resource: 'GLD', amount: 8 }],
          [{ type: 'RESOURCE', resource: 'IVR', amount: -4 }, { type: 'RESOURCE', resource: 'GLD', amount: 10 }],
          [{ type: 'RESOURCE', resource: 'IVR', amount: -5 }, { type: 'RESOURCE', resource: 'GLD', amount: 12 }],
        ],
      },
    ],
  },
  {
    id: 'RECEIVE-COMMISSION', name: 'Receive Commission', colour: 'ORANGE', agentLimit: 1,
    onAgentPlace: [
      { type: 'RESOURCE', resource: 'GLD', amount: 3 },
    ],
  },
];

export const SPACE_BY_ID = Object.fromEntries(SPACES.map(s => [s.id, s])) as Record<string, BoardSpace>;

export const FLAG_SPACES = SPACES.filter(s => s.isFlag);

/** Ivory sell tiers: [ivorySpent, goldGained] */
export const IVORY_SELL_TIERS: [number, number][] = [
  [2, 6], [3, 8], [4, 10], [5, 12],
];
