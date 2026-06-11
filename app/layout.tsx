import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TradeRoute | Strateva LLC',
  description: 'Connect with small businesses for strategic partnerships',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}