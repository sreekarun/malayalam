import { useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { FinishScreen } from '../components/FinishScreen';
import { TopBar } from '../components/TopBar';
import { MemoryGame } from '../games/MemoryGame';
import { buildRounds, memoryDeck, quizMakers } from '../games/questions';
import { QuizGame } from '../games/QuizGame';
import { GAMES, isGameKind } from '../games/registry';
import { WordBuilder } from '../games/WordBuilder';
import { parseScope } from '../lib/words';
import { trackEvent } from '../lib/analytics';
import { sfx } from '../lib/sfx';
import { useAppState } from '../state/AppState';
import type { GameKind, Scope } from '../types';

/** Route: /game/:kind/:scope — runs one round, then shows the result. "Again" starts a fresh round. */
export function GamePage() {
  const { kind, scope: scopeParam } = useParams();
  const scope = parseScope(scopeParam);
  if (!isGameKind(kind) || scope == null) return <Navigate to="/games" replace />;
  return <GameRound key={`${kind}-${scope}`} kind={kind} scope={scope} />;
}

function GameRound({ kind, scope }: { kind: GameKind; scope: Scope }) {
  const { award } = useAppState();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const back = scope === 'all' ? '/games' : `/lesson/${scope}`;

  // New content for every round
  const content = useMemo(() => {
    if (kind === 'build') return { kind, rounds: buildRounds(scope) } as const;
    if (kind === 'memory') return { kind, deck: memoryDeck(scope) } as const;
    return { kind: 'quiz', questions: quizMakers[kind](scope) } as const;
  }, [kind, scope, round]);

  const total =
    content.kind === 'build' ? content.rounds.length : content.kind === 'memory' ? content.deck.length / 2 : content.questions.length;

  function finish(score: number) {
    award(kind, scope, score);
    sfx.win();
    trackEvent(`game/${kind}/${score === total ? 'perfect' : 'finished'}`);
    setResult({ score, total });
  }

  return (
    <>
      <TopBar title={GAMES[kind].ml} back={back} />
      {result ? (
        <FinishScreen
          score={result.score}
          total={result.total}
          back={back}
          topic={`game/${kind}`}
          onAgain={() => {
            setResult(null);
            setRound((r) => r + 1);
          }}
        />
      ) : content.kind === 'build' ? (
        <WordBuilder key={round} rounds={content.rounds} onDone={finish} />
      ) : content.kind === 'memory' ? (
        <MemoryGame key={round} deck={content.deck} onDone={finish} />
      ) : (
        <QuizGame key={round} questions={content.questions} onDone={finish} />
      )}
    </>
  );
}
