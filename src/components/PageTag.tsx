import { BookOpen } from 'lucide-react';
import { icon } from './icon';

/** The textbook page(s) something comes from, shown as a small bookmark tag. */
export function PageTag({ pages, className = '' }: { pages: string | number; className?: string }) {
  return (
    <span className={`page-tag ${className}`} title="Page in the Kanikkonna book">
      <BookOpen {...icon(16)} />
      p. {pages}
    </span>
  );
}
