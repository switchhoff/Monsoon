/**
 * gameReducer — pure game logic following Dune: Imperium rules exactly.
 *
 * KEY RULES:
 * 1. Cards played on Agent turns (Sail): only SAIL box fires. Goes to playArea.
 *    Agent-played cards never contribute leverage/influence.
 * 2. Cards revealed during Harbour: only HARBOUR box fires.
 *    Leverage (⚔️) and Influence (✦) count ONLY from revealedArea cards.
 * 3. Cargo committed to market at port spaces (Agent turn only).
 *    Harbour does NOT let you choose cargo — already locked in.
 * 4. SELLING POWER requires cargo > 0. Zero cargo = cannot compete; gets no reward.
 *    SP = (cargoInMarket × 2) + (leverage from revealedArea) — but only if cargo > 0.
 * 5. Buying Power = influence from revealedArea cards only.
 * 6. One agent per space per round — enforced by agentLimit check.
 * 7. Faction spaces: accessible by anyone who can pay the resource cost (if any).
 *    No Trust gate for accessing spaces; Trust gates removed.
 * 8. Trust 2 → +1 LGY. Trust 4 → +1 LGY + faction bonus + Alliance token.
 *    Alliance token stolen: previous holder loses 1 LGY when someone surpasses them.
 * 9. Hand fixed at round start (5 cards). No redraw except via space/card draw effects.
 *   Cleanup deals new 5-card hand for next round.
 */

import type {
  GameState, GameAction, PlayerState, SpaceId, FactionId, ResourceType, EffectSymbol,
} from '../types';
import { CARD_BY_ID, PERMANENT_AUCTION_IDS } from '../data/cards';
import { SPACE_BY_ID, IVORY_SELL_TIERS } from '../data/spaces';
import { MARKET_DAY_BY_ID } from '../data/marketDays';
import { LEADER_BY_ID } from '../data/leaders';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function addLog(state: GameState, playerId: string, action: string, detail?: string): GameState {
  return { ...state, log: [...state.log, { timestamp: Date.now(), playerId, action, detail }] };
}

function addResource(p: PlayerState, resource: ResourceType, amount: number): PlayerState {
  return { ...p, resources: { ...p.resources, [resource]: Math.max(0, p.resources[resource] + amount) } };
}

/** Count how many cards of a given faction are currently in play (playArea + revealedArea). */
function countCardsByFactionInPlay(p: PlayerState, faction: FactionId | null): number {
  if (!faction) return 0;
  const playAreaCount = p.playArea.filter(cid => {
    const card = CARD_BY_ID[cid];
    return card && card.factions.includes(faction);
  }).length;
  const revealedCount = p.revealedArea.filter(cid => {
    const card = CARD_BY_ID[cid];
    return card && card.factions.includes(faction);
  }).length;
  return playAreaCount + revealedCount;
}

/** Get conditional harbour effects based on trust bonds and alliances. */
function getConditionalHarbourEffects(cardId: string, p: PlayerState): EffectSymbol[] {
  const baseCard = CARD_BY_ID[cardId];
  if (!baseCard || !baseCard.harbour) return [];

  let effects: EffectSymbol[] = [...baseCard.harbour];
  const swBond = p.trust.SW >= 2;
  const swAlliance = p.trustMilestones.SW === 4;
  const crAlliance = p.trustMilestones.CR === 4;

  // ── Swallow Bond/Alliance Conditionals ──
  // W3/W4: 4 Leverage if bond, 6 if alliance
  if (cardId === 'W3' || cardId === 'W4') {
    effects = effects.filter(e => e.type !== 'LEV');
    if (swBond || swAlliance) {
      const leverage = swAlliance ? 6 : 4;
      effects.push({ type: 'LEV', amount: leverage });
    }
  }

  // W6/W7: base 1 Influence, +3 Leverage if SW bond
  if (cardId === 'W6' || cardId === 'W7') {
    const hasBase = effects.some(e => e.type === 'LEV');
    if (!hasBase && (swBond || swAlliance)) {
      effects.push({ type: 'LEV', amount: 3 });
    }
  }

  // W8: base 1 Influence + 1 Leverage, +1 Ivory if SW bond
  if (cardId === 'W8') {
    if (swBond || swAlliance) {
      if (!effects.some(e => e.type === 'RESOURCE' && (e as any).resource === 'IVR')) {
        effects.push({ type: 'RESOURCE', resource: 'IVR', amount: 1 });
      }
    }
  }

  // W9: base 1 Leverage, +1 SW Trust if SW bond
  if (cardId === 'W9') {
    if (swBond || swAlliance) {
      if (!effects.some(e => e.type === 'TRUST' && (e as any).faction === 'SW')) {
        effects.push({ type: 'TRUST', faction: 'SW', amount: 1 });
      }
    }
  }

  // ── Crown Alliance Conditional ──
  // C2: 4 Influence only if CR alliance
  if (cardId === 'C2') {
    effects = effects.filter(e => e.type !== 'LEV' && e.type !== 'ALLY');
    if (crAlliance) {
      effects.push({ type: 'LEV', amount: 4 });
    }
  }

  // ── Swallow Bond Conditional ──
  // O4: 3 Influence + 1 Ivory only if SW bond
  if (cardId === 'O4') {
    if (!(swBond || swAlliance)) {
      effects = effects.filter(e => e.type !== 'RESOURCE' && e.type !== 'LEV');
    }
  }

  // ── C6: +2 Influence per SW card in play ──
  if (cardId === 'C6') {
    const swCardCount = countCardsByFactionInPlay(p, 'SW');
    effects = effects.filter(e => e.type !== 'LEV');
    if (swCardCount > 0) {
      effects.push({ type: 'LEV', amount: swCardCount * 2 });
    }
  }

  return effects;
}

/** Trust milestone bonuses — mirrors DI Influence track at 2 (1 VP) and 4 (Alliance + bonus). */
const TRUST4_BONUS: Record<FactionId, EffectSymbol[]> = {
  CR: [{ type: 'RESOURCE', resource: 'GLD', amount: 3 }],
  EI: [{ type: 'RESOURCE', resource: 'CGO', amount: 2 }], // 2 cargo to hold (stall), not market
  SW: [{ type: 'RESOURCE', resource: 'MAP', amount: 1 }],
  OM: [{ type: 'RESOURCE', resource: 'SCR', amount: 1 }],
};

/**
 * Add trust to a player. Returns which milestones were crossed so callers handle alliance.
 *
 * Rules:
 *   Trust 2 → +1 LGY (revoked if drops below 2)
 *   Trust 4 → Alliance token + +1 LGY + faction bonus (alliance stealable until T6)
 *   Trust 6 → Alliance permanently locked; no further trust gain in this faction
 */
function addTrust(
  p: PlayerState,
  faction: FactionId,
  amount: number,
): { player: PlayerState; reachedT4: boolean; reachedT6: boolean } {
  // Trust 6 = permanent lock — cannot gain more trust here
  if (p.trustMilestones[faction] === 6) return { player: p, reachedT4: false, reachedT6: false };

  const oldLevel = p.trust[faction];
  const newLevel = Math.max(0, Math.min(6, oldLevel + amount));
  let updated: PlayerState = { ...p, trust: { ...p.trust, [faction]: newLevel } };
  let reachedT4 = false;
  let reachedT6 = false;

  // Trust 2: +1 LGY when first crossing
  if (oldLevel < 2 && newLevel >= 2 && updated.trustMilestones[faction] < 2) {
    updated = addResource(updated, 'LGY', 1);
    updated = { ...updated, trustMilestones: { ...updated.trustMilestones, [faction]: 2 } };
  }
  // Drop below 2: lose the milestone LGY
  if (oldLevel >= 2 && newLevel < 2 && updated.trustMilestones[faction] >= 2) {
    updated = addResource(updated, 'LGY', -1);
    updated = { ...updated, trustMilestones: { ...updated.trustMilestones, [faction]: 0 } };
  }

  // Trust 4: Alliance — +1 LGY + faction bonus (this LGY travels with the alliance token)
  if (oldLevel < 4 && newLevel >= 4 && updated.trustMilestones[faction] < 4) {
    updated = addResource(updated, 'LGY', 1);
    for (const eff of TRUST4_BONUS[faction]) {
      if (eff.type === 'RESOURCE') updated = addResource(updated, eff.resource, eff.amount);
      else if (eff.type === 'DRAW') updated = drawCards(updated, eff.amount);
    }
    updated = { ...updated, trustMilestones: { ...updated.trustMilestones, [faction]: 4 } };
    reachedT4 = true;
  }

  // Trust 6: lock the alliance permanently
  if (newLevel >= 6 && updated.trustMilestones[faction] < 6) {
    updated = { ...updated, trustMilestones: { ...updated.trustMilestones, [faction]: 6 } };
    reachedT6 = true;
  }

  return { player: updated, reachedT4, reachedT6 };
}

/**
 * Transfer alliance token to gainerId for a faction.
 *   - If current holder is at Trust 6 (locked), transfer is blocked.
 *   - Previous holder loses the alliance LGY point.
 *   - forceGrant = true skips the lock check (used when gainerId themselves reach T6).
 */
function handleAllianceGain(
  state: GameState,
  gainerId: string,
  faction: FactionId,
  forceGrant = false,
): GameState {
  const currentHolder = state.board.alliances[faction];

  // If current holder has locked the alliance at T6, no one can take it
  if (!forceGrant && currentHolder && currentHolder !== gainerId) {
    const holder = state.players[currentHolder];
    if (holder && holder.trustMilestones[faction] === 6) return state; // locked — blocked
  }

  let players = { ...state.players };
  if (currentHolder && currentHolder !== gainerId && players[currentHolder]) {
    // Previous holder loses the 1 LGY associated with the alliance token
    players = { ...players, [currentHolder]: addResource(players[currentHolder], 'LGY', -1) };
  }

  const alliances = { ...state.board.alliances, [faction]: gainerId };
  return { ...state, players, board: { ...state.board, alliances } };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawCards(p: PlayerState, count: number): PlayerState {
  let deck = [...p.deck], discard = [...p.discard];
  const hand = [...p.hand];
  for (let i = 0; i < count; i++) {
    if (deck.length === 0) {
      if (discard.length === 0) break; // nothing left to draw
      deck = shuffle(discard); discard = [];
    }
    hand.push(deck.shift()!);
  }
  return { ...p, deck, discard, hand };
}

/** Remove only the first occurrence of item from arr. Returns new array. */
function removeOne(arr: string[], item: string): string[] {
  const idx = arr.indexOf(item);
  if (idx === -1) return arr;
  return [...arr.slice(0, idx), ...arr.slice(idx + 1)];
}

/** Draw `count` exploration secrets into player's secretsHand from the game secretsDeck. */
function drawSecrets(state: GameState, playerId: string, count: number): GameState {
  const deck = [...state.secretsDeck.exploration];
  const drawn: string[] = [];
  for (let i = 0; i < count; i++) {
    if (deck.length === 0) break;
    drawn.push(deck.shift()!);
  }
  if (drawn.length === 0) return state;
  const p = state.players[playerId];
  return {
    ...state,
    players: { ...state.players, [playerId]: { ...p, secretsHand: [...p.secretsHand, ...drawn] } },
    secretsDeck: { ...state.secretsDeck, exploration: deck },
  };
}

/**
 * Apply a list of effects to a player.
 * CHOICE and FLAG require UI interaction — skipped here.
 * For Trust effects, returns reachedT4 flags so callers can handle alliance steal.
 */
function applyEffects(
  p: PlayerState,
  effects: EffectSymbol[],
): { player: PlayerState; t4Factions: FactionId[]; t6Factions: FactionId[] } {
  let out = p;
  const t4Factions: FactionId[] = [];
  const t6Factions: FactionId[] = [];
  for (const eff of effects) {
    if (eff.type === 'RESOURCE') out = addResource(out, eff.resource, eff.amount);
    else if (eff.type === 'DRAW') out = drawCards(out, eff.amount);
    else if (eff.type === 'TRUST' && eff.faction !== 'ANY') {
      const { player, reachedT4, reachedT6 } = addTrust(out, eff.faction as FactionId, eff.amount);
      out = player;
      if (reachedT6) t6Factions.push(eff.faction as FactionId);
      else if (reachedT4) t4Factions.push(eff.faction as FactionId);
    }
    else if (eff.type === 'AGT') out = { ...out, agentsRemaining: out.agentsRemaining + 1 };
    else if (eff.type === 'PERM_INFLUENCE') out = { ...out, permanentInfluence: out.permanentInfluence + eff.amount };
    else if (eff.type === 'PERM_AGENT') out = { ...out, maxAgents: Math.max(out.maxAgents, 3), agentsRemaining: Math.max(out.agentsRemaining, 3) };
    else if (eff.type === 'TEMP_INFLUENCE') out = { ...out, tempInfluence: out.tempInfluence + eff.amount };
    else if (eff.type === 'DEPLOY_CARGO') {
      const amount = Math.min(eff.amount, out.resources.CGO);
      if (amount > 0) {
        out = addResource(out, 'CGO', -amount);
        out = { ...out, cargoInMarket: out.cargoInMarket + amount };
      }
    }
    else if (eff.type === 'UNDEPLOY_CARGO') {
      const amount = Math.min(eff.amount, out.cargoInMarket);
      if (amount > 0) {
        out = { ...out, cargoInMarket: out.cargoInMarket - amount };
        out = addResource(out, 'CGO', amount);
      }
    }
    // LEV: counted separately in HARBOUR
    // BURN: handled at PLACE_AGENT call site
    // GAIN_CARD: handled at PLACE_AGENT call site (needs state.charterPile)
    // TRASH_DRAW: handled at PLACE_AGENT call site (needs trashCardId from action)
    // CHOICE, FLAG, SGN, ALLY: UI interaction required, skipped
  }
  return { player: out, t4Factions, t6Factions };
}

/** Apply effects and handle any alliance changes in state. */
function applyEffectsToState(
  state: GameState,
  playerId: string,
  effects: EffectSymbol[],
): GameState {
  let player = state.players[playerId];

  // CHOICE: pause and store options for UI to prompt player
  const choiceEffect = effects.find(e => e.type === 'CHOICE') as { type: 'CHOICE'; options: EffectSymbol[][] } | undefined;
  if (choiceEffect) {
    player = { ...player, pendingChoice: { cardId: '', options: choiceEffect.options } };
    return { ...state, players: { ...state.players, [playerId]: player } };
  }

  // OPPONENT_CHOICE: pause and create pending choices for each opponent
  const opponentChoiceEffect = effects.find(e => e.type === 'OPPONENT_CHOICE') as { type: 'OPPONENT_CHOICE'; options: EffectSymbol[][] } | undefined;
  if (opponentChoiceEffect) {
    const opponents = state.playerOrder.filter(pid => pid !== playerId);
    const pendingChoices: Record<string, EffectSymbol[][]> = {};
    opponents.forEach(opponentId => {
      pendingChoices[opponentId] = opponentChoiceEffect.options;
    });
    return { ...state, pendingOpponentChoices: pendingChoices };
  }

  // SGN (signet ring): fire leader's signet sailEffect and apply here, then remove SGN from list.
  const hasSgn = effects.some(e => e.type === 'SGN');
  let postSgnEffects: EffectSymbol[] = effects.filter(e => e.type !== 'SGN');
  if (hasSgn) {
    const leader = LEADER_BY_ID[player.leaderId];
    if (leader) {
      const signetSailEffects: EffectSymbol[] = (leader.signet.sailEffect ?? []).filter(e => e.type !== 'SGN');
      // Complex signet abilities (GUY-H Leverage, BARON-E Nobility) handled separately below.
      // Simple ones (TOM-E, TOM-H, GUY-E, BARON-H, DORIAN) applied directly.
      if (player.leaderId !== 'GUY-H' && player.leaderId !== 'BARON-E') {
        postSgnEffects = [...postSgnEffects, ...signetSailEffects];
      }
    }
  }

  // SCR gains draw actual cards from the exploration secrets deck — handle at state level.
  // TOM-H passive: IVR gains from space effects → gain 1 fewer IVR, draw a card instead.
  let scrGain = 0;
  const transformedEffects = postSgnEffects.map(e => {
    if (e.type === 'RESOURCE' && e.resource === 'SCR') { scrGain += e.amount; return null; }
    return e;
  }).filter(Boolean) as EffectSymbol[];

  // TOM-H: swap IVR gain (from space) → -1 IVR + draw 1
  let tomHDrawBonus = 0;
  const finalEffects = player.leaderId === 'TOM-H'
    ? transformedEffects.map(e => {
        if (e.type === 'RESOURCE' && e.resource === 'IVR' && e.amount > 0) {
          tomHDrawBonus += 1;
          return { ...e, amount: Math.max(0, e.amount - 1) };
        }
        return e;
      })
    : transformedEffects;

  const { player: updated, t4Factions, t6Factions } = applyEffects(player, finalEffects);
  let next = { ...state, players: { ...state.players, [playerId]: updated } };

  // TOM-H: draw bonus card for each IVR converted
  if (tomHDrawBonus > 0) {
    const pTom = drawCards(next.players[playerId], tomHDrawBonus);
    next = { ...next, players: { ...next.players, [playerId]: pTom } };
  }

  // Draw secret cards for SCR gains
  if (scrGain > 0) next = drawSecrets(next, playerId, scrGain);
  // T6 = force-grant alliance (permanent lock) — runs before T4 so T4 is skipped if T6 also fired
  for (const faction of t6Factions) {
    next = handleAllianceGain(next, playerId, faction, true);
  }
  for (const faction of t4Factions) {
    next = handleAllianceGain(next, playerId, faction, false);
  }

  // Complex signet abilities resolved after main effects
  if (hasSgn) {
    const pAfter = next.players[playerId];
    if (pAfter.leaderId === 'BARON-E') {
      // Nobility: +1 CGO, or +2 CGO if player holds any alliance
      const hasAlliance = Object.values(next.board.alliances).some(holder => holder === playerId);
      const cgoGain = hasAlliance ? 2 : 1;
      next = { ...next, players: { ...next.players, [playerId]: addResource(pAfter, 'CGO', cgoGain) } };
    }
    // GUY-H Leverage: requires UI prompt — flagged via log; actual trust grant via future CHOOSE_TRUST action
    if (pAfter.leaderId === 'GUY-H') {
      next = addLog(next, playerId, 'SIGNET', 'GUY-H Leverage: pay 1 IVR → trust in weaker faction (choose in UI)');
    }
  }

  return next;
}

function nextActive(state: GameState): string | null {
  const { playerOrder, players, activePlayerId } = state;
  const idx = playerOrder.indexOf(activePlayerId ?? playerOrder[0]);
  for (let i = 1; i <= playerOrder.length; i++) {
    const pid = playerOrder[(idx + i) % playerOrder.length];
    if (players[pid] && !players[pid].isEliminated && !players[pid].hasHarboured) return pid;
  }
  return null;
}

function allHarboured(state: GameState): boolean {
  return state.playerOrder.every(pid => state.players[pid].isEliminated || state.players[pid].hasHarboured);
}

function checkWin(state: GameState): GameState {
  const winners = Object.values(state.players).filter(p => p.resources.LGY >= state.settings.legacyGoal);
  return winners.length ? { ...state, winnerIds: winners.map(w => w.id) } : state;
}

/** Total CGO gained from an effect list (for max cargo commit calc). */
function cargoGainFromEffects(effects: EffectSymbol[] | undefined): number {
  if (!effects) return 0;
  return effects
    .filter((e): e is { type: 'RESOURCE'; resource: 'CGO'; amount: number } =>
      e.type === 'RESOURCE' && (e as { type: 'RESOURCE'; resource: ResourceType; amount: number }).resource === 'CGO')
    .reduce((sum, e) => sum + e.amount, 0);
}

// ─── Reducer ─────────────────────────────────────────────────────────────────

export function applyAction(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    // ── SAIL (Agent Turn) ────────────────────────────────────────────────────
    case 'PLACE_AGENT': {
      const { playerId, cardId, spaceId, cargoToCommit = 0, ivoryToSell, trashCardId } = action;
      const player = state.players[playerId];
      const card = CARD_BY_ID[cardId];
      const space = SPACE_BY_ID[spaceId];
      if (!player || !card || !space) return state;
      if (state.activePlayerId !== playerId || state.phase !== 'ROUND') return state;
      if (player.hasHarboured || player.agentsRemaining <= 0) return state;
      if (!player.hand.includes(cardId)) return state;
      // One agent per space per round (agentLimit = 1 for all spaces)
      // DORIAN-H Royal Privilege: opponent agents at DARK_BLUE/PURPLE don't block
      const spaceAgents = state.board.agents[spaceId] ?? [];
      let blockingAgents = spaceAgents.length;
      if (player.leaderId === 'DORIAN-H' && (space.colour === 'DARK_BLUE' || space.colour === 'PURPLE')) {
        blockingAgents = spaceAgents.filter(a => a === playerId).length;
      }
      if (blockingAgents >= space.agentLimit) return state;

      // Card must grant access to this space (by named location or colour)
      const canAccess =
        card.locations.includes(spaceId) ||
        card.locationColours.includes(space.colour) ||
        (space.colour === 'FACTION' && card.locationColours.includes('FACTION'));
      if (!canAccess) return state;

      // Once-per-game spaces: block if player already visited this space
      if (space.oncePerGame && player.visitedOnceSpaces.includes(spaceId)) return state;

      // Trust gate (e.g. Zanzibar requires SW trust ≥ 2)
      if (space.trustGate && player.trust[space.trustGate.faction] < space.trustGate.minLevel) return state;

      // Enforce space resource cost
      if (space.cost && player.resources[space.cost.resource] < space.cost.amount) return state;

      // Sell Ivory requires at least 2 IVR
      if (spaceId === 'SELL-IVORY') {
        if (player.resources.IVR < 2) return state;
        const tier = ivoryToSell ?? 2;
        if (player.resources.IVR < tier) return state;
      }

      // Cards with BURN in their sail effects are permanently removed from game (go to burnPile)
      const sailBurns = (card.sail ?? []).some(e => e.type === 'BURN');

      // ── Build updated player state ──
      let p: PlayerState = {
        ...player,
        hand: removeOne(player.hand, cardId), // remove only ONE instance (deck may have duplicates)
        // BURN card: goes to burnPile (out of game). Normal card: goes to playArea.
        playArea: sailBurns ? player.playArea : [...player.playArea, cardId],
        burnPile: sailBurns ? [...player.burnPile, cardId] : player.burnPile,
        agentsRemaining: player.agentsRemaining - 1,
      };

      // Pay space cost (GUY-H passive: Indian Ocean / BLUE spaces cost 1 less GLD)
      if (space.cost) {
        let costAmount = space.cost.amount;
        if (p.leaderId === 'GUY-H' && space.colour === 'DARK_BLUE' && space.cost.resource === 'GLD') {
          costAmount = Math.max(0, costAmount - 1);
        }
        p = addResource(p, space.cost.resource, -costAmount);

        // ── DORIAN-E passive: Desert Gold — whenever gold is spent on space cost, draw a card ──
        if (p.leaderId === 'DORIAN-E' && space.cost.resource === 'GLD') {
          p = drawCards(p, 1);
        }
      }

      // Apply SAIL effects from card
      let sailEffects = [...(card.sail ?? [])];

      // ── Conditional sail effects ──
      // E2 (East Indiaman): draw 2 only if ≥2 EI faction cards in play
      if (cardId === 'E2') {
        const eiCardCount = countCardsByFactionInPlay(p, 'EI');
        if (eiCardCount < 2) {
          sailEffects = sailEffects.filter(e => e.type !== 'DRAW');
        }
      }

      // O1 (Raid African Coast): +2 Ivory only if another OM faction card in play
      if (cardId === 'O1') {
        const omCardCount = countCardsByFactionInPlay(p, 'OM');
        if (omCardCount < 1) {
          sailEffects = sailEffects.filter(e => !(e.type === 'RESOURCE' && (e as any).resource === 'IVR'));
        }
      }

      // O10 (Imam): CHOICE +1 Trust only if another OM faction card in play
      if (cardId === 'O10') {
        const omCardCount = countCardsByFactionInPlay(p, 'OM');
        if (omCardCount < 1) {
          sailEffects = sailEffects.filter(e => e.type !== 'CHOICE');
        }
      }

      let next = applyEffectsToState(
        { ...state, players: { ...state.players, [playerId]: p } },
        playerId,
        sailEffects,
      );
      p = next.players[playerId];

      // Apply space onAgentPlace effects (CHOICE skipped — handled below for SELL-IVORY)
      let spaceEffects = [...(space.onAgentPlace ?? [])];

      // ── N11 (Extra Longboat): double all ivory gained ──
      if (cardId === 'N11') {
        spaceEffects = spaceEffects.map(e =>
          e.type === 'RESOURCE' && (e as any).resource === 'IVR'
            ? { ...e, amount: (e as any).amount * 2 }
            : e
        );
      }

      // ── N5 (Promises Kept): double all trust gained ──
      if (cardId === 'N5') {
        spaceEffects = spaceEffects.map(e =>
          e.type === 'TRUST'
            ? { ...e, amount: (e as any).amount * 2 }
            : e
        );
      }

      next = applyEffectsToState(next, playerId, spaceEffects);
      p = next.players[playerId];

      // ── N2 (Bribery): each opponent loses 1 cargo from stall ──
      if (cardId === 'N2') {
        for (const oppId of next.playerOrder) {
          if (oppId !== playerId) {
            const opp = next.players[oppId];
            if (opp && opp.resources.CGO > 0) {
              next = { ...next, players: { ...next.players, [oppId]: addResource(opp, 'CGO', -1) }};
            }
          }
        }
      }

      // ── GAIN_CARD (Charter Rights): take S2 from charterPile → player discard ──
      const hasGainCard = (space.onAgentPlace ?? []).some(e => e.type === 'GAIN_CARD');
      if (hasGainCard) {
        const gainCardEffect = (space.onAgentPlace ?? []).find(e => e.type === 'GAIN_CARD') as { type: 'GAIN_CARD'; cardId: string } | undefined;
        if (gainCardEffect && next.charterPile.length > 0) {
          const charterPile = [...next.charterPile];
          charterPile.shift(); // take one S2
          p = { ...next.players[playerId], discard: [...next.players[playerId].discard, gainCardEffect.cardId] };
          next = { ...next, charterPile, players: { ...next.players, [playerId]: p } };
        }
      }

      // ── TRASH_DRAW (Political Purge): trash trashCardId → burnPile, draw N ──
      const hasTrashDraw = (space.onAgentPlace ?? []).some(e => e.type === 'TRASH_DRAW');
      if (hasTrashDraw && trashCardId) {
        const trashEffect = (space.onAgentPlace ?? []).find(e => e.type === 'TRASH_DRAW') as { type: 'TRASH_DRAW'; drawCount: number } | undefined;
        const trashId = trashCardId;
        p = next.players[playerId];
        // Remove from hand, playArea, or revealedArea — whichever has it
        const inHand = p.hand.includes(trashId);
        const inPlay = p.playArea.includes(trashId);
        const inRevealed = p.revealedArea.includes(trashId);
        if (inHand || inPlay || inRevealed) {
          p = {
            ...p,
            hand: inHand ? removeOne(p.hand, trashId) : p.hand,
            playArea: inPlay ? removeOne(p.playArea, trashId) : p.playArea,
            revealedArea: inRevealed ? removeOne(p.revealedArea, trashId) : p.revealedArea,
            burnPile: [...p.burnPile, trashId],
          };
          if (trashEffect) p = drawCards(p, trashEffect.drawCount);
          next = { ...next, players: { ...next.players, [playerId]: p } };
        }
      }

      // ── Sell Ivory: resolve CHOICE manually ──
      if (spaceId === 'SELL-IVORY') {
        const tier = ivoryToSell ?? 2;
        const sellTier = IVORY_SELL_TIERS.find(([ivr]) => ivr === tier) ?? IVORY_SELL_TIERS[0];
        const [ivorySpent, goldGained] = sellTier;
        p = addResource(p, 'IVR', -ivorySpent);
        p = addResource(p, 'GLD', goldGained);
        next = { ...next, players: { ...next.players, [playerId]: p } };
      }

      // ── TOM-E passive: visit Letter of Marque → +1 trust in faction of choice ──
      if (p.leaderId === 'TOM-E' && spaceId === 'LETTER-OF-MARQUE') {
        p = next.players[playerId];
        // Set pendingChoice with faction options
        p = { ...p, pendingChoice: {
          cardId: 'TOM-E-CAPTAIN',
          options: [
            [{ type: 'TRUST', faction: 'CR', amount: 1 }],
            [{ type: 'TRUST', faction: 'EI', amount: 1 }],
            [{ type: 'TRUST', faction: 'SW', amount: 1 }],
            [{ type: 'TRUST', faction: 'OM', amount: 1 }],
          ],
        }};
        next = { ...next, players: { ...next.players, [playerId]: p } };
      }

      // ── Cargo sell vs stall choice ──
      // cargoToCommit = how many of the newly gained cargo to put up for sale this market.
      // Applies to any space that gives cargo (not just ports).
      // Sold cargo is consumed after market; stalled cargo persists in CGO resource.
      if (cargoToCommit > 0) {
        const cargoGainedThisTurn = cargoGainFromEffects(card.sail) + cargoGainFromEffects(space.onAgentPlace);
        const actualSell = Math.min(cargoToCommit, cargoGainedThisTurn, p.resources.CGO);
        if (actualSell > 0) {
          p = addResource(p, 'CGO', -actualSell);
          p = { ...p, cargoInMarket: p.cargoInMarket + actualSell };
          next = { ...next, players: { ...next.players, [playerId]: p } };
        }

        // ── BARON-H passive: Vested Interest — first time 4+ cargo committed, gain trust ──
        p = next.players[playerId];
        if (p.leaderId === 'BARON-H' && !p.vestedTriggered && p.vestedFactions && p.cargoInMarket >= 4) {
          let baronP = p;
          for (const faction of p.vestedFactions) {
            const { player: updated } = applyEffects(baronP, [{ type: 'TRUST', faction, amount: 1 }]);
            baronP = updated;
          }
          baronP = { ...baronP, vestedTriggered: true };
          next = { ...next, players: { ...next.players, [playerId]: baronP } };
        }
      }

      // ── Flag control bonus: controller gains bonus when any agent lands here ──
      if (space.isFlag) {
        const controllerId = next.board.flagControl[spaceId];
        if (controllerId && controllerId !== playerId && next.players[controllerId]) {
          const flagBonus: Record<string, ResourceType> = {
            'BOMBAY': 'GLD', 'LAMU': 'GLD', 'FLOR-DE-LA-MAR': 'IVR',
          };
          const resource = flagBonus[spaceId];
          if (resource) {
            next = { ...next, players: {
              ...next.players,
              [controllerId]: addResource(next.players[controllerId], resource, 1),
            }};
          }
        }
      }

      // Track once-per-game visits
      if (space.oncePerGame) {
        const p2 = next.players[playerId];
        next = { ...next, players: { ...next.players, [playerId]: {
          ...p2, visitedOnceSpaces: [...p2.visitedOnceSpaces, spaceId],
        }}};
      }

      // Place agent on board
      const agents = { ...next.board.agents, [spaceId]: [...(next.board.agents[spaceId] ?? []), playerId] };

      // If player has pending CHOICE or OPPONENT_CHOICE, don't advance or set turn end yet
      const playerAfterEffects = next.players[playerId];
      const hasPendingChoice = playerAfterEffects.pendingChoice || next.pendingOpponentChoices;

      next = {
        ...next,
        board: { ...next.board, agents },
        activePlayerId: playerId,
        pendingTurnEnd: !hasPendingChoice,
      };

      const cargoNote = space.isPort && cargoToCommit > 0 ? ` | 📦${cargoToCommit} committed` : '';
      const ivoryNote = spaceId === 'SELL-IVORY' ? ` | sold ${ivoryToSell ?? 2}🐘` : '';
      return addLog(next, playerId, 'SAIL', `${card.name} → ${space.name}${cargoNote}${ivoryNote}`);
    }

    // ── HARBOUR (Reveal Turn) ────────────────────────────────────────────────
    case 'HARBOUR': {
      const { playerId } = action;
      const player = state.players[playerId];
      if (!player || state.activePlayerId !== playerId || state.phase !== 'ROUND') return state;
      if (player.hasHarboured) return state;

      // Flip remaining hand cards face-up into revealedArea
      let p: PlayerState = {
        ...player,
        hasHarboured: true,
        revealedArea: [...player.hand],
        hand: [],
      };

      // Apply HARBOUR effects ONLY from revealedArea cards
      let totalLeverage = 0;
      let totalInfluence = 0;
      let next = { ...state, players: { ...state.players, [playerId]: p } };

      for (const cid of p.revealedArea) {
        const card = CARD_BY_ID[cid];
        if (!card) continue;
        totalInfluence += card.influence;
        totalLeverage += card.leverage;

        // Get conditional harbour effects (handles both conditional & base effects)
        const currentP = next.players[playerId];
        const effectsToApply = getConditionalHarbourEffects(cid, currentP);
        if (effectsToApply.length > 0) {
          next = applyEffectsToState(next, playerId, effectsToApply);
          // accumulate LEV effects
          for (const eff of effectsToApply) {
            if (eff.type === 'LEV') totalLeverage += eff.amount;
          }
        }
      }
      p = next.players[playerId];

      // SELLING POWER: only counts if cargo > 0 (must have committed cargo to compete)
      const sp = p.cargoInMarket > 0 ? p.cargoInMarket * 2 + totalLeverage : 0;
      // BUYING POWER: revealedArea influence + permanent influence (Letter of Marque) + temp influence (Leadenhall)
      const bp = totalInfluence + p.permanentInfluence + p.tempInfluence;
      p = { ...p, sellingPower: sp, buyingPower: bp };
      next = { ...next, players: { ...next.players, [playerId]: p } };

      // Stay active — player now picks from auction row before confirming
      // activePlayerId remains this player; CONFIRM_BUY advances the turn
      next = { ...next, players: { ...next.players, [playerId]: p } };
      next = addLog(next, playerId, 'HARBOUR',
        `SP:${sp}${p.cargoInMarket === 0 ? ' (no cargo — cannot compete)' : ` (📦${p.cargoInMarket}×2+⚔️${totalLeverage})`} | BP:${bp}✦ — now choose auction purchase`
      );
      return checkWin(next);
    }

    // ── CONFIRM BUY (post-Harbour auction purchase) ──────────────────────────
    case 'CONFIRM_BUY': {
      const { playerId, buyCardId } = action;
      const player = state.players[playerId];
      // Must have harboured and still be active player
      if (!player || !player.hasHarboured || state.activePlayerId !== playerId || state.phase !== 'ROUND') return state;

      let p: PlayerState = { ...player };
      let next = { ...state };
      let auction = { ...state.auction };
      let imperiumDeck = [...state.imperiumDeck];

      let permanentStocks = { ...state.permanentStocks };

      if (buyCardId) {
        const card = CARD_BY_ID[buyCardId];
        // DORIAN-H Early Promotion: -1 influence for reserved card
        let cost = card?.cost ?? 0;
        if (card && auction.reserved?.cardId === buyCardId && auction.reserved?.playerId === playerId) {
          cost = Math.max(0, cost - 1);
        }
        if (card && p.buyingPower >= cost) {
          if (PERMANENT_AUCTION_IDS.includes(buyCardId)) {
            // LTR / W1 — limited but always-visible supply
            const stock = permanentStocks[buyCardId] ?? 0;
            if (stock > 0) {
              permanentStocks = { ...permanentStocks, [buyCardId]: stock - 1 };
              p = { ...p, discard: [...p.discard, buyCardId] };
              if (buyCardId === 'LTR') p = addResource(p, 'LGY', 1);
            }
          } else if (auction.cards.includes(buyCardId)) {
            const nextCard = imperiumDeck.length > 0 ? imperiumDeck.shift()! : null;
            auction = { cards: auction.cards.map(c => (c === buyCardId ? nextCard : c)) };
            p = { ...p, discard: [...p.discard, buyCardId] };
          }

          // Apply purchase effects if card has them
          if (card.purchase) {
            p = applyEffectsToState(next, playerId, card.purchase).players[playerId];
          }

          next = addLog(next, playerId, 'BUY', `Bought: ${card.name} (cost ${cost}✦)`);

          // Clear reserved card after purchase
          if (auction.reserved?.cardId === buyCardId) {
            auction = { ...auction, reserved: undefined };
          }
        }
      }

      // Clear reserved card at end of HARBOUR (if not purchased)
      // This happens after the player confirms their buy
      if (auction.reserved?.playerId === playerId && (!buyCardId || buyCardId !== auction.reserved.cardId)) {
        auction = { ...auction, reserved: undefined };
      }

      // Deduct card cost from buying power if purchased
      if (buyCardId) {
        const card = CARD_BY_ID[buyCardId];
        let cost = card?.cost ?? 0;
        if (card && auction.reserved?.cardId === buyCardId && auction.reserved?.playerId === playerId) {
          cost = Math.max(0, cost - 1);
        }
        if (card && p.buyingPower >= cost) {
          p = { ...p, buyingPower: p.buyingPower - cost };
        }
      }

      // Finalize selling power before moving to market
      // SELLING POWER: (cargoInMarket × 2) + leverage from revealedArea
      let totalLeverage = 0;
      for (const cid of p.revealedArea) {
        const card = CARD_BY_ID[cid];
        totalLeverage += card?.leverage ?? 0;
      }
      const finalSellingPower = p.cargoInMarket > 0 ? p.cargoInMarket * 2 + totalLeverage : 0;
      p = { ...p, sellingPower: finalSellingPower };

      next = {
        ...next,
        auction,
        imperiumDeck,
        permanentStocks,
        players: { ...next.players, [playerId]: p },
        activePlayerId: playerId,
        pendingTurnEnd: true,
      };

      if (allHarboured(next)) {
        next = { ...next, phase: 'MARKET', activePlayerId: null, pendingTurnEnd: false };
        next = addLog(next, '', 'ALL_HARBOURED', 'All players Harboured — resolving Market');
      }
      return checkWin(next);
    }

    // ── RESOLVE MARKET ───────────────────────────────────────────────────────
    case 'RESOLVE_MARKET': {
      if (state.phase !== 'MARKET') return state;
      const day = state.market.activeDay ? MARKET_DAY_BY_ID[state.market.activeDay] : null;
      if (!day) return { ...state, phase: 'CLEANUP' };

      // RULE: Only players with cargoInMarket > 0 compete. Zero cargo = no reward at all.
      const competitors = state.playerOrder
        .filter(pid => !state.players[pid].isEliminated && state.players[pid].cargoInMarket > 0)
        .sort((a, b) => state.players[b].sellingPower - state.players[a].sellingPower);

      const sps = competitors.map(pid => state.players[pid].sellingPower);

      // Tie handling (faithful to DI):
      // Tie for 1st → tied players each get 2nd-place reward
      // Tie for 2nd → tied players each get 3rd-place reward
      const getReward = (idx: number) => {
        if (idx === 0) return (competitors[1] && sps[0] === sps[1]) ? day.second : day.first;
        if (idx === 1) return (competitors[2] && sps[1] === sps[2]) ? (day.third ?? []) : day.second;
        return day.third ?? [];
      };

      let players = { ...state.players };
      competitors.forEach((pid, idx) => {
        if (idx >= 3) return;
        const rewards = getReward(idx);
        let p = players[pid];
        const { player: updated, t4Factions, t6Factions } = applyEffects(p, rewards);
        p = updated;
        players = { ...players, [pid]: p };
        let tempState = { ...state, players };
        for (const faction of t6Factions) tempState = handleAllianceGain(tempState, pid, faction, true);
        for (const faction of t4Factions) tempState = handleAllianceGain(tempState, pid, faction, false);
        players = tempState.players;
      });

      // Flag: 1st-place winner claims the port (if Market Day has FLAG effect)
      let flagControl = { ...state.board.flagControl };
      for (const eff of day.first) {
        if (eff.type === 'FLAG' && competitors[0]) flagControl = { ...flagControl, [eff.space]: competitors[0] };
      }

      let next: GameState = {
        ...state, players,
        board: { ...state.board, flagControl },
        market: { ...state.market, winnerId: competitors[0] ?? null },
        phase: 'CLEANUP',
      };
      const winnerName = competitors[0] ? state.players[competitors[0]]?.displayName : 'No one';
      next = addLog(next, competitors[0] ?? '', 'RESOLVE_MARKET',
        `${day.id} — ${winnerName} wins (SP:${sps[0] ?? 0}); ${state.playerOrder.length - competitors.length} player(s) had no cargo`
      );
      return checkWin(next);
    }

    // ── END CLEANUP ──────────────────────────────────────────────────────────
    case 'END_CLEANUP': {
      if (state.phase !== 'CLEANUP') return state;

      const cleanedPlayers: Record<string, PlayerState> = {};
      for (const [pid, p] of Object.entries(state.players)) {
        // Sold cargo (cargoInMarket) is consumed after the market — does NOT return to stall.
        // Stall cargo (CGO resource) persists unchanged into the next round.
        let cleaned: PlayerState = {
          ...p,
          resources: { ...p.resources },
          // All in-play cards (including any remaining hand if player didn't harbour) go to discard.
          // burnPile cards are permanently out of game — never go to discard.
          hand: [],
          discard: [...p.discard, ...p.hand, ...p.playArea, ...p.revealedArea],
          playArea: [],
          revealedArea: [],
          // burnPile persists across rounds — burned cards stay gone
          agentsRemaining: p.maxAgents, // Naval Acquisition may have raised this to 3
          hasHarboured: false,
          tempInfluence: 0, // Leadenhall Street bonus resets each round
          sellingPower: 0,
          cargoInMarket: 0,
          buyingPower: 0,
        };
        // Deal 5 new cards for the new round
        cleaned = drawCards(cleaned, 5);
        cleanedPlayers[pid] = cleaned;
      }

      const emptyAgents = {} as Record<SpaceId, string[]>;
      for (const space of Object.keys(state.board.agents) as SpaceId[]) emptyAgents[space] = [];

      // Refill any empty auction slots from Imperium deck
      const auction = { cards: [...state.auction.cards] };
      let imperiumDeck = [...state.imperiumDeck];
      for (let i = 0; i < auction.cards.length; i++) {
        if (auction.cards[i] === null && imperiumDeck.length > 0) {
          auction.cards[i] = imperiumDeck.shift()!;
        }
      }

      // Advance Market Day
      const nextActiveDay = state.market.deck.length > 0 ? state.market.deck[0] : null;
      const remainingDeck = state.market.deck.slice(1);

      // Rotate first-player clockwise each round
      const nextPlayerOrder = [...state.playerOrder.slice(1), state.playerOrder[0]];

      const next: GameState = {
        ...state,
        players: cleanedPlayers,
        phase: 'ROUND',
        round: state.round + 1,
        playerOrder: nextPlayerOrder,
        activePlayerId: nextPlayerOrder[0],
        board: { ...state.board, agents: emptyAgents },
        auction,
        imperiumDeck,
        market: { deck: remainingDeck, activeDay: nextActiveDay, winnerId: null },
      };
      return addLog(next, '', 'END_CLEANUP',
        `Round ${next.round} begins — Market Day: ${nextActiveDay ?? 'none (game ends)'}`
      );
    }

    // ── PLAY EXPLORATION SECRET (during SAIL / agent turn) ──────────────────
    case 'PLAY_SECRET': {
      const { playerId, secretId } = action;
      const player = state.players[playerId];
      if (!player) return state;
      if (state.phase !== 'ROUND') return state;
      if (!player.secretsHand.includes(secretId)) return state;

      // Remove secret from hand (burned — out of game after use)
      let p: PlayerState = { ...player, secretsHand: removeOne(player.secretsHand, secretId) };
      let next = { ...state, players: { ...state.players, [playerId]: p } };

      // Apply known effects
      switch (secretId) {
        case 'SEC-E08': // Windfall — Gain GLD×3
          next = applyEffectsToState(next, playerId, [{ type: 'RESOURCE', resource: 'GLD', amount: 3 }]);
          break;
        case 'SEC-E03': // Dispatch an Envoy — extra agent this turn
          next = applyEffectsToState(next, playerId, [{ type: 'AGT' }]);
          break;
        case 'SEC-G02': // The Sleeper Must Awaken — LGY×1 immediately
          next = applyEffectsToState(next, playerId, [{ type: 'RESOURCE', resource: 'LGY', amount: 1 }]);
          break;
        // Complex effects (SEC-E01–E07, SEC-G01, SEC-G03) require additional UI — log only for now
        default: break;
      }
      return addLog(next, playerId, 'PLAY_SECRET', secretId);
    }

    // ── PLAY AUCTION SECRET (during MARKET phase) ────────────────────────────
    case 'PLAY_AUCTION_SECRET': {
      const { playerId, secretId } = action;
      const player = state.players[playerId];
      if (!player || state.phase !== 'MARKET') return state;
      if (!player.secretsHand.includes(secretId)) return state;

      let p: PlayerState = { ...player, secretsHand: removeOne(player.secretsHand, secretId) };
      let next = { ...state, players: { ...state.players, [playerId]: p } };

      switch (secretId) {
        case 'SEC-A01': // Ambush — +LEV×2 to selling power this round (only if player has cargo)
          p = next.players[playerId];
          if (p.cargoInMarket > 0) {
            p = { ...p, sellingPower: p.sellingPower + 2 };
            next = { ...next, players: { ...next.players, [playerId]: p } };
          }
          break;
        case 'SEC-A03': // Rapid Mobilisation — 2 free cargo deployed to market
          p = next.players[playerId];
          p = { ...p, cargoInMarket: p.cargoInMarket + 2, sellingPower: p.sellingPower + 4 };
          next = { ...next, players: { ...next.players, [playerId]: p } };
          break;
        // SEC-A02 (Counterattack — negate opponent's auction secret) requires additional tracking
        default: break;
      }
      return addLog(next, playerId, 'PLAY_AUCTION_SECRET', secretId);
    }

    // ── RESOLVE CHOICE (generic CHOICE effect resolution) ──────────────────────
    case 'RESOLVE_CHOICE': {
      const { playerId, optionIndex } = action;
      const player = state.players[playerId];
      if (!player || !player.pendingChoice) return state;
      if (optionIndex < 0 || optionIndex >= player.pendingChoice.options.length) return state;

      // Get the selected option's effects
      const selectedEffects = player.pendingChoice.options[optionIndex];

      // Apply the effects
      let next = applyEffectsToState(state, playerId, selectedEffects);
      let p = next.players[playerId];

      // Clear pending choice
      p = { ...p, pendingChoice: undefined };
      next = { ...next, players: { ...next.players, [playerId]: p } };

      // Choice resolved — set turn end for confirmation
      next = { ...next, pendingTurnEnd: true };

      return addLog(next, playerId, 'CHOICE', `Resolved choice (option ${optionIndex + 1})`);
    }

    // ── RESERVE AUCTION CARD (DORIAN-H Early Promotion) ──────────────────────
    case 'RESERVE_AUCTION_CARD': {
      const { playerId, cardId } = action;
      const player = state.players[playerId];
      if (!player || player.leaderId !== 'DORIAN-H' || state.phase !== 'ROUND') return state;

      // Check card is in auction row
      if (!state.auction.cards.includes(cardId)) return state;

      // Reserve the card
      const next = {
        ...state,
        auction: {
          ...state.auction,
          reserved: { cardId, playerId },
        },
      };
      return addLog(next, playerId, 'RESERVE', `DORIAN-H Early Promotion: reserved ${CARD_BY_ID[cardId]?.name || cardId}`);
    }

    // ── RESOLVE OPPONENT CHOICE ───────────────────────────────────────────────
    case 'RESOLVE_OPPONENT_CHOICE': {
      const { playerId, optionIndex } = action;
      if (!state.pendingOpponentChoices || !state.pendingOpponentChoices[playerId]) return state;
      if (optionIndex < 0 || optionIndex >= state.pendingOpponentChoices[playerId].length) return state;

      // Get the selected option's effects
      const selectedEffects = state.pendingOpponentChoices[playerId][optionIndex];

      // Apply the effects to the opponent
      let next = applyEffectsToState(state, playerId, selectedEffects);

      // Remove this opponent from pending choices
      const remaining = { ...next.pendingOpponentChoices };
      delete remaining[playerId];

      // If opponents remain, UI will prompt the next one
      // If no opponents remain, clear pendingOpponentChoices and continue with activePlayerId
      next = { ...next, pendingOpponentChoices: Object.keys(remaining).length > 0 ? remaining : undefined };

      return addLog(next, playerId, 'OPPONENT_CHOICE', `Chose option ${optionIndex + 1}`);
    }

    // ── CONFIRM TURN END (local playtest — explicit confirmation before advancing) ─
    case 'CONFIRM_TURN_END': {
      if (!state.pendingTurnEnd || !state.activePlayerId) return state;
      const next = {
        ...state,
        activePlayerId: nextActive(state),
        pendingTurnEnd: false,
      };
      return addLog(next, state.activePlayerId ?? '', 'CONFIRM_TURN', 'Turn confirmed');
    }

    // ── SET VESTED FACTIONS (Baron HARD — secret faction choice at game start) ─
    case 'SET_VESTED_FACTIONS': {
      const { playerId, factions } = action;
      const player = state.players[playerId];
      if (!player || player.leaderId !== 'BARON-H') return state;
      if (player.vestedFactions !== null) return state; // already set
      const p = { ...player, vestedFactions: factions };
      return addLog(
        { ...state, players: { ...state.players, [playerId]: p } },
        playerId, 'VESTED', 'Baron HARD: secretly chose 2 factions for Vested Interest'
      );
    }

    default:
      return state;
  }
}
