import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { LEADERS } from '../data/leaders';
import { getRoomState } from '../firebase/gameSync';
import { isFirebaseConfigured } from '../firebase/config';

function generateRoomCode(): string {
  return Math.random().toString(36).slice(2, 6).toUpperCase();
}

function generatePlayerId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
}

// Pre-built test players for quick local playtesting
const TEST_PLAYERS = [
  { name: 'Tom', leader: 'TOM' },
  { name: 'Guy', leader: 'GUY' },
  { name: 'Baron', leader: 'BARON' },
  { name: 'Dorian', leader: 'DORIAN' },
];

export function Lobby() {
  const [displayName, setDisplayName] = useState('');
  const [leaderId, setLeaderId] = useState('TOM-E');
  const [roomCode, setRoomCode] = useState('');
  const [mode, setMode] = useState<'menu' | 'create' | 'join' | 'localtest'>('menu');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [testPlayerCount, setTestPlayerCount] = useState(2);
  const { createGame, createLocalGame, joinGame, setLocalPlayer } = useGameStore();

  async function handleCreate() {
    if (!displayName.trim()) { setError('Enter your name'); return; }
    setLoading(true);
    try {
      const code = generateRoomCode();
      const pid = generatePlayerId();
      setLocalPlayer(pid);
      await createGame(code, [{ id: pid, displayName: displayName.trim(), leaderId }]);
    } catch (e) {
      setError(String(e));
    }
    setLoading(false);
  }

  async function handleJoin() {
    if (!displayName.trim() || !roomCode.trim()) { setError('Enter name and room code'); return; }
    const code = roomCode.toUpperCase().trim();
    setLoading(true);
    const existing = await getRoomState(code);
    if (!existing) { setError('Room not found'); setLoading(false); return; }
    const pid = generatePlayerId();
    setLocalPlayer(pid);
    joinGame(code, pid);
    setLoading(false);
  }

  function handleLocalTest() {
    const players = TEST_PLAYERS.slice(0, testPlayerCount).map(p => ({
      id: generatePlayerId(),
      displayName: p.name,
      leaderId: p.leader,
    }));
    // Control Player 1 (Tom)
    setLocalPlayer(players[0].id);
    createLocalGame(players);
  }

  return (
    <div className="lobby">
      <div className="lobby-card">
        <h1>Monsoon</h1>
        <p className="subtitle">A Courtney Series board game</p>

        {!isFirebaseConfigured && (
          <div className="error" style={{ margin: '12px 0', padding: '10px', border: '1px solid #e74c3c', borderRadius: 4, textAlign: 'left' }}>
            <strong>Firebase not configured</strong> — multiplayer disabled.<br />
            Use <strong>Local Playtest</strong> below to test solo, or fill in <code>.env</code> for online play.
          </div>
        )}

        {mode === 'menu' && (
          <div className="lobby-buttons">
            <button
              onClick={() => setMode('localtest')}
              style={{ background: '#27ae60', borderColor: '#27ae60' }}
            >
              ⚓ Local Playtest
            </button>
            <button onClick={() => setMode('create')} disabled={!isFirebaseConfigured}>
              Create Online Game
            </button>
            <button onClick={() => setMode('join')} disabled={!isFirebaseConfigured}>
              Join Online Game
            </button>
          </div>
        )}

        {/* ── Local Playtest ── */}
        {mode === 'localtest' && (
          <div className="lobby-form">
            <p style={{ color: '#aaa', fontSize: '0.9em', marginBottom: 12 }}>
              All players run in the same browser tab. You control Player 1 (Tom).<br />
              To simulate other players' turns, switch <em>Active Player</em> in the game UI.
            </p>
            <label>
              Number of players
              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                {[2, 3, 4].map(n => (
                  <button
                    key={n}
                    className={testPlayerCount === n ? 'active' : ''}
                    onClick={() => setTestPlayerCount(n)}
                    style={{ flex: 1 }}
                  >
                    {n} players
                  </button>
                ))}
              </div>
            </label>
            <div style={{ marginTop: 12, fontSize: '0.85em', color: '#888' }}>
              Players: {TEST_PLAYERS.slice(0, testPlayerCount).map(p => p.name).join(', ')}
            </div>
            <div className="form-buttons">
              <button onClick={() => setMode('menu')}>Back</button>
              <button onClick={handleLocalTest} style={{ background: '#27ae60', borderColor: '#27ae60' }}>
                Start Playtest
              </button>
            </div>
          </div>
        )}

        {/* ── Online Create ── */}
        {(mode === 'create' || mode === 'join') && (
          <div className="lobby-form">
            <label>
              Your Name
              <input
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                placeholder="Captain..."
                maxLength={20}
              />
            </label>

            <label>
              Leader
              <select value={leaderId} onChange={e => setLeaderId(e.target.value)}>
                {LEADERS.map(l => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.version}) — {l.passiveName}
                  </option>
                ))}
              </select>
            </label>

            {mode === 'join' && (
              <label>
                Room Code
                <input
                  value={roomCode}
                  onChange={e => setRoomCode(e.target.value.toUpperCase())}
                  placeholder="XXXX"
                  maxLength={6}
                />
              </label>
            )}

            {error && <p className="error">{error}</p>}

            <div className="form-buttons">
              <button onClick={() => setMode('menu')}>Back</button>
              <button
                onClick={mode === 'create' ? handleCreate : handleJoin}
                disabled={loading}
              >
                {loading ? 'Loading…' : mode === 'create' ? 'Create Room' : 'Join Room'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
