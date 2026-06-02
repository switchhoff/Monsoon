// ─── Resources ───────────────────────────────────────────────────────────────

export type ResourceType = 'IVR' | 'MAP' | 'GLD' | 'CGO' | 'SCR' | 'LGY';

export type FactionId = 'CR' | 'EI' | 'SW' | 'OM';

export type TrustTarget = FactionId | 'ANY';

export interface Resources {
  IVR: number; // Ivory
  MAP: number; // Maps
  GLD: number; // Gold
  CGO: number; // Cargo — in hold/garrison, ready to deploy to market
  SCR: number; // Secrets
  LGY: number; // Legacy Points
}

// ─── Symbols / Effects ───────────────────────────────────────────────────────

export type EffectSymbol =
  | { type: 'RESOURCE'; resource: ResourceType; amount: number }
  | { type: 'TRUST'; faction: TrustTarget; amount: number }
  | { type: 'DRAW'; amount: number }
  | { type: 'LEV'; amount: number }       // ⚔️ Leverage — each = 1 Selling Power when revealed
  | { type: 'BURN' }                      // Card is permanently removed from game on play
  | { type: 'AGT' }                       // Extra agent ship for this round
  | { type: 'ALLY'; faction: FactionId }
  | { type: 'SGN' }                       // Trigger leader signet ability
  | { type: 'FLAG'; space: SpaceId }
  | { type: 'GAIN_CARD'; cardId: string }          // Take a specific card from supply → player discard
  | { type: 'TRASH_DRAW'; drawCount: number }      // Trash one card from hand/played, then draw N
  | { type: 'PERM_INFLUENCE'; amount: number }     // Permanently +N influence (persists across rounds)
  | { type: 'PERM_AGENT' }                         // Permanently unlock 3rd agent for this player
  | { type: 'TEMP_INFLUENCE'; amount: number }     // +N influence for this round's HARBOUR only
  | { type: 'DEPLOY_CARGO'; amount: number }       // Move N cargo from stall to market
  | { type: 'UNDEPLOY_CARGO'; amount: number }     // Move N cargo from market back to stall
  | { type: 'CHOICE'; options: EffectSymbol[][] }
  | { type: 'OPPONENT_CHOICE'; options: EffectSymbol[][] }; // Each opponent chooses one option

// ─── Board Spaces ─────────────────────────────────────────────────────────────

export type SpaceColour = 'DARK_BLUE' | 'LIGHT_BLUE' | 'PURPLE' | 'ORANGE' | 'GREEN' | 'RED' | 'GOLD' | 'FACTION';

export type SpaceId =
  | 'TRADING-EXP' | 'CHARTER-RIGHTS'
  | 'POLITICAL-PURGE' | 'COURT-WHISPERS'
  | 'ROYAL-EXCHANGE' | 'CROWN-LEVY'
  | 'SECRET-CHANNEL' | 'UNCHARTED-WATERS'
  | 'LETTER-OF-MARQUE' | 'SHIP-OF-THE-LINE' | 'MARKET-PURCHASE' | 'NAVAL-ACQUISITION' | 'LEADENHALL-STREET'
  | 'MUSCAT' | 'BOMBAY' | 'LAMU' | 'ZANZIBAR'
  | 'CAPE-TOWN' | 'FORT-PROVIDENCE' | 'FLOR-DE-LA-MAR' | 'SELL-IVORY' | 'RECEIVE-COMMISSION';

export interface BoardSpace {
  id: SpaceId;
  name: string;
  colour: SpaceColour;
  faction?: FactionId;
  isFlag?: boolean;
  /**
   * Port spaces (= Dune: Imperium "combat spaces") — sending an agent here lets you
   * commit cargo from your hold to the Market contest.
   * Rule (faithful to DI): you may commit up to (cargo gained this turn + up to 2 from hold).
   */
  isPort?: boolean;
  agentLimit: number;
  cost?: { resource: ResourceType; amount: number }; // resource cost to send agent here
  oncePerGame?: boolean;                             // player can only visit once per entire game
  trustGate?: { faction: FactionId; minLevel: number }; // locked until player has this trust level
  onAgentPlace?: EffectSymbol[];
}

// ─── Cards ────────────────────────────────────────────────────────────────────

export type CardType = 'SPECIAL' | 'STARTER' | 'FACTION' | 'NEUTRAL';

/**
 * Card structure mirrors Dune: Imperium exactly:
 *   SAIL box  = Agent turn effects (fire when card is played to send an agent)
 *   HARBOUR box = Reveal turn effects (fire when card is flipped during Harbour)
 *
 * influence (✦) and leverage (⚔️) are Reveal-side values:
 *   - influence → contributes to Buying Power ONLY when card is in revealedArea
 *   - leverage  → contributes to Selling Power ONLY when card is in revealedArea
 */
export interface Card {
  id: string;
  name: string;
  duneOriginal: string;
  type: CardType;
  factions: FactionId[];
  cost: number;             // Buying Power (Influence ✦) needed to acquire from Auction row
  influence: number;        // ✦ — Buying Power contribution when revealed (Reveal box)
  leverage: number;         // ⚔️ — Selling Power contribution when revealed (Reveal box)
  locations: SpaceId[];     // specific spaces this card grants access to
  locationColours: SpaceColour[]; // colour categories this card grants access to
  sail?: EffectSymbol[];    // Agent box — fires on Sail turn only
  harbour?: EffectSymbol[]; // Reveal box — fires on Harbour turn only
  purchase?: EffectSymbol[]; // Fires when card is purchased from auction row
  burn?: EffectSymbol[];    // Burn (trash) bonus effects
  notes?: string;
  qty: number;
}

// ─── Secrets Cards ────────────────────────────────────────────────────────────

export type SecretsType = 'EXPLORATION' | 'AUCTION' | 'ENDGAME';

export interface SecretsCard {
  id: string;
  secretsType: SecretsType;
  duneOriginal: string;
  effect: string;
  effectSymbols?: EffectSymbol[];
}

// ─── Market Days ─────────────────────────────────────────────────────────────

export type MarketTier = 1 | 2 | 3;

export interface MarketDay {
  id: string;
  tier: MarketTier;
  first: EffectSymbol[];
  second: EffectSymbol[];
  third: EffectSymbol[];
  notes?: string;
}

// ─── Leaders ─────────────────────────────────────────────────────────────────

export type SignatureItem = 'TELESCOPE' | 'EMERALD' | 'QUILL' | 'RING';

export interface LeaderSignet {
  item: SignatureItem;
  name: string;
  description: string;
  /** Effects fired when SGN symbol triggers — simple automatic effects only. Complex ones handled by engine via leaderId. */
  sailEffect?: EffectSymbol[];
  harbourEffect?: EffectSymbol[];
}

export interface Leader {
  id: string;          // e.g. 'TOM-E', 'TOM-H'
  name: string;        // display name e.g. 'Tom Courtney'
  version: 'EASY' | 'HARD';
  duneOriginal: string;
  passiveName: string;
  passiveDescription: string;
  signet: LeaderSignet;
}

// ─── Player ───────────────────────────────────────────────────────────────────

export interface TrustTrack {
  CR: number; // 0-6
  EI: number;
  SW: number;
  OM: number;
}

/**
 * Tracks which trust milestones have been reached per faction.
 *   0 = none
 *   2 = reached Trust 2 (gained +1 LGY; lost if drops back below 2)
 *   4 = holds Alliance token (+1 LGY, faction bonus; stolen if another player surpasses)
 *   6 = Trust 6 — alliance locked permanently; cannot gain more trust here
 */
export interface TrustMilestones {
  CR: 0 | 2 | 4 | 6;
  EI: 0 | 2 | 4 | 6;
  SW: 0 | 2 | 4 | 6;
  OM: 0 | 2 | 4 | 6;
}

export interface PlayerState {
  id: string;
  displayName: string;
  leaderId: string;
  resources: Resources;
  trust: TrustTrack;
  trustMilestones: TrustMilestones;

  // ── Combat / Market strength (mirrors Dune: Imperium exactly) ──
  // Selling Power = (cargoInMarket × 2) + (leverage ⚔️ from revealedArea cards)
  // RULE: cargoInMarket MUST be > 0 to compete in market — leverage alone does not qualify.
  // Cargo committed at port spaces during Agent turns only.
  sellingPower: number;    // final Selling Power (set during HARBOUR; 0 if no cargo)
  cargoInMarket: number;   // cargo committed to market via port visits
  buyingPower: number;     // sum of Influence ✦ on revealedArea cards (set during HARBOUR)

  agentsRemaining: number;
  maxAgents: number;           // normally 2; Naval Acquisition raises to 3 permanently
  hasHarboured: boolean;
  permanentInfluence: number;  // Letter of Marque: +2 per visit; added to buyingPower every HARBOUR
  tempInfluence: number;       // Leadenhall Street: +1 for this round's HARBOUR only; reset at CLEANUP
  visitedOnceSpaces: SpaceId[]; // tracks once-per-game spaces already visited

  deck: string[];
  hand: string[];           // 5 cards drawn at round start; draw effects add more mid-round
  discard: string[];        // played cards waiting to be reshuffled into deck
  playArea: string[];       // cards played this round on Agent turns (face-up, go to discard at cleanup)
  revealedArea: string[];   // remaining hand cards flipped during Harbour (face-up)
  burnPile: string[];       // permanently removed from game — never return to deck
  secretsHand: string[];    // secret cards held (drawn from secretsDeck, separate from main deck)

  flagControl: SpaceId[];
  isEliminated: boolean;
  /** Baron HARD — two factions secretly chosen at game start; trust granted when 4+ cargo committed in one turn. */
  vestedFactions: FactionId[] | null;
  /** Baron HARD — tracks whether the vested-interest trust has already been triggered this game. */
  vestedTriggered: boolean;

  /** Pending CHOICE effect from card — stored until player resolves via RESOLVE_CHOICE action. */
  pendingChoice?: { cardId: string; options: EffectSymbol[][] };
}

// ─── Game State ───────────────────────────────────────────────────────────────

export type GamePhase = 'LOBBY' | 'ROUND' | 'MARKET' | 'CLEANUP';

export interface AuctionRow {
  cards: (string | null)[];
  /** DORIAN-H Early Promotion: reserved card (playerId who reserved it) */
  reserved?: { cardId: string; playerId: string };
}

export interface MarketState {
  deck: string[];         // ordered remaining Market Days (popped from front each round)
  activeDay: string | null;
  winnerId: string | null;
}

export interface GameState {
  id: string;
  phase: GamePhase;
  round: number;
  activePlayerId: string | null;
  players: Record<string, PlayerState>;
  playerOrder: string[];
  board: {
    agents: Record<SpaceId, string[]>;
    flagControl: Record<string, string | null>;
    /** Alliance token holder per faction — only one player can hold each alliance. */
    alliances: Record<FactionId, string | null>;
  };
  auction: AuctionRow;
  imperiumDeck: string[];  // remaining cards for refilling auction row
  charterPile: string[];   // Company Charter (S2) cards available from Charter Rights space
  market: MarketState;
  secretsDeck: {
    exploration: string[];
    auction: string[];
    endgame: string[];
  };
  /** Remaining copies of limited always-available cards: { LTR: 10, W1: 8 }. */
  permanentStocks: Record<string, number>;
  /** Pending OPPONENT_CHOICE effects — { playerId: options }. Opponents resolve one at a time. */
  pendingOpponentChoices?: Record<string, EffectSymbol[][]>;
  /** When true, player must confirm turn end before advancing to next player. */
  pendingTurnEnd?: boolean;
  log: GameLogEntry[];
  winnerIds: string[] | null;
  settings: GameSettings;
}

export interface GameLogEntry {
  timestamp: number;
  playerId: string;
  action: string;
  detail?: string;
}

export interface GameSettings {
  maxPlayers: 2 | 3 | 4;
  legacyGoal: number;
}

// ─── Actions ─────────────────────────────────────────────────────────────────

export type GameAction =
  /**
   * Sail (Agent turn) — play a card to send an agent to a board space.
   * Only the card's SAIL box fires. HARBOUR box is never used for agent-played cards.
   *
   * cargoToCommit: at port spaces (isPort: true), how many cargo from hold to commit
   * to market. Max = cargo gained this turn + up to 2 from existing hold (DI rule).
   */
  | { type: 'PLACE_AGENT'; playerId: string; cardId: string; spaceId: SpaceId; cargoToCommit?: number; ivoryToSell?: 2 | 3 | 4 | 5; trashCardId?: string }
  /**
   * Harbour (Reveal turn) — flip all remaining hand cards face-up.
   * Only revealedArea cards provide Harbour effects, leverage, and influence.
   * Selling Power = cargoInMarket × 2 + sum(leverage on revealedArea).
   * Buying Power = sum(influence on revealedArea).
   * Then optionally buy one card from the Auction row.
   */
  | { type: 'HARBOUR'; playerId: string }
  | { type: 'RESOLVE_MARKET' }
  | { type: 'PLAY_SECRET'; playerId: string; secretId: string }
  | { type: 'PLAY_AUCTION_SECRET'; playerId: string; secretId: string }
  /** After HARBOUR reveals cards and calculates BP, player optionally buys then advances turn. */
  | { type: 'CONFIRM_BUY'; playerId: string; buyCardId?: string }
  | { type: 'END_CLEANUP' }
  /** Resolve a CHOICE effect — player picks one of the choice options. */
  | { type: 'RESOLVE_CHOICE'; playerId: string; optionIndex: number }
  /** DORIAN-H Early Promotion: reserve an auction row card for purchase in Harbour at -1 influence */
  | { type: 'RESERVE_AUCTION_CARD'; playerId: string; cardId: string }
  /** Resolve an OPPONENT_CHOICE effect — opponent picks one of the choice options. */
  | { type: 'RESOLVE_OPPONENT_CHOICE'; playerId: string; optionIndex: number }
  /** Player confirms turn end and advances to next active player. */
  | { type: 'CONFIRM_TURN_END' }
  /** Baron HARD — player secretly picks 2 factions at game start. */
  | { type: 'SET_VESTED_FACTIONS'; playerId: string; factions: [FactionId, FactionId] };
