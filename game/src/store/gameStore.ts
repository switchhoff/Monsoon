import { create } from 'zustand';
import type { GameState, GameAction } from '../types';
import { applyAction } from '../engine/gameReducer';
import { initGame } from '../engine/gameInit';
import { isFirebaseConfigured } from '../firebase/config';
import { createRoom, subscribeToGame, updateGameState, pushAction } from '../firebase/gameSync';

interface GameStore {
  roomCode: string | null;
  localPlayerId: string | null;
  gameState: GameState | null;
  isLocalOnly: boolean; // true = no Firebase, state lives only in memory
  unsubscribe: (() => void) | null;

  createGame: (
    roomCode: string,
    players: { id: string; displayName: string; leaderId: string }[]
  ) => Promise<void>;

  /** Create a local-only game (no Firebase required) — for playtesting */
  createLocalGame: (
    players: { id: string; displayName: string; leaderId: string }[]
  ) => void;

  joinGame: (roomCode: string, playerId: string) => void;

  dispatch: (action: GameAction) => Promise<void>;

  setLocalPlayer: (id: string) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  roomCode: null,
  localPlayerId: null,
  gameState: null,
  isLocalOnly: false,
  unsubscribe: null,

  createGame: async (roomCode, players) => {
    const initial = initGame(roomCode, players);
    if (isFirebaseConfigured) {
      await createRoom(roomCode, initial);
      const unsub = subscribeToGame(roomCode, state => set({ gameState: state }));
      set({ roomCode, gameState: initial, unsubscribe: unsub, isLocalOnly: false });
    } else {
      // Firebase not configured — fall back to local-only
      set({ roomCode, gameState: initial, isLocalOnly: true });
    }
  },

  createLocalGame: (players) => {
    const roomCode = 'LOCAL-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    const initial = initGame(roomCode, players);
    // Auto-set localPlayerId to the first active player so the game is immediately playable
    set({ roomCode, gameState: initial, isLocalOnly: true, localPlayerId: initial.playerOrder[0] });
  },

  joinGame: (roomCode, playerId) => {
    if (!isFirebaseConfigured) return; // can't join remote game without Firebase
    const prev = get().unsubscribe;
    if (prev) prev();
    const unsub = subscribeToGame(roomCode, state => set({ gameState: state }));
    set({ roomCode, localPlayerId: playerId, unsubscribe: unsub, isLocalOnly: false });
  },

  dispatch: async (action: GameAction) => {
    const { gameState, roomCode, isLocalOnly } = get();
    if (!gameState || !roomCode) return;
    const next = applyAction(gameState, action);
    // In local-only mode, auto-follow the active player so you don't need to click the switcher
    const updates: Partial<GameStore> = { gameState: next };
    if (isLocalOnly && next.activePlayerId && next.activePlayerId !== gameState.activePlayerId) {
      updates.localPlayerId = next.activePlayerId;
    }
    set(updates);
    if (!isLocalOnly && isFirebaseConfigured) {
      await updateGameState(roomCode, next);
      await pushAction(roomCode, action);
    }
  },

  setLocalPlayer: (id: string) => set({ localPlayerId: id }),
}));
