import type { PlayerState } from '../types';
import { LEADER_BY_ID } from '../data/leaders';


interface Props {
  player: PlayerState;
  isActive: boolean;
  isLocal: boolean;
}

interface StatRowProps {
  icon: string;
  label: string;
  value: number | string;
  color?: string;
  title?: string;
}
function Stat({ icon, label, value, color, title }: StatRowProps) {
  return (
    <div className="player-stat-row" title={title}>
      <span className="stat-icon">{icon}</span>
      <span className="stat-label">{label}</span>
      <span className="stat-value" style={color ? { color } : undefined}>{value}</span>
    </div>
  );
}

export function PlayerPanel({ player, isActive, isLocal }: Props) {
  const leader = LEADER_BY_ID[player.leaderId];

  return (
    <div className={`player-panel ${isActive ? 'active' : ''} ${isLocal ? 'local' : ''}`}>
      {/* Header */}
      <div className="player-header">
        <strong>{player.displayName}</strong>
        {isLocal && <span className="local-badge">(You)</span>}
        <span className="player-status">
          {player.hasHarboured
            ? <span style={{ color: '#27ae60' }}>⚓ Harboured</span>
            : isActive
              ? <span className="active-badge">▶ Active</span>
              : <span style={{ color: '#888' }}>⛵ Waiting</span>}
        </span>
      </div>
      {leader && (
        <div className="player-leader">
          <span className="leader-name">{leader.name}</span>
          <span className="leader-version">{leader.version}</span>
          <div className="leader-passive" title={leader.passiveDescription}>
            ✦ {leader.passiveName}
          </div>
          <div className="leader-signet" title={leader.signet.description}>
            💍 {leader.signet.name} ({leader.signet.item})
          </div>
        </div>
      )}

      {/* Resources */}
      <div className="player-section">
        <Stat icon="🐘" label="Ivory"   value={player.resources.IVR} title="Ivory — used for paid spaces and selling" />
        <Stat icon="🗺️" label="Maps"  value={player.resources.MAP} title="Maps — navigation prerequisite for some spaces" />
        <Stat icon="🪙" label="Gold"    value={player.resources.GLD} title="Gold — general currency" />
        <Stat icon="📦" label="Cargo"   value={player.resources.CGO} title="Cargo in stall — choose to sell or hold when gained" />
        <Stat icon="📜" label="Secrets" value={player.resources.SCR} title="Secret cards held" />
        <Stat icon="🧭" label="Legacy"  value={player.resources.LGY} color="#c9922a" title="Legacy Points — first to 10 wins" />
      </div>

      {/* Ship / hand stats */}
      <div className="player-section player-stats-row">
        <Stat icon="🚢" label="Ships" value={`${player.agentsRemaining} left`} title="Agents remaining this round" />
        <Stat icon="🃏" label="Hand"  value={player.hand.length} title="Cards in hand" />
        <Stat icon="📚" label="Deck"  value={player.deck.length} title="Cards in deck" />
        {player.burnPile.length > 0 && (
          <Stat icon="🔥" label="Burned" value={player.burnPile.length} title="Cards permanently removed from game" />
        )}
      </div>

      {/* Market status (after harboured) */}
      {player.hasHarboured && (
        <div className="player-section market-status">
          <Stat icon="📦" label="In market" value={`${player.cargoInMarket} cargo`} title="Cargo committed to market" />
          <Stat icon="⚔️" label="Sell. Power" value={player.sellingPower}
            color={player.cargoInMarket === 0 ? '#e67e22' : undefined}
            title={player.cargoInMarket === 0 ? 'No cargo — cannot compete' : 'Selling Power'} />
          <Stat icon="✦"  label="Buy. Power"  value={player.buyingPower} title="Buying Power (from revealed cards)" />
        </div>
      )}
    </div>
  );
}
