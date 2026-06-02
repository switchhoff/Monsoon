import { useState } from 'react';
import type { SpaceId, Card } from '../types';
import { SPACES } from '../data/spaces';
import { CARD_BY_ID } from '../data/cards';
import { SECRET_BY_ID } from '../data/secrets';
import { useGameStore } from '../store/gameStore';
import { Board } from './Board';
import { HandView } from './HandView';
import { MarketView } from './MarketView';
import { PlayerPanel } from './PlayerPanel';
import { AuctionRowView } from './AuctionRowView';
import { LegacyTrack } from './LegacyTrack';

const PHASE_LABEL: Record<string, string> = {
  ROUND:   '⛵ / ⚓ — Sail or Harbour',
  MARKET:  '🏴 Market — Resolving',
  CLEANUP: '🌅 Cleanup',
  LOBBY:   '⏳ Lobby',
};

function getValidSpaceIds(card: Card, gameState: ReturnType<typeof useGameStore.getState>['gameState'], playerId: string): Set<SpaceId> {
  if (!gameState) return new Set();
  const player = gameState.players[playerId];
  if (!player) return new Set();
  const valid = new Set<SpaceId>();
  for (const space of SPACES) {
    if ((gameState.board.agents[space.id]?.length ?? 0) >= space.agentLimit) continue;
    const canAccess =
      card.locations.includes(space.id) ||
      card.locationColours.includes(space.colour) ||
      (space.colour === 'FACTION' && card.locationColours.includes('FACTION'));
    if (!canAccess) continue;
    if (space.cost && player.resources[space.cost.resource] < space.cost.amount) continue;
    if (space.oncePerGame && player.visitedOnceSpaces.includes(space.id)) continue;
    if (space.trustGate && player.trust[space.trustGate.faction] < space.trustGate.minLevel) continue;
    if (space.id === 'SELL-IVORY' && player.resources.IVR < 2) continue;
    valid.add(space.id);
  }
  return valid;
}

export function GameTable() {
  const { gameState, localPlayerId, isLocalOnly, setLocalPlayer, dispatch } = useGameStore();
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [buyCardId, setBuyCardId] = useState<string | null>(null);
  const [sidebarTab, setSidebarTab] = useState<'players' | 'market' | 'log'>('players');

  if (!gameState) return <div>Loading game…</div>;

  const player = localPlayerId ? gameState.players[localPlayerId] : null;
  const isMyTurn = gameState.activePlayerId === localPlayerId;
  const canSail = !!(isMyTurn && gameState.phase === 'ROUND' && player && !player.hasHarboured && player.agentsRemaining > 0);
  const canHarbour = !!(isMyTurn && gameState.phase === 'ROUND' && player && !player.hasHarboured);
  // Buy phase: player has harboured but hasn't confirmed buy yet (still active player)
  const inBuyPhase = !!(player?.hasHarboured && gameState.activePlayerId === localPlayerId && gameState.phase === 'ROUND');
  const canBuyFromAuction = inBuyPhase;

  const selectedCard = selectedCardId ? CARD_BY_ID[selectedCardId] ?? null : null;
  const validSpaceIds: Set<SpaceId> = (canSail && selectedCard && localPlayerId)
    ? getValidSpaceIds(selectedCard, gameState, localPlayerId)
    : new Set();

  const previewInfluence = player?.hand.reduce((sum, id) => sum + (CARD_BY_ID[id]?.influence ?? 0), 0) ?? 0;
  const previewLeverage  = player?.hand.reduce((sum, id) => sum + (CARD_BY_ID[id]?.leverage  ?? 0), 0) ?? 0;

  async function handleSpaceClick(spaceId: SpaceId, cargoToCommit: number, ivoryToSell?: 2 | 3 | 4 | 5, trashCardId?: string) {
    if (!selectedCardId || !localPlayerId || !canSail) return;
    if (!validSpaceIds.has(spaceId)) return;
    await dispatch({ type: 'PLACE_AGENT', playerId: localPlayerId, cardId: selectedCardId, spaceId, cargoToCommit, ivoryToSell, trashCardId });
    setSelectedCardId(null);
  }

  async function handlePlaySecret(secretId: string) {
    if (!localPlayerId) return;
    const secret = SECRET_BY_ID[secretId];
    if (!secret) return;
    const isAuction = secret.secretsType === 'AUCTION';
    if (isAuction) {
      await dispatch({ type: 'PLAY_AUCTION_SECRET', playerId: localPlayerId, secretId });
    } else {
      await dispatch({ type: 'PLAY_SECRET', playerId: localPlayerId, secretId });
    }
  }

  async function handleHarbour() {
    if (!localPlayerId || !isMyTurn || !player || player.hasHarboured) return;
    await dispatch({ type: 'HARBOUR', playerId: localPlayerId });
    setSelectedCardId(null);
  }

  async function handleConfirmBuy() {
    if (!localPlayerId || !inBuyPhase) return;
    await dispatch({ type: 'CONFIRM_BUY', playerId: localPlayerId, buyCardId: buyCardId ?? undefined });
    setBuyCardId(null);
  }

  return (
    <div className="game-table">
      {/* ── Phase banner ── */}
      <div className={`phase-banner phase-${gameState.phase.toLowerCase()}`}>
        {PHASE_LABEL[gameState.phase] ?? gameState.phase}
        {' '}— Round {gameState.round}
        {isMyTurn && gameState.phase === 'ROUND' && !player?.hasHarboured && (
          <span className="your-turn"> — YOUR TURN</span>
        )}
        {gameState.phase === 'CLEANUP' && (
          <button
            className="phase-action-btn"
            onClick={() => dispatch({ type: 'END_CLEANUP' })}
          >
            Begin Round {gameState.round + 1}
          </button>
        )}
        {gameState.phase === 'MARKET' && (
          <button
            className="phase-action-btn"
            onClick={() => dispatch({ type: 'RESOLVE_MARKET' })}
          >
            Resolve Market
          </button>
        )}
      </div>

      {gameState.winnerIds && (
        <div className="win-banner">
          🧭 Game Over! Winner: {gameState.winnerIds.map(id => gameState.players[id]?.displayName).join(', ')}
        </div>
      )}

      {/* ── Main 3-column layout ── */}
      <div className="table-layout">

        {/* ── Left sidebar: players / market / log ── */}
        <aside className="players-sidebar">
          {/* Sidebar tab strip */}
          <div className="sidebar-tabs">
            {(['players', 'market', 'log'] as const).map(t => (
              <button
                key={t}
                className={`sidebar-tab ${sidebarTab === t ? 'active' : ''}`}
                onClick={() => setSidebarTab(t)}
              >
                {t === 'players' ? '👥' : t === 'market' ? '🏴' : '📋'}
                <span>{t === 'players' ? 'Players' : t === 'market' ? 'Market' : 'Log'}</span>
              </button>
            ))}
          </div>

          <div className="sidebar-content">
            {sidebarTab === 'players' && (
              <>
                {gameState.playerOrder.map(pid => (
                  <PlayerPanel
                    key={pid}
                    player={gameState.players[pid]}
                    isActive={gameState.activePlayerId === pid}
                    isLocal={pid === localPlayerId}
                  />
                ))}
                {isLocalOnly && (
                  <div className="local-switcher">
                    <div className="local-switcher-label">Control (local test):</div>
                    {gameState.playerOrder.map(pid => (
                      <button
                        key={pid}
                        className={`local-switch-btn ${pid === localPlayerId ? 'active' : ''}`}
                        onClick={() => { setLocalPlayer(pid); setSelectedCardId(null); setBuyCardId(null); }}
                      >
                        {gameState.players[pid].displayName}
                        {pid === gameState.activePlayerId ? ' ▶' : ''}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {sidebarTab === 'market' && (
              <MarketView gameState={gameState} />
            )}

            {sidebarTab === 'log' && (
              <div className="game-log">
                {[...gameState.log].reverse().map((entry, i) => (
                  <div key={i} className="log-entry">
                    <span className="log-player">
                      {gameState.players[entry.playerId]?.displayName ?? (entry.playerId || 'Game')}
                    </span>
                    {' '}{entry.action}
                    {entry.detail && <span className="log-detail"> — {entry.detail}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* ── Centre: auction strip → board → hand ── */}
        <div className="table-centre-col">

          {/* Auction row — shown with buy controls only during buy phase (post-Harbour) */}
          <AuctionRowView
            gameState={gameState}
            buyingPower={canBuyFromAuction ? (player?.buyingPower ?? 0) : 0}
            buyCardId={buyCardId}
            onSelectBuy={canBuyFromAuction ? setBuyCardId : undefined}
            canBuy={canBuyFromAuction}
          />
          {inBuyPhase && (
            <div className="buy-phase-bar">
              <span className="buy-phase-label">
                🏛️ Auction — {player?.buyingPower ?? 0}✦ buying power
                {buyCardId && CARD_BY_ID[buyCardId] ? ` · Selected: ${CARD_BY_ID[buyCardId]!.name}` : ' · No card selected'}
              </span>
              <button className="harbour-btn" onClick={handleConfirmBuy}>
                {buyCardId ? `Buy ${CARD_BY_ID[buyCardId]?.name ?? ''}` : 'Pass (no buy)'}
              </button>
            </div>
          )}

          {gameState.pendingTurnEnd && isMyTurn && !inBuyPhase && (
            <div className="turn-end-bar">
              <span className="turn-end-label">
                ✓ Ready to end turn
              </span>
              <button className="end-turn-btn" onClick={() => dispatch({ type: 'CONFIRM_TURN_END' })}>
                End Turn
              </button>
            </div>
          )}

          {/* Board — fills remaining space, scrolls internally */}
          <div className="board-scroll">
            <Board
              gameState={gameState}
              selectedCard={selectedCard}
              validSpaceIds={validSpaceIds}
              onSpaceClick={handleSpaceClick}
            />
          </div>

          {/* Hand — single-row strip at bottom */}
          <div className="hand-area">
            <HandView
              gameState={gameState}
              selectedCardId={selectedCardId}
              onSelectCard={setSelectedCardId}
              onHarbour={handleHarbour}
              canHarbour={canHarbour}
              previewInfluence={previewInfluence}
              previewLeverage={previewLeverage}
              onPlaySecret={handlePlaySecret}
            />
          </div>
        </div>

        {/* ── Legacy track — right column ── */}
        <aside className="legacy-sidebar">
          <LegacyTrack gameState={gameState} localPlayerId={localPlayerId} />
        </aside>
      </div>
    </div>
  );
}
