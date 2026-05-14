import type { ReactNode } from 'react';

export function PremiumShell({ children }: { children: ReactNode }) {
  return (
    <main className="shell">
      <div className="container">
        <nav className="nav" aria-label="Primary navigation">
          <span className="brand-mark"><span className="brand-glyph">♡</span> Sapphic Signal</span>
          <span className="eyebrow">Pink · White · Privacy-first</span>
        </nav>
        {children}
      </div>
    </main>
  );
}
