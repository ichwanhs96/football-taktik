import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Soccer Tactical Board',
  description: 'Interactive soccer formation and tactical planning tool for coaches',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}