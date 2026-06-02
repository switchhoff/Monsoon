import type { GameState } from '../types';

const PLAYER_COLOURS = ['#c9922a', '#2980b9', '#27ae60', '#c0392b'];

interface Props {
  gameState: GameState;
  localPlayerId: string | null;
}

export function LegacyTrack({ gameState, localPlayerId }: Props) {
  const goal = gameState.settings.legacyGoal;
  const ticks = Array.from({ length: goal + 1 }, (_, i) => goal - i); // top = goal, bottom = 0

  // Build player colour map by playerOrder index
  const playerColour: Record<string, string> = {};
  gameState.playerOrder.forEach((pid, i) => {
    playerColour[pid] = PLAYER_COLOURS[i % PLAYER_COLOURS.length];
  });

  return (
    <div className="legacy-track">
      <div className="legacy-track-label">🧭 Legacy</div>
      <div className="legacy-track-bar">
        {ticks.map(n => {
          const playersHere = gameState.playerOrder.filter(
            pid => gameState.players[pid].resources.LGY === n
          );
          return (
            <div
              key={n}
              className={`legacy-tick ${n === goal ? 'goal-tick' : ''} ${n === 0 ? 'zero-tick' : ''}`}
            >
              <span className="legacy-tick-num">{n}</span>
              <div className="legacy-tick-tokens">
                {playersHere.map(pid => (
                  <div
                    key={pid}
                    className={`legacy-token ${pid === localPlayerId ? 'local' : ''}`}
                    style={{ background: playerColour[pid] }}
                    title={gameState.players[pid].displayName}
                  >
                    {gameState.players[pid].displayName[0].toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {/* Alliance indicators at bottom */}
      <div className="legacy-alliances">
        {(['CR', 'EI', 'SW', 'OM'] as const).map(f => {
          const holder = gameState.board.alliances[f];
          return (
            <div key={f} className="alliance-indicator" title={`${f} Alliance`}>
              <span className="alliance-faction">{f}</span>
              <span className="alliance-holder" style={{ color: holder ? playerColour[holder] : '#555' }}>
                {holder ? gameState.players[holder]?.displayName[0] ?? '?' : '—'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
