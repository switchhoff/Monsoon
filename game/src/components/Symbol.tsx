import type { EffectSymbol } from '../types';

// Maps symbol types to emoji/text shorthand for MVP
// Will be replaced with SVG icons later

const FACTION_COLOUR: Record<string, string> = {
  CR: '#c0392b',
  EI: '#27ae60',
  SW: '#2980b9',
  OM: '#f39c12',
};

export function SymbolTag({ eff }: { eff: EffectSymbol }) {
  switch (eff.type) {
    case 'RESOURCE': {
      const icons: Record<string, string> = {
        IVR: '🐘', MAP: '🗺️', GLD: '🪙', CGO: '📦', SCR: '📜', LGY: '🧭',
      };
      return (
        <span className="symbol resource" title={eff.resource}>
          {icons[eff.resource] ?? eff.resource}
          {eff.amount > 1 && <sup>×{eff.amount}</sup>}
        </span>
      );
    }
    case 'TRUST':
      return (
        <span
          className="symbol trust"
          title={`Trust: ${eff.faction}`}
          style={{ color: eff.faction === 'ANY' ? '#888' : FACTION_COLOUR[eff.faction] }}
        >
          ⬆{eff.faction === 'ANY' ? '?' : eff.faction}
          {eff.amount > 1 && <sup>×{eff.amount}</sup>}
        </span>
      );
    case 'DRAW':
      return <span className="symbol draw" title="Draw card">🃏×{eff.amount}</span>;
    case 'LEV':
      return <span className="symbol lev" title="Leverage (1 Selling Power in Market)">⚔️×{eff.amount}</span>;
    case 'BURN':
      return <span className="symbol burn" title="Burn a card">🔥</span>;
    case 'AGT':
      return <span className="symbol agt" title="Place agent">⚓</span>;
    case 'ALLY':
      return (
        <span className="symbol ally" style={{ color: FACTION_COLOUR[eff.faction] }} title={`Ally: ${eff.faction}`}>
          🤝{eff.faction}
        </span>
      );
    case 'SGN':
      return <span className="symbol sgn" title="Signet action">✍️</span>;
    case 'FLAG':
      return <span className="symbol flag" title={`Flag: ${eff.space}`}>🏴{eff.space}</span>;
    default:
      return null;
  }
}

export function EffectList({ effects }: { effects: EffectSymbol[] }) {
  return (
    <span className="effect-list">
      {effects.map((e, i) => <SymbolTag key={i} eff={e} />)}
    </span>
  );
}
