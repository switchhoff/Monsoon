import { ref, set, onValue, update, push, get, off } from 'firebase/database';
import { getDb } from './config';
import type { GameState, GameAction } from '../types';

function roomRef(roomCode: string) {
  return ref(getDb(), `rooms/${roomCode}`);
}

function gameStateRef(roomCode: string) {
  return ref(getDb(), `rooms/${roomCode}/state`);
}

export async function createRoom(roomCode: string, initialState: GameState): Promise<void> {
  await set(roomRef(roomCode), { state: initialState, created: Date.now() });
}

export async function getRoomState(roomCode: string): Promise<GameState | null> {
  const snap = await get(gameStateRef(roomCode));
  return snap.exists() ? (snap.val() as GameState) : null;
}

export function subscribeToGame(
  roomCode: string,
  onUpdate: (state: GameState) => void
): () => void {
  const r = gameStateRef(roomCode);
  onValue(r, snap => {
    if (snap.exists()) onUpdate(snap.val() as GameState);
  });
  return () => off(r);
}

export async function pushAction(roomCode: string, action: GameAction): Promise<void> {
  const actionsRef = ref(getDb(), `rooms/${roomCode}/actions`);
  await push(actionsRef, { ...action, timestamp: Date.now() });
}

export async function updateGameState(
  roomCode: string,
  partial: Partial<GameState>
): Promise<void> {
  const updates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(partial)) {
    updates[`rooms/${roomCode}/state/${k}`] = v;
  }
  await update(ref(getDb()), updates);
}

export async function joinRoom(
  roomCode: string,
  playerId: string,
  displayName: string
): Promise<boolean> {
  const snap = await get(gameStateRef(roomCode));
  if (!snap.exists()) return false;
  const state = snap.val() as GameState;
  if (Object.keys(state.players).length >= state.settings.maxPlayers) return false;
  await update(ref(getDb(), `rooms/${roomCode}/state/players/${playerId}`), {
    id: playerId,
    displayName,
    leaderId: '',
    resources: { IVR: 0, MAP: 0, GLD: 0, CGO: 0, SCR: 0, LGY: 0 },
    trust: { CR: 0, EI: 0, SW: 0, OM: 0 },
    leverage: 0,
    agentsRemaining: 2,
    deck: [],
    hand: [],
    discard: [],
    playArea: [],
    acquiredThisRound: [],
    flagControl: [],
    isEliminated: false,
  });
  return true;
}
