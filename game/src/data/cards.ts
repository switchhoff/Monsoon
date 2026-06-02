import type { Card } from '../types';

export const CARDS: Card[] = [
  // ─── SPECIAL ────────────────────────────────────────────────────────────────
  {
    id: 'LTR', name: 'Exclusive Lozi Trading Rights', duneOriginal: 'Spice Must Flow',
    type: 'SPECIAL', factions: [], cost: 9, influence: 0, leverage: 0, qty: 10,
    locations: [], locationColours: [],
    harbour: [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    notes: 'Always-available stock of 10. Grants +1 Legacy on purchase. Reveals for 1 Ivory.',
  },
  {
    id: 'S2', name: 'Company Charter', duneOriginal: 'Foldspace',
    type: 'SPECIAL', factions: [], cost: 0, influence: 0, leverage: 0, qty: 6,
    locations: [], locationColours: ['RED', 'GREEN', 'LIGHT_BLUE', 'GOLD', 'ORANGE', 'PURPLE', 'DARK_BLUE'],
    sail: [{ type: 'DRAW', amount: 1 }, { type: 'BURN' }],
    notes: 'Flexible access to all colours. Obtained from Charter Rights space. SAIL: Draw 1 + Burn this card.',
  },

  // ─── STARTERS ────────────────────────────────────────────────────────────────
  {
    id: 'T1', name: "Trader's Chit", duneOriginal: 'Dagger',
    type: 'STARTER', factions: [], cost: 0, influence: 0, leverage: 1, qty: 8,
    locations: [], locationColours: ['DARK_BLUE'],
  },
  {
    id: 'T2', name: 'Inland Expedition', duneOriginal: 'Reconnaissance',
    type: 'STARTER', factions: [], cost: 0, influence: 1, leverage: 0, qty: 4,
    locations: [], locationColours: ['PURPLE'],
  },
  {
    id: 'T3', name: 'Common Ground', duneOriginal: 'Seek Allies',
    type: 'STARTER', factions: [], cost: 0, influence: 0, leverage: 0, qty: 4,
    locations: [], locationColours: ['FACTION'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: BURN — removed on first play.',
  },
  {
    id: 'T4', name: 'Hunting Party', duneOriginal: 'Dune: The Desert Planet',
    type: 'STARTER', factions: [], cost: 0, influence: 1, leverage: 0, qty: 8,
    locations: [], locationColours: ['ORANGE'],
  },
  {
    id: 'T5', name: 'Family Name', duneOriginal: 'Signet Ring',
    type: 'STARTER', factions: [], cost: 0, influence: 1, leverage: 0, qty: 4,
    locations: [], locationColours: ['DARK_BLUE', 'PURPLE', 'ORANGE'],
    sail: [{ type: 'SGN' }],
  },
  {
    id: 'T6', name: 'Fraternal Bond', duneOriginal: 'Diplomacy',
    type: 'STARTER', factions: [], cost: 0, influence: 1, leverage: 0, qty: 4,
    locations: [], locationColours: ['FACTION'],
  },
  {
    id: 'T7', name: 'Charismatic Appeal', duneOriginal: 'Convincing Argument',
    type: 'STARTER', factions: [], cost: 0, influence: 2, leverage: 0, qty: 8,
    locations: [], locationColours: [],
  },

  // ─── CROWN / ENGLAND ─────────────────────────────────────────────────────────
  {
    id: 'C1', name: 'Royal Treasury', duneOriginal: 'Opulence',
    type: 'FACTION', factions: ['CR'], cost: 6, influence: 1, leverage: 0, qty: 1,
    locations: ['ROYAL-EXCHANGE', 'CROWN-LEVY'], locationColours: ['RED'],
    sail: [{ type: 'RESOURCE', resource: 'GLD', amount: 3 }],
    harbour: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'GLD', amount: -6 }, { type: 'RESOURCE', resource: 'LGY', amount: 1 }],
      [],
    ]}],
    notes: 'SAIL: +3 Gold. HARBOUR: 1 Influence + option to pay 6 Gold → gain 1 Legacy.',
  },
  {
    id: 'C2', name: 'Colonial Power', duneOriginal: 'Firm Grip',
    type: 'FACTION', factions: ['CR'], cost: 4, influence: 1, leverage: 0, qty: 1,
    locations: ['ROYAL-EXCHANGE', 'CROWN-LEVY'], locationColours: ['DARK_BLUE', 'RED'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'GLD', amount: -2 }, { type: 'TRUST', faction: 'ANY', amount: 1 }],
      [],
    ]}],
    notes: 'SAIL: optionally pay 2 Gold → +1 Trust (EI/SW/OM - choose). HARBOUR: 4 Influence (only if CR alliance).',
  },
  {
    id: 'C3', name: 'Crown Loyalist', duneOriginal: 'Imperial Spy',
    type: 'FACTION', factions: ['CR'], cost: 2, influence: 1, leverage: 1, qty: 2,
    locations: ['ROYAL-EXCHANGE', 'CROWN-LEVY'], locationColours: ['RED'],
    sail: [{ type: 'BURN' }, { type: 'RESOURCE', resource: 'SCR', amount: 1 }],
    notes: 'SAIL: Self-burn → draw 1 Secret. HARBOUR: 1 Influence + 1 Leverage.',
  },
  {
    id: 'C4', name: 'Member of Parliament', duneOriginal: 'Sardaukar Legion',
    type: 'FACTION', factions: ['CR'], cost: 5, influence: 1, leverage: 0, qty: 2,
    locations: ['ROYAL-EXCHANGE', 'CROWN-LEVY'], locationColours: ['DARK_BLUE', 'RED'],
    sail: [{ type: 'RESOURCE', resource: 'CGO', amount: 2 }],
    harbour: [{ type: 'CHOICE', options: [
      [],
      [{ type: 'DEPLOY_CARGO', amount: 1 }],
      [{ type: 'DEPLOY_CARGO', amount: 2 }],
      [{ type: 'DEPLOY_CARGO', amount: 3 }],
    ]}],
    notes: 'SAIL: +2 Cargo. HARBOUR: 1 Influence + choose to deploy 0-3 cargo to sale.',
  },
  {
    id: 'C5', name: 'English Merchant', duneOriginal: 'Sardaukar Infantry',
    type: 'FACTION', factions: ['CR'], cost: 1, influence: 1, leverage: 2, qty: 2,
    locations: [], locationColours: [],
    notes: 'HARBOUR: 1 Influence + 2 Leverage.',
  },
  {
    id: 'C6', name: 'Lord Nicholas Childs', duneOriginal: 'Liet Kynes',
    type: 'FACTION', factions: ['CR', 'SW'], cost: 5, influence: 0, leverage: 0, qty: 1,
    locations: ['SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['PURPLE', 'LIGHT_BLUE'],
    purchase: [{ type: 'TRUST', faction: 'CR', amount: 1 }],
    notes: 'HARBOUR: +2 Leverage per SW card in play.',
  },
  {
    id: 'C7', name: 'Governor of Zanzibar', duneOriginal: 'Rev. Mother Mohiam',
    type: 'FACTION', factions: ['OM', 'CR'], cost: 6, influence: 2, leverage: 0, qty: 1,
    locations: [], locationColours: [],
    harbour: [{ type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    notes: 'HARBOUR: 2 Influence + 2 Ivory.',
  },
  {
    id: 'CH1', name: 'Hal Courtney', duneOriginal: 'Neutral Bridge',
    type: 'NEUTRAL', factions: [], cost: 4, influence: 0, leverage: 2, qty: 1,
    locations: [], locationColours: ['PURPLE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'MAP', amount: -1 }, { type: 'RESOURCE', resource: 'CGO', amount: 1 }, { type: 'DRAW', amount: 1 }],
      [],
    ]}],
    harbour: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    notes: 'SAIL: optionally pay 1 Map → 1 Cargo + draw 1. HARBOUR: 1 Map + 2 Leverage.',
  },

  // ─── EAST INDIA ──────────────────────────────────────────────────────────────
  {
    id: 'E1', name: 'Shipping Manifest', duneOriginal: 'Space Travel',
    type: 'FACTION', factions: ['EI'], cost: 3, influence: 2, leverage: 0, qty: 2,
    locations: ['TRADING-EXP', 'CHARTER-RIGHTS'], locationColours: [],
    sail: [{ type: 'DRAW', amount: 1 }],
    notes: 'SAIL: draw 1. HARBOUR: 2 influence.',
  },
  {
    id: 'E2', name: 'East Indiaman', duneOriginal: "Smuggler's Thopter",
    type: 'FACTION', factions: ['EI'], cost: 4, influence: 1, leverage: 0, qty: 2,
    locations: [], locationColours: ['ORANGE'],
    sail: [{ type: 'DRAW', amount: 2 }],
    harbour: [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    notes: 'SAIL: draw 2 (≥2 EI in play). HARBOUR: 1 Ivory + 1 Influence.',
  },
  {
    id: 'E3', name: 'The Seraph', duneOriginal: 'Guild Ambassador',
    type: 'FACTION', factions: ['EI'], cost: 4, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['DARK_BLUE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'TRUST', faction: 'EI', amount: 1 }],
      [{ type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    ]}],
    notes: '(Engine) SAIL: choose 1 EI Trust OR 2 Ivory. HARBOUR: if EI Alliance: pay 3 Ivory → 1 Legacy.',
  },
  {
    id: 'E4', name: 'Company Officer', duneOriginal: 'Guild Admin',
    type: 'FACTION', factions: ['EI'], cost: 2, influence: 1, leverage: 0, qty: 2,
    locations: ['TRADING-EXP', 'CHARTER-RIGHTS'], locationColours: ['ORANGE', 'GREEN'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: Burn from hand or discard. HARBOUR: 1 Influence.',
  },
  {
    id: 'E5', name: 'Illicit Sales', duneOriginal: 'Spice Smuggler',
    type: 'FACTION', factions: ['EI'], cost: 2, influence: 1, leverage: 1, qty: 2,
    locations: [], locationColours: ['PURPLE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'IVR', amount: -2 }, { type: 'TRUST', faction: 'EI', amount: 1 }, { type: 'RESOURCE', resource: 'GLD', amount: 3 }],
      [],
    ]}],
    notes: 'SAIL: optionally pay 2 Ivory → 1 EI Trust + 3 Gold. HARBOUR: 1 Influence + 1 Leverage.',
  },
  {
    id: 'E6', name: 'The Minotaur', duneOriginal: 'Guild Bankers',
    type: 'FACTION', factions: ['EI'], cost: 3, influence: 1, leverage: 0, qty: 1,
    locations: ['ROYAL-EXCHANGE', 'TRADING-EXP', 'CHARTER-RIGHTS'], locationColours: ['DARK_BLUE', 'GREEN', 'RED'],
    notes: 'HARBOUR: Lozi Trading Rights costs 3 Gold less.',
  },

  // ─── THE SWALLOW / PIRATES ───────────────────────────────────────────────────
  {
    id: 'W1', name: 'Swallow Crew', duneOriginal: 'Arrakis Liaison',
    type: 'FACTION', factions: ['SW'], cost: 2, influence: 2, leverage: 0, qty: 8,
    locations: [], locationColours: ['LIGHT_BLUE', 'PURPLE'],
    notes: 'Always-available stock of 8. HARBOUR: 2 Influence.',
  },
  {
    id: 'W2', name: 'Aboli', duneOriginal: 'Chani',
    type: 'FACTION', factions: ['SW'], cost: 5, influence: 2, leverage: 0, qty: 1,
    locations: ['SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['LIGHT_BLUE', 'ORANGE', 'PURPLE'],
    purchase: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    harbour: [{ type: 'CHOICE', options: [
      [],
      [{ type: 'UNDEPLOY_CARGO', amount: 999 }], // 999 = all cargo in market
    ]}],
    notes: 'HARBOUR: 2 Influence + choose to remove all cargo from sale back to stall.',
  },
  {
    id: 'W3', name: 'Alf Wilson', duneOriginal: 'Worm Riders (SPLIT A)',
    type: 'FACTION', factions: ['SW'], cost: 6, influence: 2, leverage: 4, qty: 1,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    sail: [{ type: 'RESOURCE', resource: 'IVR', amount: 2 }],
    notes: 'SAIL: 2 Ivory. HARBOUR: if SW bond: 4 Leverage. If SW alliance: 6 Leverage. (SPLIT with W4.)',
  },
  {
    id: 'W4', name: 'Luke Jervis', duneOriginal: 'Worm Riders (SPLIT B)',
    type: 'FACTION', factions: ['SW'], cost: 6, influence: 2, leverage: 4, qty: 1,
    locations: [], locationColours: ['LIGHT_BLUE', 'ORANGE'],
    notes: 'HARBOUR: if SW bond: 4 Leverage. If SW alliance: 6 Leverage. (SPLIT with W3.)',
  },
  {
    id: 'W5', name: 'Lozi Village', duneOriginal: 'Fremen Camp',
    type: 'FACTION', factions: ['SW'], cost: 4, influence: 2, leverage: 1, qty: 2,
    locations: [], locationColours: ['ORANGE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'IVR', amount: -2 }, { type: 'RESOURCE', resource: 'CGO', amount: 3 }],
      [],
    ]}],
    notes: 'SAIL: optionally pay 2 Ivory → 3 Cargo. HARBOUR: 2 Influence + 1 Leverage.',
  },
  {
    id: 'W6', name: 'Dr Reynolds', duneOriginal: 'Fedaykin Death (SPLIT A)',
    type: 'FACTION', factions: ['SW'], cost: 3, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: Burn from hand or discard. HARBOUR: 1 Influence. If SW bond: +3 Leverage. (SPLIT with W7.)',
  },
  {
    id: 'W7', name: 'Jim Smiley', duneOriginal: 'Fedaykin Death (SPLIT B)',
    type: 'FACTION', factions: ['SW'], cost: 3, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: Burn from hand or discard. HARBOUR: 1 Influence. If SW bond: +3 Leverage. (SPLIT with W6.)',
  },
  {
    id: 'W8', name: 'Lozi Warrior', duneOriginal: 'Spice Hunter',
    type: 'FACTION', factions: ['SW'], cost: 2, influence: 1, leverage: 1, qty: 2,
    locations: ['SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['LIGHT_BLUE', 'ORANGE'],
    notes: 'HARBOUR: 1 Influence + 1 Leverage. If SW bond: +1 Ivory.',
  },
  {
    id: 'W9', name: 'Sarah Beatty', duneOriginal: 'Chrysknife',
    type: 'FACTION', factions: ['SW'], cost: 3, influence: 1, leverage: 1, qty: 1,
    locations: ['SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['LIGHT_BLUE', 'ORANGE'],
    sail: [{ type: 'RESOURCE', resource: 'GLD', amount: 1 }],
    notes: 'SAIL: 1 Gold. HARBOUR: 1 Leverage. If SW bond: +1 SW Trust.',
  },
  {
    id: 'W10', name: 'Ned Tyler', duneOriginal: 'Stilgar',
    type: 'FACTION', factions: ['SW'], cost: 5, influence: 2, leverage: 3, qty: 1,
    locations: ['SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['PURPLE', 'ORANGE', 'LIGHT_BLUE'],
    sail: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
    notes: 'SAIL: 1 Map. HARBOUR: 2 Influence + 3 Leverage.',
  },

  // ─── OMANI EMPIRE ────────────────────────────────────────────────────────────
  {
    id: 'O1', name: 'African Coastal Raid', duneOriginal: 'Genetic Manipulation',
    type: 'FACTION', factions: ['OM'], cost: 3, influence: 2, leverage: 0, qty: 2,
    locations: [], locationColours: ['DARK_BLUE', 'PURPLE'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: Burn from hand or discard. If another OM in play: +2 Ivory. HARBOUR: 2 Influence.',
  },
  {
    id: 'O2', name: 'Arab Merchants', duneOriginal: 'BG Sister',
    type: 'FACTION', factions: ['OM'], cost: 3, influence: 2, leverage: 2, qty: 3,
    locations: ['POLITICAL-PURGE', 'COURT-WHISPERS'], locationColours: ['DARK_BLUE', 'GOLD'],
    notes: 'HARBOUR: 2 Influence + 2 Leverage.',
  },
  {
    id: 'O3', name: 'Prince Al-Malik', duneOriginal: 'Kwisatz Haderach',
    type: 'FACTION', factions: ['OM'], cost: 8, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: [],
    sail: [{ type: 'AGT' }], // Placeholder - actual move requires UI
    notes: '(Engine TODO) SAIL: Move any of your agents from any space to any space (even if occupied). Currently grants temp extra agent as placeholder.',
  },
  {
    id: 'O4', name: 'Ben Abram', duneOriginal: 'Sietch Rev. Mother',
    type: 'FACTION', factions: ['OM'], cost: 4, influence: 3, leverage: 0, qty: 1,
    locations: ['POLITICAL-PURGE', 'COURT-WHISPERS', 'SECRET-CHANNEL', 'UNCHARTED-WATERS'], locationColours: ['GOLD', 'LIGHT_BLUE'],
    sail: [{ type: 'BURN' }],
    notes: 'SAIL: Burn from discard or played area. HARBOUR: if SW bond: 3 Influence + 1 Ivory.',
  },
  {
    id: 'O5', name: 'Yasmini', duneOriginal: 'Lady Jessica',
    type: 'FACTION', factions: ['OM'], cost: 7, influence: 3, leverage: 1, qty: 1,
    locations: ['POLITICAL-PURGE', 'COURT-WHISPERS'], locationColours: ['GOLD', 'DARK_BLUE', 'PURPLE', 'ORANGE'],
    sail: [{ type: 'DRAW', amount: 2 }],
    purchase: [{ type: 'TRUST', faction: 'ANY', amount: 1 }],
    notes: '(Engine) SAIL: Draw 2. HARBOUR: 3 Influence + 1 Leverage.',
  },
  {
    id: 'O6', name: 'Zayn', duneOriginal: 'Other Memory',
    type: 'FACTION', factions: ['OM'], cost: 4, influence: 2, leverage: 0, qty: 2,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    sail: [{ type: 'DRAW', amount: 1 }],
    notes: 'SAIL: Draw 1 from deck OR return 1 OM faction card from discard to hand.',
  },
  {
    id: 'O7', name: 'Desert Tribe', duneOriginal: 'BG Initiate',
    type: 'FACTION', factions: ['OM'], cost: 3, influence: 1, leverage: 0, qty: 2,
    locations: [], locationColours: ['DARK_BLUE', 'PURPLE', 'ORANGE'],
    sail: [{ type: 'DRAW', amount: 1 }],
    notes: 'Most flexible access. SAIL: Draw 1. HARBOUR: 1 Influence.',
  },
  {
    id: 'O8', name: 'Reciprocal Tariff', duneOriginal: 'Test of Humanity',
    type: 'FACTION', factions: ['OM'], cost: 3, influence: 2, leverage: 0, qty: 1,
    locations: ['POLITICAL-PURGE', 'COURT-WHISPERS'], locationColours: ['DARK_BLUE', 'PURPLE', 'GOLD'],
    sail: [{ type: 'OPPONENT_CHOICE', options: [
      [{ type: 'TRASH_DRAW', drawCount: 0 }], // Discard 1 from hand
      [{ type: 'UNDEPLOY_CARGO', amount: 1 }], // Lose 1 cargo from stall
    ]}],
  },
  {
    id: 'O9', name: 'Trade Embargo', duneOriginal: 'The Voice',
    type: 'FACTION', factions: ['OM'], cost: 2, influence: 2, leverage: 0, qty: 2,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    notes: 'SAIL: Name a space — opponent agents cannot go there this turn (you still can). HARBOUR: 2 Influence.',
  },
  {
    id: 'O10', name: 'Imam', duneOriginal: 'Missionaria Protectiva',
    type: 'FACTION', factions: ['OM'], cost: 1, influence: 1, leverage: 0, qty: 2,
    locations: [], locationColours: ['PURPLE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'TRUST', faction: 'CR', amount: 1 }],
      [{ type: 'TRUST', faction: 'EI', amount: 1 }],
      [{ type: 'TRUST', faction: 'SW', amount: 1 }],
      [{ type: 'TRUST', faction: 'OM', amount: 1 }],
    ]}],
    notes: 'SAIL: if another OM in play: choose +1 Trust in any faction. HARBOUR: 1 Influence.',
  },

  // ─── NEUTRAL ─────────────────────────────────────────────────────────────────
  {
    id: 'N1', name: 'Bounty', duneOriginal: 'Assassin Mission',
    type: 'NEUTRAL', factions: [], cost: 1, influence: 1, leverage: 1, qty: 2,
    locations: [], locationColours: [],
    harbour: [{ type: 'RESOURCE', resource: 'GLD', amount: 1 }],
    burn: [{ type: 'RESOURCE', resource: 'GLD', amount: 4 }],
    notes: 'HARBOUR: 1 Gold + 1 Leverage. BURN bonus: 4 Gold.',
  },
  {
    id: 'N2', name: 'Bribery', duneOriginal: 'Gun Thopter',
    type: 'NEUTRAL', factions: [], cost: 4, influence: 1, leverage: 3, qty: 2,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    harbour: [{ type: 'LEV', amount: 3 }, { type: 'CHOICE', options: [
      [],
      [{ type: 'DEPLOY_CARGO', amount: 1 }],
    ]}],
    notes: 'SAIL: Each opponent loses 1 cargo from stall. HARBOUR: 3 Leverage + choose to deploy 0-1 cargo to sale.',
  },
  {
    id: 'N3', name: 'Double-Cross', duneOriginal: 'Shifting Alliances',
    type: 'NEUTRAL', factions: [], cost: 3, influence: 2, leverage: 0, qty: 2,
    locations: [], locationColours: ['DARK_BLUE', 'ORANGE'],
    sail: [{ type: 'CHOICE', options: [
      [{ type: 'TRUST', faction: 'ANY', amount: -1 }, { type: 'RESOURCE', resource: 'IVR', amount: -2 }, { type: 'TRUST', faction: 'ANY', amount: 2 }],
      [],
    ]}],
    notes: 'SAIL: Drop 1 trust (any) + pay 2 Ivory → gain 2 Trust (any track). HARBOUR: 2 Influence.',
  },
  {
    id: 'N4', name: 'Under the Table', duneOriginal: 'Thufir Hawat',
    type: 'NEUTRAL', factions: [], cost: 5, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['LIGHT_BLUE', 'GOLD', 'RED', 'GREEN', 'PURPLE', 'ORANGE'],
    sail: [{ type: 'DRAW', amount: 1 }],
    harbour: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }],
    notes: 'Flexible access to all colours. SAIL: Draw 1. HARBOUR: 1 Secret + 1 Influence.',
  },
  {
    id: 'N5', name: 'Promises Kept', duneOriginal: 'Power Play',
    type: 'NEUTRAL', factions: [], cost: 5, influence: 2, leverage: 0, qty: 3,
    locations: [], locationColours: ['LIGHT_BLUE', 'GOLD', 'RED', 'GREEN'],
    notes: '(Engine) SAIL: gain 2 Trust on faction visited (instead of 1).',
  },
  {
    id: 'N6', name: 'Call in a Favour', duneOriginal: 'Compact',
    type: 'NEUTRAL', factions: [], cost: 2, influence: 1, leverage: 1, qty: 2,
    locations: [], locationColours: ['PURPLE'],
    sail: [{ type: 'RESOURCE', resource: 'CGO', amount: 1 }],
    notes: 'SAIL: gain 1 Cargo. HARBOUR: 1 Influence + 1 Leverage.',
  },
  {
    id: 'N7', name: 'Renegotiate Terms', duneOriginal: 'Negotiation',
    type: 'NEUTRAL', factions: [], cost: 1, influence: 1, leverage: 1, qty: 2,
    locations: [], locationColours: ['PURPLE', 'ORANGE'],
    notes: 'HARBOUR: 1 Influence + 1 Leverage. You may return 2 cargo from sale to stall.',
  },
  {
    id: 'N8', name: 'Network of Informants', duneOriginal: 'Intelligence',
    type: 'NEUTRAL', factions: [], cost: 5, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['DARK_BLUE', 'PURPLE'],
    sail: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }],
    notes: 'SAIL: Gain 1 Secret. HARBOUR: 3 Influence + 1 Leverage.',
  },
  {
    id: 'N9', name: 'Exert Influence', duneOriginal: 'Pressure',
    type: 'NEUTRAL', factions: [], cost: 1, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: ['PURPLE'],
    sail: [{ type: 'DRAW', amount: 1 }],
    notes: 'SAIL: Draw 1. HARBOUR: 1 Influence.',
  },
  {
    id: 'N10', name: 'Mutually Beneficial Trade', duneOriginal: 'Diplomacy',
    type: 'NEUTRAL', factions: [], cost: 8, influence: 1, leverage: 0, qty: 1,
    locations: [], locationColours: [],
    purchase: [
      { type: 'TRUST', faction: 'CR', amount: 1 },
      { type: 'TRUST', faction: 'EI', amount: 1 },
      { type: 'TRUST', faction: 'SW', amount: 1 },
      { type: 'TRUST', faction: 'OM', amount: 1 },
    ],
    notes: 'HARBOUR: 3 Gold.',
  },
  {
    id: 'N11', name: 'Extra Longboat', duneOriginal: 'Reinforcements',
    type: 'NEUTRAL', factions: [], cost: 5, influence: 1, leverage: 2, qty: 1,
    locations: [], locationColours: ['ORANGE'],
    harbour: [{ type: 'RESOURCE', resource: 'IVR', amount: 1 }],
    notes: '(Engine) SAIL: double base Ivory collected this turn. HARBOUR: 1 Influence + 1 Ivory. (Hunting Grounds accumulate +1 bonus Ivory per round if unvisited.)',
  },
  {
    id: 'N12', name: 'Market Council', duneOriginal: 'Trade Hub',
    type: 'NEUTRAL', factions: [], cost: 6, influence: 2, leverage: 0, qty: 1,
    locations: ['TRADING-EXP', 'CHARTER-RIGHTS'], locationColours: ['PURPLE'],
    sail: [{ type: 'RESOURCE', resource: 'CGO', amount: 2 }, { type: 'DRAW', amount: 1 }],
    harbour: [{ type: 'CHOICE', options: [
      [{ type: 'RESOURCE', resource: 'GLD', amount: -3 }, { type: 'RESOURCE', resource: 'CGO', amount: 2 }],
      [],
    ]}],
    notes: 'SAIL: 2 Cargo + draw 1. HARBOUR: 2 Influence. You may pay 3 Gold → gain 2 Cargo (may deploy to sale).',
  },
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c])) as Record<string, Card>;

export const STARTER_CARD_IDS = CARDS.filter(c => c.type === 'STARTER').map(c => c.id);

export function buildStarterDeck(): string[] {
  // 10-card starter deck per player:
  //   T1 ×2 — Trader's Chit (⚔️1 leverage, Blue access)
  //   T2 ×1 — Inland Expedition (✦1 influence, Purple access)
  //   T3 ×1 — Common Ground (BURN on play, Faction access)
  //   T4 ×2 — Hunting Party (✦1 influence, Orange access)
  //   T5 ×1 — Family Name (✦1 influence, Blue/Purple/Orange access, Signet)
  //   T6 ×1 — Fraternal Bond (✦1 influence, Faction access)
  //   T7 ×2 — Charismatic Appeal (✦2 influence, reveal-only)
  return [
    'T1', 'T1',
    'T2',
    'T3',
    'T4', 'T4',
    'T5',
    'T6',
    'T7', 'T7',
  ];
}

export function buildImperiumDeck(): string[] {
  const deck: string[] = [];
  for (const card of CARDS) {
    // Starters/specials go in their own piles. W1 is in its own limited supply stack.
    if ((card.type === 'FACTION' || card.type === 'NEUTRAL') && card.id !== 'W1') {
      for (let i = 0; i < card.qty; i++) deck.push(card.id);
    }
  }
  return deck;
}

/**
 * Always-visible cards with limited tracked supply (not in the rotating 5-slot row).
 * Stock tracked via GameState.permanentStocks: { LTR: 10, W1: 8 }.
 */
export const PERMANENT_AUCTION_IDS: readonly string[] = ['LTR', 'W1'];
