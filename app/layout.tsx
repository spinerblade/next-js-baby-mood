import './globals.css';
import { getLatestMoodType } from '@/database/messages';
import { getUser } from '@/database/users';
import { getCookie } from '@/util/cookies';
import { getSelectedBaby } from '@/util/selectedBaby';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Footer from './Footer';
import Header from './Header';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'babyMood',
  description: 'Communicate the mood of your baby with your partner',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const sessionToken = await getCookie('sessionToken');
  const user = !!sessionToken && (await getUser(sessionToken));
  const selectedBaby =
    user && sessionToken ? await getSelectedBaby(sessionToken) : undefined;
  const latestMoodType =
    selectedBaby && sessionToken
      ? await getLatestMoodType(sessionToken, selectedBaby.id)
      : undefined;
  return (
    <html
      data-mood={latestMoodType}
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
