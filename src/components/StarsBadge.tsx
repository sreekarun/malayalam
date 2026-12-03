import { Star } from 'lucide-react';
import { useAppState } from '../state/AppState';
import { icon } from './icon';

export function StarsBadge({ big = false }: { big?: boolean }) {
  const { stars } = useAppState();
  return (
    <span className={`stars-badge ${big ? 'big' : ''}`} title="Stars">
      <Star {...icon(20)} />
      {stars}
    </span>
  );
}
