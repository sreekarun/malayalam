import { useAppState } from '../state/AppState';

export function StarsBadge({ big = false }: { big?: boolean }) {
  const { stars } = useAppState();
  return (
    <span className={`stars-badge ${big ? 'big' : ''}`} title="Stars">
      ⭐ <b>{stars}</b>
    </span>
  );
}
