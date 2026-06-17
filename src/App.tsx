import { GameScreen } from '@/components/GameScreen/GameScreen';
import { GameProvider } from '@/context/GameContext';

export default function App(): JSX.Element {
  return (
    <GameProvider>
      <GameScreen />
    </GameProvider>
  );
}
