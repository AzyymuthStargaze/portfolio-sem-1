import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'STARGAZE — Every Line Has Its Own Story',
  description: 'The personal portfolio of M. Gaza Fitra Alfarabi Hamdani — student, beginner programmer, and curious mind exploring technology and design.',
  openGraph: { title: 'STARGAZE Portfolio', description: 'Every Line Has Its Own Story.', type: 'website' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
