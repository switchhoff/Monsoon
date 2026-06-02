import type { GameState, PlayerState, SpaceId } from '../types';
import { buildStarterDeck, buildImperiumDeck } from '../data/cards';
import { buildMarketDeck } from '../data/marketDays';
import { LEADER_BY_ID } from '../data/leaders';
import { SPACES } from '../data/spaces';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}


export function initPlayer(id: string, displayName: string, leaderId: string): PlayerState {
  const rawDeck = shuffle(buildStarterDeck());
  const hand = rawDeck.splice(0, 5);

  // Base resources — all players start with 1 Map
  const resources = { IVR: 0, MAP: 1, GLD: 0, CGO: 0, SCR: 0, LGY: 0 };

  // Leader start bonuses
  if (leaderId === 'BARON-E') {
    resources.GLD += 1;
    resources.IVR += 1;
  }

  return {
    id,
    displayName,
    leaderId,
    resources,
    trust: { CR: 0, EI: 0, SW: 0, OM: 0 },
    trustMilestones: { CR: 0, EI: 0, SW: 0, OM: 0 },
    sellingPower: 0,
    cargoInMarket: 0,
    buyingPower: 0,
    agentsRemaining: 2,
    maxAgents: 2,
    hasHarboured: false,
    permanentInfluence: 0,
    tempInfluence: 0,
    visitedOnceSpaces: [],
    deck: rawDeck,
    hand,
    discard: [],
    playArea: [],
    revealedArea: [],
    burnPile: [],
    secretsHand: [],
    flagControl: [],
    isEliminated: false,
    vestedFactions: null,
    vestedTriggered: false,
  };
}

// Suppress unused import warning — used for Baron-E check above
void LEADER_BY_ID;

export function initGame(
  roomCode: string,
  players: { id: string; displayName: string; leaderId: string }[]
): GameState {
  const playerOrder = shuffle(players.map(p => p.id));

  // Auction row: 5 cards from shuffled Imperium deck
  const imperiumDeck = shuffle(buildImperiumDeck());
  const auctionCards = imperiumDeck.splice(0, 5) as (string | null)[];

  // Board
  const emptyAgents: Record<SpaceId, string[]> = {} as Record<SpaceId, string[]>;
  for (const space of SPACES) emptyAgents[space.id] = [];

  // Market deck: DI-style structured deck
  const marketDeck = buildMarketDeck();
  const firstDay = marketDeck[0];
  const remainingDeck = marketDeck.slice(1);

  const playerMap: Record<string, PlayerState> = {};
  for (const p of players) playerMap[p.id] = initPlayer(p.id, p.displayName, p.leaderId);

  return {
    id: roomCode,
    phase: 'ROUND',
    round: 1,
    activePlayerId: playerOrder[0],
    players: playerMap,
    playerOrder,
    board: {
      agents: emptyAgents,
      flagControl: { BOMBAY: null, LAMU: null, 'FLOR-DE-LA-MAR': null },
      alliances: { CR: null, EI: null, SW: null, OM: null },
    },
    auction: { cards: auctionCards },
    imperiumDeck, // remaining cards for refilling auction row
    market: {
      deck: remainingDeck,
      activeDay: firstDay,
      winnerId: null,
    },
    charterPile: Array(6).fill('S2'), // Company Charter cards for Charter Rights space
    secretsDeck: {
      exploration: shuffle(['SEC-E01','SEC-E02','SEC-E03','SEC-E04','SEC-E05','SEC-E06','SEC-E07','SEC-E08']),
      auction: shuffle(['SEC-A01','SEC-A02','SEC-A03']),
      endgame: shuffle(['SEC-G01','SEC-G02','SEC-G03']),
    },
    permanentStocks: { LTR: 10, W1: 8 },
    log: [],
    winnerIds: null,
    settings: { maxPlayers: players.length as 2 | 3 | 4, legacyGoal: 10 },
  };
}
