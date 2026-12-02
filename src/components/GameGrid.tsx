import { Link } from 'react-router-dom';
import { GAMES } from '../games/registry';
import { useAppState } from '../state/AppState';
import type { GameKind, Scope } from '../types';

interface Props {
  scope: Scope;
  games: GameKind[];
  /** Link to the tracing screen for this lesson, if any. */
  traceTo?: string;
}

export function GameGrid({ scope, games, traceTo }: Props) {
  const { bestFor } = useAppState();
  return (
    <div className="game-grid">
      {games.map((kind) => {
        const g = GAMES[kind];
        const best = bestFor(kind, scope);
        return (
          <Link key={kind} className="game-btn" to={`/game/${kind}/${scope}`}>
            <span className="gb-icon">{g.icon}</span>
            <b>{g.ml}</b>
            <small className="en">{g.en}</small>
            {best > 0 && <span className="gb-best">⭐ {best}</span>}
          </Link>
        );
      })}
      {traceTo && (
        <Link className="game-btn" to={traceTo}>
          <span className="gb-icon">✏️</span>
          <b>എഴുതാം</b>
          <small className="en">Trace</small>
        </Link>
      )}
    </div>
  );
}
