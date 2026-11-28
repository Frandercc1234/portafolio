import type { ReactNode } from 'react';

export function Callout({ children }: { children: ReactNode }) {
  return <aside className="type-title my-8 border-l border-accent py-1 pl-6">{children}</aside>;
}
