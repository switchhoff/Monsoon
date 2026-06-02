import type { GameState, FactionId } from '../types';

const FACTION_COLOUR: Record<FactionId, string> = {
  CR: '#c0392b', EI: '#27ae60', SW: '#2980b9', OM: '#d4850a',
};
const FACTION_NAME: Record<FactionId, string> = {
  CR: 'Crown', EI: 'East India Co.', SW: 'The Swallow', OM: 'Omani Empire',
};
const FACTION_T4_BONUS: Record<FactionId, string> = {
  CR: '+3 Gold',
  EI: '+2 Cargo (to hold)',
  SW: '+1 Maps',
  OM: '+1 Secrets',
};

/** Player colours indexed by playerOrder position */
const PLAYER_COLOURS = ['#c9922a', '#2980b9', '#27ae60', '#c0392b'];

interface Props {
  faction: FactionId;
  gameState: GameState;
  localPlayerId: string | null;
}

export function FactionTrustTrack({ faction, gameState, localPlayerId }: Props) {
  const colour = FACTION_COLOUR[faction];
  const allianceHolder = gameState.board.alliances[faction];

  const playerColour: Record<string, string> = {};
  gameState.playerOrder.forEach((pid, i) => {
    playerColour[pid] = PLAYER_COLOURS[i % PLAYER_COLOURS.length];
  });

  // Group players by trust level
  const byLevel: Record<number, string[]> = {};
  for (const pid of gameState.playerOrder) {
    const level = gameState.players[pid]?.trust[faction] ?? 0;
    byLevel[level] = [...(byLevel[level] ?? []), pid];
  }

  return (
    <div className="faction-trust-track" style={{ borderColor: colour }}>
      {/* Faction label + alliance badge */}
      <div className="ftt-header" style={{ color: colour }}>
        <span className="ftt-name">{FACTION_NAME[faction]}</span>
        {allianceHolder && (
          <span
            className="ftt-alliance-badge"
            title={`Alliance held by ${gameState.players[allianceHolder]?.displayName}`}
            style={{ background: playerColour[allianceHolder], color: '#1a1210' }}
          >
            ⚔️ {gameState.players[allianceHolder]?.displayName}
            {gameState.players[allianceHolder]?.trustMilestones[faction] === 6 ? ' 🔒' : ''}
          </span>
        )}
      </div>

      {/* Track: 0 → 6 with milestone markers */}
      <div className="ftt-track">
        {[0, 1, 2, 3, 4, 5, 6].map(n => {
          const isT2 = n === 2;
          const isT4 = n === 4;
          const isT6 = n === 6;
          const playersHere = byLevel[n] ?? [];

          return (
            <div
              key={n}
              className={[
                'ftt-cell',
                isT2 ? 'milestone-t2' : '',
                isT4 ? 'milestone-t4' : '',
                isT6 ? 'milestone-t6' : '',
              ].filter(Boolean).join(' ')}
              style={isT4 ? { borderColor: colour } : isT6 ? { borderColor: colour, background: `${colour}22` } : {}}
            >
              {/* Milestone icons above the number */}
              <div className="ftt-milestone-icon">
                {isT2 && <span title="+1 Legacy Point">🧭</span>}
                {isT4 && <span title={`Alliance + ${FACTION_T4_BONUS[faction]}`}>⚔️</span>}
                {isT6 && <span title="Alliance locked permanently">🔒</span>}
              </div>

              {/* Track number */}
              <div className="ftt-num">{n}</div>

              {/* Player tokens */}
              <div className="ftt-tokens">
                {playersHere.map(pid => (
                  <div
                    key={pid}
                    className={`ftt-token ${pid === localPlayerId ? 'local' : ''}`}
                    style={{ background: playerColour[pid] }}
                    title={`${gameState.players[pid]?.displayName} — Trust ${n}`}
                  >
                    {gameState.players[pid]?.displayName[0].toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Milestone legend */}
      <div className="ftt-legend">
        <span>🧭 T2 +1 LGY</span>
        <span>⚔️ T4 Alliance · {FACTION_T4_BONUS[faction]}</span>
        <span>🔒 T6 Locked</span>
      </div>
    </div>
  );
}
