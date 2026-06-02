import { useState } from 'react';
import type { GameState, SpaceId, Card, FactionId } from '../types';
import { SPACES, SPACE_BY_ID, IVORY_SELL_TIERS } from '../data/spaces';
import { useGameStore } from '../store/gameStore';
import { EffectList } from './Symbol';
import { FactionTrustTrack } from './FactionTrustTrack';

// Faction palette — light bg for tinting, dark text for readability
const FACTION_BG: Record<string, string> = {
  CR: '#fce8e8', // Crown — rose tint
  EI: '#e6f4ea', // East India — sage tint
  SW: '#e8eef9', // Swallow — slate tint
  OM: '#fff5e0', // Omani — amber tint
};
const FACTION_BORDER: Record<string, string> = {
  CR: '#c0392b', EI: '#27ae60', SW: '#2980b9', OM: '#d4850a',
};
const FACTION_TEXT: Record<string, string> = {
  CR: '#6b1212', EI: '#145a2e', SW: '#0e3460', OM: '#6d3e00',
};

const COLOUR_STYLE: Record<string, { bg: string; border: string; text: string }> = {
  BLUE:    { bg: '#dbeeff', border: '#1a6fa8', text: '#0a2d47' },
  PURPLE:  { bg: '#ede0f7', border: '#7b3fa8', text: '#3b1260' },
  ORANGE:  { bg: '#fff0d8', border: '#c06010', text: '#5c2800' },
  FACTION: { bg: '#f0f0f0', border: '#555',    text: '#222'    },
};

interface Props {
  gameState: GameState;
  selectedCard: Card | null;
  validSpaceIds: Set<SpaceId>;
  onSpaceClick: (spaceId: SpaceId, cargoToCommit: number, ivoryToSell?: 2 | 3 | 4 | 5, trashCardId?: string) => void;
}

export function Board({ gameState, selectedCard, validSpaceIds, onSpaceClick }: Props) {
  const { localPlayerId } = useGameStore();
  // Cargo gained — choose how many to put up for sale vs keep in stall
  const [pendingCargoSpace, setPendingCargoSpace] = useState<SpaceId | null>(null);
  const [cargoGainedPreview, setCargoGainedPreview] = useState(0);
  const [cargoToSell, setCargoToSell] = useState(0);
  // Sell Ivory modal
  const [pendingIvory, setPendingIvory] = useState(false);
  const [ivoryToSell, setIvoryToSell] = useState<2 | 3 | 4 | 5>(2);
  // Political Purge trash modal
  const [pendingTrash, setPendingTrash] = useState(false);
  const [trashCardId, setTrashCardId] = useState<string | null>(null);

  const player = localPlayerId ? gameState.players[localPlayerId] : null;

  const colourGroups = {
    FACTION: SPACES.filter(s => s.colour === 'FACTION'),
    DARK_BLUE: SPACES.filter(s => s.colour === 'DARK_BLUE'),
    LIGHT_BLUE: SPACES.filter(s => s.colour === 'LIGHT_BLUE'),
    PURPLE: SPACES.filter(s => s.colour === 'PURPLE'),
    ORANGE: SPACES.filter(s => s.colour === 'ORANGE'),
    GREEN: SPACES.filter(s => s.colour === 'GREEN'),
    RED: SPACES.filter(s => s.colour === 'RED'),
    GOLD: SPACES.filter(s => s.colour === 'GOLD'),
  };

  /** Total cargo gained from visiting a space with the selected card (effects only, not stall). */
  function getCargoGain(spaceId: SpaceId): number {
    if (!selectedCard) return 0;
    const space = SPACE_BY_ID[spaceId];
    const cgoFromSpace = (space.onAgentPlace ?? [])
      .filter(e => e.type === 'RESOURCE' && (e as { type: 'RESOURCE'; resource: string; amount: number }).resource === 'CGO')
      .reduce((sum, e) => sum + (e as { type: 'RESOURCE'; resource: string; amount: number }).amount, 0);
    const cgoFromCard = (selectedCard.sail ?? [])
      .filter(e => e.type === 'RESOURCE' && (e as { type: 'RESOURCE'; resource: string; amount: number }).resource === 'CGO')
      .reduce((sum, e) => sum + (e as { type: 'RESOURCE'; resource: string; amount: number }).amount, 0);
    return cgoFromSpace + cgoFromCard;
  }

  function handleSpaceClick(spaceId: SpaceId) {
    if (!validSpaceIds.has(spaceId)) return;

    if (spaceId === 'SELL-IVORY') {
      setPendingIvory(true);
      setIvoryToSell(2);
      return;
    }

    if (spaceId === 'POLITICAL-PURGE') {
      setPendingTrash(true);
      setTrashCardId(null);
      return;
    }

    // Any space that gives cargo → ask player how much to sell vs stall
    const gain = getCargoGain(spaceId);
    if (gain > 0) {
      setPendingCargoSpace(spaceId);
      setCargoGainedPreview(gain);
      setCargoToSell(0);
      return;
    }

    onSpaceClick(spaceId, 0);
  }

  function confirmCargoChoice() {
    if (!pendingCargoSpace) return;
    onSpaceClick(pendingCargoSpace, cargoToSell);
    setPendingCargoSpace(null);
    setCargoToSell(0);
  }

  function confirmIvorySell() {
    onSpaceClick('SELL-IVORY', 0, ivoryToSell);
    setPendingIvory(false);
  }

  function confirmTrash() {
    if (!trashCardId) return;
    onSpaceClick('POLITICAL-PURGE', 0, undefined, trashCardId);
    setPendingTrash(false);
    setTrashCardId(null);
  }

  function getSpaceStyle(space: typeof SPACES[0], isValid: boolean) {
    let bg: string, border: string, text: string;
    if (space.colour === 'FACTION' && space.faction) {
      bg     = FACTION_BG[space.faction]     ?? COLOUR_STYLE.FACTION.bg;
      border = FACTION_BORDER[space.faction] ?? COLOUR_STYLE.FACTION.border;
      text   = FACTION_TEXT[space.faction]   ?? COLOUR_STYLE.FACTION.text;
    } else {
      const cs = COLOUR_STYLE[space.colour] ?? COLOUR_STYLE.FACTION;
      bg = cs.bg; border = cs.border; text = cs.text;
    }
    return {
      background: bg,
      borderColor: isValid ? '#d4a017' : border,
      boxShadow: isValid ? '0 0 0 2px #f1c40f, 0 0 12px #f1c40f88' : undefined,
      color: text,
      opacity: selectedCard && !isValid ? 0.55 : 1,
      cursor: isValid ? 'pointer' : 'default',
    };
  }

  function renderSpace(spaceId: SpaceId) {
    const space = SPACES.find(s => s.id === spaceId)!;
    const agents = gameState.board.agents[spaceId] ?? [];
    const isValid = validSpaceIds.has(spaceId);
    const isOccupied = agents.length >= space.agentLimit;
    const isPending = pendingCargoSpace === spaceId || (spaceId === 'SELL-IVORY' && pendingIvory) || (spaceId === 'POLITICAL-PURGE' && pendingTrash);

    return (
      <div
        key={spaceId}
        className={[
          'board-space',
          space.isFlag ? 'flag' : '',
          space.isPort ? 'port' : '',
          isValid ? 'valid-target' : '',
          isOccupied && !isValid ? 'occupied' : '',
          isPending ? 'pending-commit' : '',
        ].filter(Boolean).join(' ')}
        style={getSpaceStyle(space, isValid)}
        onClick={() => handleSpaceClick(spaceId)}
        title={space.name}
      >
        {/* Space name row */}
        <div className="space-name">
          <span>{space.name}</span>
          <span className="space-badges">
            {space.isFlag && <span className="flag-badge" title="Flag space — owner gains bonus when any ship docks">🏴</span>}
            {space.isPort && <span className="port-badge" title="Port — can commit cargo to market here">⚓</span>}
          </span>
        </div>

        {/* Space cost */}
        {space.cost && (
          <div className="space-cost-row">
            <span className="space-cost-label">
              Cost: {space.cost.resource}×{space.cost.amount}
            </span>
          </div>
        )}

        {/* Space effects */}
        {space.onAgentPlace && space.onAgentPlace.length > 0 && (
          <div className="space-effects">
            <EffectList effects={space.onAgentPlace} />
          </div>
        )}

        {/* Sell Ivory special display */}
        {spaceId === 'SELL-IVORY' && (
          <div className="sell-ivory-tiers">
            <span>2🐘→6💰</span>
            <span>3🐘→8💰</span>
            <span>4🐘→10💰</span>
            <span>5🐘→12💰</span>
          </div>
        )}

        {/* Agents */}
        <div className="space-agents">
          {agents.map(pid => {
            const p = gameState.players[pid];
            return (
              <div
                key={pid}
                className={`agent-token ${pid === localPlayerId ? 'local' : ''}`}
                title={p?.displayName ?? pid}
              >
                🚢
              </div>
            );
          })}
          {agents.length === 0 && <span className="empty-slot">—</span>}
        </div>

        {/* Flag controller */}
        {space.isFlag && (
          <div className="flag-marker">
            {gameState.board.flagControl[spaceId]
              ? `⚑ ${gameState.players[gameState.board.flagControl[spaceId]!]?.displayName ?? '?'}`
              : '⚑ Uncontrolled'}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="board">

      {/* ── Cargo gained — sell vs stall choice ── */}
      {pendingCargoSpace && player && (
        <div className="port-commit-modal">
          <div className="port-commit-inner">
            <h4>📦 Cargo Gained at {SPACE_BY_ID[pendingCargoSpace].name}</h4>
            <p>
              You will gain <strong>{cargoGainedPreview}</strong> cargo.
              How much to put up for sale this market day?
            </p>
            <p style={{ fontSize: '0.8rem', color: '#9e8472' }}>
              Cargo sold counts toward Selling Power but is consumed after the market.<br />
              Cargo kept goes to your stall and persists into future rounds.
            </p>
            <div className="cargo-sell-row">
              <div className="cargo-split-preview">
                <span>🏪 Stall: <strong>{cargoGainedPreview - cargoToSell}</strong></span>
                <span>📢 For sale: <strong>{cargoToSell}</strong></span>
              </div>
              <div className="cargo-buttons">
                {Array.from({ length: cargoGainedPreview + 1 }, (_, n) => (
                  <button
                    key={n}
                    className={cargoToSell === n ? 'active' : ''}
                    onClick={() => setCargoToSell(n)}
                  >
                    {n === 0 ? 'None' : `${n} for sale`}
                  </button>
                ))}
              </div>
            </div>
            {cargoToSell > 0 && (
              <p className="sp-preview">
                → {cargoToSell} cargo for sale = +{cargoToSell * 2} Selling Power this market day
              </p>
            )}
            <div className="modal-buttons">
              <button onClick={() => setPendingCargoSpace(null)}>Cancel</button>
              <button onClick={confirmCargoChoice}>
                ✓ {cargoToSell > 0
                  ? `Sell ${cargoToSell}, stall ${cargoGainedPreview - cargoToSell}`
                  : `Stall all ${cargoGainedPreview}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Sell Ivory modal ── */}
      {pendingIvory && player && (
        <div className="port-commit-modal">
          <div className="port-commit-inner">
            <h4>🐘 Sell Ivory</h4>
            <p>You hold <strong>{player.resources.IVR}</strong> ivory. Choose how much to sell:</p>
            <div className="cargo-buttons">
              {IVORY_SELL_TIERS
                .filter(([ivr]) => player.resources.IVR >= ivr)
                .map(([ivr, gld]) => (
                  <button
                    key={ivr}
                    className={ivoryToSell === ivr ? 'active' : ''}
                    onClick={() => setIvoryToSell(ivr as 2 | 3 | 4 | 5)}
                  >
                    {ivr}🐘 → {gld}💰
                  </button>
                ))}
            </div>
            <p className="sp-preview">
              → Sell <strong>{ivoryToSell}</strong> ivory for <strong>
                {IVORY_SELL_TIERS.find(([ivr]) => ivr === ivoryToSell)?.[1] ?? 0}
              </strong> gold
            </p>
            <div className="modal-buttons">
              <button onClick={() => setPendingIvory(false)}>Cancel</button>
              <button onClick={confirmIvorySell}>✓ Sell &amp; Place Ship</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Political Purge trash modal ── */}
      {pendingTrash && player && (
        <div className="port-commit-modal">
          <div className="port-commit-inner">
            <h4>🔥 Political Purge — Trash a Card</h4>
            <p>
              Select a card from your hand or played area to trash permanently.<br />
              <em>Then draw 2 cards from your deck.</em>
            </p>
            <div className="trash-card-list">
              {[...player.hand, ...player.playArea, ...player.revealedArea].map(cid => (
                <button
                  key={cid}
                  className={`trash-card-btn ${trashCardId === cid ? 'active' : ''}`}
                  onClick={() => setTrashCardId(cid)}
                >
                  🃏 {cid}
                  {player.hand.includes(cid) ? ' (hand)' : player.playArea.includes(cid) ? ' (played)' : ' (revealed)'}
                </button>
              ))}
              {player.hand.length + player.playArea.length + player.revealedArea.length === 0 && (
                <p><em>No cards available to trash.</em></p>
              )}
            </div>
            <div className="modal-buttons">
              <button onClick={() => { setPendingTrash(false); setTrashCardId(null); }}>Cancel</button>
              <button
                disabled={!trashCardId}
                onClick={confirmTrash}
              >
                ✓ Trash &amp; Draw 2
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCard && (
        <div className="board-hint">
          <strong>{selectedCard.name}</strong> — highlighted spaces are valid destinations.
          {selectedCard.locationColours.length > 0 && (
            <span> Access: {selectedCard.locationColours.join(', ')}</span>
          )}
          {selectedCard.locations.length > 0 && (
            <span> Named: {selectedCard.locations.join(', ')}</span>
          )}
        </div>
      )}

      {/* Faction areas — each with its two spaces + trust track */}
      {(['EI', 'OM', 'CR', 'SW'] as FactionId[]).map(faction => {
        const factionSpaces = colourGroups.FACTION.filter(s => s.faction === faction);
        return (
          <div key={faction} className="board-section faction-section">
            <div className="faction-area">
              <div className="faction-spaces">
                {factionSpaces.map(s => renderSpace(s.id))}
              </div>
              <FactionTrustTrack
                faction={faction}
                gameState={gameState}
                localPlayerId={localPlayerId}
              />
            </div>
          </div>
        );
      })}
      <div className="board-section blue-section">
        <h3>🌊 Indian Ocean <span className="section-note">(all require 💰 Gold to operate)</span></h3>
        <div className="space-grid">
          {colourGroups.DARK_BLUE.map(s => renderSpace(s.id))}
        </div>
      </div>
      <div className="board-section purple-section">
        <h3>🏙️ Port Cities</h3>
        <div className="space-grid">
          {colourGroups.PURPLE.map(s => renderSpace(s.id))}
        </div>
      </div>
      <div className="board-section orange-section">
        <h3>🐘 Ivory &amp; Trade</h3>
        <div className="space-grid">
          {colourGroups.ORANGE.map(s => renderSpace(s.id))}
        </div>
      </div>
    </div>
  );
}
