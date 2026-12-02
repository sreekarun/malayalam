import { Link } from 'react-router-dom';
import { StarsBadge } from './StarsBadge';

export function TopBar({ title, back }: { title: string; back: string }) {
  return (
    <header className="topbar">
      <Link className="btn-round" to={back} aria-label="Back">←</Link>
      <h1 className="topbar-title">{title}</h1>
      <StarsBadge />
    </header>
  );
}
