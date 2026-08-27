import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '마켓레이더 | 국내 주식 브리핑',
  description: '코스피·코스닥 시장 흐름, 수급, 섹터와 위험을 함께 읽는 국내 주식 분석 브리핑',
  openGraph: {
    title: '마켓레이더 | 국내 주식 시장 브리핑',
    description: '시장 흐름, 수급, 섹터와 위험을 한눈에 확인하세요.',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '마켓레이더 | 국내 주식 시장 브리핑',
    description: '시장 흐름, 수급, 섹터와 위험을 한눈에 확인하세요.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
