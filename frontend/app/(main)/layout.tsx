'use client';

import { Header } from '@/widgets/header';

import QueryProvider from '../provider/MainProvider';

interface MainLayoutProps {
  children: React.ReactNode;
}
export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <QueryProvider>
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        {children}
      </div>
    </QueryProvider>
  );
}
