import { useState, type ElementType, type ReactNode } from 'react';
import { useSpeak } from '../hooks/useSpeak';

interface Props {
  text: string;
  children: ReactNode;
  className?: string;
  /** Rendered element; defaults to a button. */
  as?: ElementType;
}

/** Anything a child can tap to hear read aloud. Gives a little "pop" on tap. */
export function Speakable({ text, children, className = '', as: Tag = 'button' }: Props) {
  const speak = useSpeak();
  const [pop, setPop] = useState(0);
  return (
    <Tag
      key={pop}
      type={Tag === 'button' ? 'button' : undefined}
      className={`${className} ${pop ? 'pop' : ''}`}
      onClick={() => {
        speak(text);
        setPop((p) => p + 1);
      }}
    >
      {children}
    </Tag>
  );
}
