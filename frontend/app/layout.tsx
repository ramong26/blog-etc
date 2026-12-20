import type { Metadata } from 'next';
import localFont from 'next/font/local';

import { siteTitle } from '@/shared/constants/site';
import { metadataBase } from '@/shared/lib/contentMetadata';

import './globals.css';

const pretendard = localFont({
  src: [
    {
      path: '../shared/styles/fonts/Pretendard-Regular.subset.woff2',
      weight: '400',
    },
    {
      path: '../shared/styles/fonts/Pretendard-Medium.subset.woff2',
      weight: '500',
    },
    {
      path: '../shared/styles/fonts/Pretendard-SemiBold.subset.woff2',
      weight: '600',
    },
    {
      path: '../shared/styles/fonts/Pretendard-Bold.subset.woff2',
      weight: '700',
    },
    {
      path: '../shared/styles/fonts/Pretendard-ExtraBold.subset.woff2',
      weight: '800',
    },
  ],
  variable: '--font-af-source',
});

export const metadata: Metadata = {
  metadataBase,
  title: { default: siteTitle, template: '%s | ' + siteTitle },
  description: '개발 글, 메모, 프로젝트 기록을 남기는 개인 블로그입니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
