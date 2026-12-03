import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GAMES } from '../games/registry';
import { useAppState } from '../state/AppState';
import type { GameKind, Scope } from '../types';
import { TraceArt } from './GameArt';
import { icon } from './icon';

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
        const Art = g.art;
        const best = bestFor(kind, scope);
        return (
          <Link key={kind} className="game-btn" to={`/game/${kind}/${scope}`}>
            <Art />
            <b>{g.ml}</b>
            <small className="en">{g.en}</small>
            {best > 0 && (
              <span className="gb-best" title="Best score">
                <Star {...icon(16)} />
                {best}
              </span>
            )}
          </Link>
        );
      })}
      {traceTo && (
        <Link className="game-btn" to={traceTo}>
          <TraceArt />
          <b>എഴുതാം</b>
          <small className="en">Trace</small>
        </Link>
      )}
    </div>
  );
}
