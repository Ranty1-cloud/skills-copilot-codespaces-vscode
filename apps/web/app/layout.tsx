import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Sapphic Social Platform',
  description: 'A premium privacy-first dating and social discovery platform for sapphic communities.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
