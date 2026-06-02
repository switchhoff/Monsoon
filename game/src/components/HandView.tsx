import type { GameState } from '../types';
import { CARD_BY_ID } from '../data/cards';
import { SECRET_BY_ID } from '../data/secrets';
import { CardView } from './CardView';
import { useGameStore } from '../store/gameStore';

interface Props {
  gameState: GameState;
  selectedCardId: string | null;
  onSelectCard: (cardId: string | null) => void;
  onHarbour: () => void;
  canHarbour: boolean;
  previewInfluence: number;
  previewLeverage: number;
  onPlaySecret?: (secretId: string) => void;
}

export function HandView({
  gameState, selectedCardId, onSelectCard, onHarbour,
  canHarbour, previewLeverage, onPlaySecret,
}: Props) {
  const { localPlayerId } = useGameStore();
  const player = localPlayerId ? gameState.players[localPlayerId] : null;
  if (!player) return null;

  const isMyTurn = gameState.activePlayerId === localPlayerId;
  const inRound = gameState.phase === 'ROUND' && !player.hasHarboured;
  const canSail = inRound && isMyTurn && player.agentsRemaining > 0;
  const hasCargoToCompete = player.cargoInMarket > 0;
  const previewSP = hasCargoToCompete ? player.cargoInMarket * 2 + previewLeverage : 0;

  // Exploration secrets playable on your agent turn; Auction secrets during MARKET phase
  const canPlayExplorationSecret = inRound && isMyTurn;
  const canPlayAuctionSecret = gameState.phase === 'MARKET';

  return (
    <div className="hand-strip">
      {/* Status bar */}
      <div className="hand-strip-header">
        <span className="hand-strip-status">
          {player.hasHarboured
            ? '⚓ Done'
            : isMyTurn
              ? canSail ? '⛵ Pick card → space' : '⚓ Harbour when ready'
              : `⏳ ${gameState.players[gameState.activePlayerId ?? '']?.displayName ?? '…'}`}
        </span>
        <span className="hand-strip-meta">
          📦{player.cargoInMarket} market
          {' · '}
          {hasCargoToCompete
            ? `SP ${previewSP}`
            : <span style={{ color: '#e67e22' }}>no cargo</span>}
          {' · '}
          🃏{player.hand.length} hand · 📚{player.deck.length} deck · 📂{player.discard.length} discard
          {player.secretsHand.length > 0 && ` · 🔍${player.secretsHand.length} secrets`}
          {player.burnPile.length > 0 && ` · 🔥${player.burnPile.length} burned`}
        </span>
        {canHarbour && (
          <button className="harbour-btn" onClick={onHarbour}>
            ⚓ Harbour{hasCargoToCompete ? ` · SP ${previewSP}` : ' (no cargo)'}
          </button>
        )}
      </div>

      {/* Hand — cards available to play this turn */}
      {!player.hasHarboured && (
        <div className="hand-card-row">
          <span className="hand-row-label">Hand</span>
          <div className="hand-cards-scroll">
            {player.hand.length === 0
              ? <span className="empty-hand">Empty — harbour or draw more</span>
              : player.hand.map((cardId, idx) => {
                  const card = CARD_BY_ID[cardId];
                  if (!card) return null;
                  return (
                    <CardView
                      key={`hand-${idx}`}
                      card={card}
                      selected={selectedCardId === cardId}
                      onClick={canSail ? () => onSelectCard(selectedCardId === cardId ? null : cardId) : undefined}
                      disabled={!canSail}
                      showPhase="sail"
                    />
                  );
                })}
          </div>
        </div>
      )}

      {/* Played (Sailed) cards — face-up discard this round */}
      {player.playArea.length > 0 && (
        <div className="hand-card-row">
          <span className="hand-row-label sailed">Sailed</span>
          <div className="hand-cards-scroll">
            {player.playArea.map((cardId, idx) => {
              const card = CARD_BY_ID[cardId];
              if (!card) return null;
              return <CardView key={`play-${idx}`} card={card} compact showPhase="sail" />;
            })}
          </div>
        </div>
      )}

      {/* Revealed — hand cards flipped during Harbour */}
      {player.revealedArea.length > 0 && (
        <div className="hand-card-row">
          <span className="hand-row-label revealed">Revealed</span>
          <div className="hand-cards-scroll">
            {player.revealedArea.map((cardId, idx) => {
              const card = CARD_BY_ID[cardId];
              if (!card) return null;
              return <CardView key={`rev-${idx}`} card={card} compact showPhase="harbour" />;
            })}
          </div>
        </div>
      )}

      {/* Discard pile — visible so players see what's cycling back */}
      {player.discard.length > 0 && (
        <div className="hand-card-row">
          <span className="hand-row-label discard">Discard ({player.discard.length})</span>
          <div className="hand-cards-scroll">
            {player.discard.map((cardId, idx) => {
              const card = CARD_BY_ID[cardId];
              if (!card) return null;
              return <CardView key={`disc-${idx}`} card={card} compact showPhase="sail" />;
            })}
          </div>
        </div>
      )}

      {/* Secrets hand — separate from main deck, playable at specific times */}
      {player.secretsHand.length > 0 && (
        <div className="hand-card-row">
          <span className="hand-row-label secrets">Secrets</span>
          <div className="hand-cards-scroll">
            {player.secretsHand.map((secretId, idx) => {
              const secret = SECRET_BY_ID[secretId];
              if (!secret) return null;
              const canPlayNow =
                (secret.secretsType === 'EXPLORATION' && canPlayExplorationSecret) ||
                (secret.secretsType === 'AUCTION' && canPlayAuctionSecret);
              return (
                <div key={`secret-${idx}`} className={`secret-card ${canPlayNow ? 'playable' : ''}`}
                  onClick={canPlayNow && onPlaySecret ? () => onPlaySecret(secretId) : undefined}
                  title={secret.effect}
                >
                  <div className="secret-type">{secret.secretsType === 'EXPLORATION' ? '🔍' : secret.secretsType === 'AUCTION' ? '⚔️' : '🏆'}</div>
                  <div className="secret-name">{secretId.replace('SEC-', '')}</div>
                  <div className="secret-effect">{secret.effect}</div>
                  {canPlayNow && <div className="secret-play-hint">Click to play</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
