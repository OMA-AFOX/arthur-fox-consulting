import { createContext, useContext } from 'react';
import * as current from './data/content';

export type Content = typeof current;

/** The wording the page uses. Wrap the page in a provider to try another version of it (see src/split-test) */
export const ContentContext = createContext<Content>(current);
export const useContent = () => useContext(ContentContext);

/** Turns **bold** and *italic* into elements */
export function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part.startsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part;
  });
}
