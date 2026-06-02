import { useGameStore } from './store/gameStore';
import { Lobby } from './components/Lobby';
import { GameTable } from './components/GameTable';
import './App.css';

export default function App() {
  const gameState = useGameStore(s => s.gameState);
  const localPlayerId = useGameStore(s => s.localPlayerId);

  const inGame = gameState !== null && localPlayerId !== null;

  return (
    <div className="app">
      {inGame ? <GameTable /> : <Lobby />}
    </div>
  );
}
