export function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="dots" aria-label={`Question ${current + 1} of ${total}`}>
      {Array.from({ length: total }, (_, k) => (
        <span key={k} className={k < current ? 'done' : k === current ? 'cur' : ''} />
      ))}
    </div>
  );
}
