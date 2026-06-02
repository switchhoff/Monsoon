import type { GameState } from '../types';
import { MARKET_DAY_BY_ID } from '../data/marketDays';
import { EffectList } from './Symbol';
import { useGameStore } from '../store/gameStore';

interface Props {
  gameState: GameState;
}

export function MarketView({ gameState }: Props) {
  const { localPlayerId } = useGameStore();
  const day = gameState.market.activeDay ? MARKET_DAY_BY_ID[gameState.market.activeDay] : null;

  if (!day) {
    return (
      <div className="market-view">
        <h3>Market — No active Market Day</h3>
        <p>Market Days remaining: {gameState.market.deck.length}</p>
      </div>
    );
  }

  const isMarketPhase = gameState.phase === 'MARKET';

  return (
    <div className="market-view">
      <h3>Market Day: {day.id} (Tier {day.tier})</h3>
      {day.notes && <p className="market-notes">{day.notes}</p>}

      <div className="market-rewards">
        <div className="place first">
          <strong>🥇 1st</strong>
          <EffectList effects={day.first} />
        </div>
        <div className="place second">
          <strong>🥈 2nd</strong>
          <EffectList effects={day.second} />
        </div>
        <div className="place third">
          <strong>🥉 3rd</strong>
          <EffectList effects={day.third} />
        </div>
      </div>

      <div className="might-table">
        <h4>Selling Power</h4>
        {gameState.playerOrder.map(pid => {
          const p = gameState.players[pid];
          const sp = p.hasHarboured ? p.sellingPower : '?';
          const boxes = p.hasHarboured ? p.cargoInMarket : '?';
          return (
            <div key={pid} className={`might-row ${pid === localPlayerId ? 'local' : ''}`}>
              <span>{p.displayName}</span>
              <span>{p.hasHarboured ? `⚓ Harboured` : '⛵ Sailing…'}</span>
              <span>📦×{boxes} boxes → {sp} Selling Power</span>
            </div>
          );
        })}
      </div>

      {isMarketPhase && (
        <div className="market-resolve">
          <p style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
            ↑ Click "Resolve Market" in the banner above to proceed.
          </p>
        </div>
      )}
    </div>
  );
}
