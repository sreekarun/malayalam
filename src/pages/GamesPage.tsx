import { GameGrid } from '../components/GameGrid';
import { TopBar } from '../components/TopBar';
import { CORE_GAMES } from '../games/registry';

export function GamesPage() {
  return (
    <>
      <TopBar title="കളികൾ" back="/" />
      <main className="wrap">
        <p className="lead en">
          Games using words from all four lessons. Each lesson page has the same games with just that lesson’s words.
        </p>
        <GameGrid scope="all" games={[...CORE_GAMES, 'plural', 'sounds', 'riddles']} />
      </main>
    </>
  );
}
