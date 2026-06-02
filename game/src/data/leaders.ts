import type { Leader } from '../types';

export const LEADERS: Leader[] = [

  // ─── TOM COURTNEY ─────────────────────────────────────────────────────────

  {
    id: 'TOM-E', name: 'Tom Courtney', version: 'EASY', duneOriginal: 'Thorvald (Easy)',
    passiveName: 'Captain',
    passiveDescription: 'When you visit Letter of Marque, gain 1 Trust in any faction of your choice.',
    signet: {
      item: 'TELESCOPE',
      name: "Hunter",
      description: 'Gain 1 Ivory.',
      sailEffect: [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    },
  },
  {
    id: 'TOM-H', name: 'Tom Courtney', version: 'HARD', duneOriginal: 'Thorvald (Hard)',
    passiveName: 'Trader',
    passiveDescription: 'Whenever you gain Ivory from a board space, gain 1 fewer Ivory — but draw a card from your deck.',
    signet: {
      item: 'TELESCOPE',
      name: "Sailor",
      description: 'Gain 1 Map.',
      sailEffect: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    },
  },

  // ─── GUY COURTNEY ─────────────────────────────────────────────────────────

  {
    id: 'GUY-E', name: 'Guy Courtney', version: 'EASY', duneOriginal: 'Atreides (Easy)',
    passiveName: 'Plan Ahead',
    passiveDescription: 'The top card of your deck is always visible to you.',
    signet: {
      item: 'QUILL',
      name: 'Second Pick',
      description: 'Draw a card from your deck.',
      sailEffect: [{ type: 'DRAW', amount: 1 }],
    },
  },
  {
    id: 'GUY-H', name: 'Guy Courtney', version: 'HARD', duneOriginal: 'Atreides (Hard)',
    passiveName: 'Savvy Accounting',
    passiveDescription: 'Sending an agent to any Indian Ocean (Blue) space costs 1 fewer Gold.',
    signet: {
      item: 'QUILL',
      name: 'Art of the Deal',
      // Complex: pay 1 IVR to gain 1 Trust in a faction where you have strictly less than an opponent.
      // Engine handles via leaderId check on SGN trigger.
      description: 'Pay 1 Ivory to gain 1 Trust in a faction where you trail an opponent.',
      sailEffect: [], // engine intercepts SGN for GUY-H specially
    },
  },

  // ─── BARON WILLIAM COURTNEY ────────────────────────────────────────────────

  {
    id: 'BARON-E', name: 'Baron William Courtney', version: 'EASY', duneOriginal: 'Harkonnen (Easy)',
    passiveName: 'Inheritance',
    passiveDescription: 'Start the game with 1 extra Gold and 1 extra Ivory.',
    signet: {
      item: 'RING',
      name: 'Nobility',
      // +1 CGO; or +2 CGO if player currently holds any faction alliance. Engine checks alliances.
      description: 'Gain 1 Cargo, or 2 Cargo if you hold at least one Faction Alliance.',
      sailEffect: [], // engine intercepts SGN for BARON-E specially
    },
  },
  {
    id: 'BARON-H', name: 'Baron William Courtney', version: 'HARD', duneOriginal: 'Harkonnen (Hard)',
    passiveName: 'Vested Interest',
    passiveDescription: 'At game start, secretly choose 2 factions. The first time you put 4+ Cargo up for sale in a single turn, gain 1 Trust in each of those factions.',
    signet: {
      item: 'RING',
      name: 'Money Talks',
      description: 'Pay 1 Gold to draw 1 Secret card.',
      sailEffect: [
        { type: 'RESOURCE', resource: 'GLD', amount: -1 },
        { type: 'RESOURCE', resource: 'SCR', amount: 1 },
      ],
    },
  },

  // ─── DORIAN COURTNEY ──────────────────────────────────────────────────────
  // (to be filled in once design confirmed)
  {
    id: 'DORIAN-E', name: 'Dorian Courtney', version: 'EASY', duneOriginal: 'Richese (Easy)',
    passiveName: 'Desert Gold',
    passiveDescription: 'Whenever you pay Gold to visit a space, draw a card from your deck.',
    signet: {
      item: 'EMERALD',
      name: 'Blood Money',
      description: 'Gain 1 Gold.',
      sailEffect: [{ type: 'RESOURCE', resource: 'GLD', amount: 1 }],
    },
  },
  {
    id: 'DORIAN-H', name: 'Dorian Courtney', version: 'HARD', duneOriginal: 'Richese (Hard)',
    passiveName: 'Royal Privilege',
    passiveDescription: 'Opponent ships at Dark Blue (Indian Ocean) or Purple (Port Cities) spaces do not block your ships from going there.',
    signet: {
      item: 'EMERALD',
      name: 'Early Promotion',
      description: 'During Sail, mark a card in the auction row to set aside (refilled). You can purchase it during Harbour for 1 less Influence. If unpurchased, it is discarded.',
      sailEffect: [], // Engine intercepts for DORIAN-H specially
    },
  },
];

export const LEADER_BY_ID = Object.fromEntries(LEADERS.map(l => [l.id, l])) as Record<string, Leader>;
