import type { Card, SpaceColour } from '../types';
import { EffectList } from './Symbol';

const FACTION_COLOUR: Record<string, string> = {
  CR: '#c0392b', EI: '#27ae60', SW: '#2980b9', OM: '#f39c12',
};
const FACTION_LABEL: Record<string, string> = {
  CR: 'Crown', EI: 'East India', SW: 'Swallow', OM: 'Omani',
};

// Colour icons shown on card to indicate where the agent can be sent
const COLOUR_ICON: Record<SpaceColour, string> = {
  DARK_BLUE: '🌊',
  LIGHT_BLUE: '🏴‍☠️',
  PURPLE: '⚓',
  ORANGE: '🐘',
  GREEN: '🌿',
  RED: '🔴',
  GOLD: '💰',
  FACTION: '🤝',
};
const COLOUR_LABEL: Record<SpaceColour, string> = {
  DARK_BLUE: 'Indian Ocean',
  LIGHT_BLUE: 'Swallow',
  PURPLE: 'Merchant Cities',
  ORANGE: 'Hunting Grounds & Trade',
  GREEN: 'East India',
  RED: 'Red Spaces',
  GOLD: 'Gold Spaces',
  FACTION: 'Faction spaces',
};

interface Props {
  card: Card;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  compact?: boolean;
  showPhase?: 'sail' | 'harbour' | 'both';
}

export function CardView({ card, onClick, selected, disabled, compact = false, showPhase = 'both' }: Props) {
  const borderColor = card.factions.length > 0 ? FACTION_COLOUR[card.factions[0]] : '#888';
  const isRevealOnly = card.locations.length === 0 && card.locationColours.length === 0;

  return (
    <div
      className={`card-view ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''} ${compact ? 'compact' : ''}`}
      style={{ borderColor, cursor: onClick && !disabled ? 'pointer' : 'default' }}
      onClick={!disabled ? onClick : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      onKeyDown={e => { if (onClick && !disabled && e.key === 'Enter') onClick(); }}
    >
      {/* ── Header ── */}
      <div className="card-header">
        <span className="card-name">{card.name}</span>
        {card.factions.length > 0 && (
          <span className="card-faction" style={{ color: borderColor }}>
            {card.factions.map(f => FACTION_LABEL[f]).join(' / ')}
          </span>
        )}
        {card.cost > 0 && <span className="card-cost">✦{card.cost}</span>}
      </div>

      {/* ── Location access icons (where this card can send an agent) ── */}
      {!compact && (
        <div className="card-locations">
          {isRevealOnly ? (
            <span className="location-tag reveal-only" title="No agent icon — Harbour (reveal) only">
              📖 Reveal only
            </span>
          ) : (
            <>
              {card.locationColours.map(c => (
                <span key={c} className={`location-tag colour-${c.toLowerCase()}`} title={COLOUR_LABEL[c]}>
                  {COLOUR_ICON[c]} {compact ? '' : COLOUR_LABEL[c]}
                </span>
              ))}
              {card.locations.map(loc => (
                <span key={loc} className="location-tag named" title={`Named space: ${loc}`}>
                  📍 {loc}
                </span>
              ))}
            </>
          )}
        </div>
      )}

      {/* ── Card body: effects ── */}
      {!compact && (
        <div className="card-body">
          {(showPhase === 'sail' || showPhase === 'both') && card.sail && card.sail.length > 0 && (
            <div className="card-row">
              <span className="phase-label sail" title="Agent turn (Sail) effect">SAIL</span>
              <EffectList effects={card.sail} />
            </div>
          )}
          {(showPhase === 'harbour' || showPhase === 'both') && card.harbour && card.harbour.length > 0 && (
            <div className="card-row">
              <span className="phase-label harbour" title="Reveal turn (Harbour) effect">HARBOUR</span>
              <EffectList effects={card.harbour} />
            </div>
          )}
          {card.burn && card.burn.length > 0 && (
            <div className="card-row">
              <span className="phase-label burn" title="Burn (trash) bonus">BURN</span>
              <EffectList effects={card.burn} />
            </div>
          )}
          {card.notes && (
            <div className="card-notes">{card.notes}</div>
          )}
        </div>
      )}

      {/* ── Footer: influence + leverage (Reveal-side values) ── */}
      <div className="card-footer">
        {card.influence > 0 && (
          <span className="stat influence" title="Influence ✦ — Buying Power when revealed">
            ✦{card.influence}
          </span>
        )}
        {card.leverage > 0 && (
          <span className="stat leverage" title="Leverage ⚔️ — Selling Power when revealed">
            ⚔️{card.leverage}
          </span>
        )}
        {compact && card.factions.length > 0 && (
          <span className="stat faction" style={{ color: borderColor }}>{card.factions.join(' / ')}</span>
        )}
      </div>
    </div>
  );
}
