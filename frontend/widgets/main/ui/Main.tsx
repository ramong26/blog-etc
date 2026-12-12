import { ReactNode } from 'react';

interface MainProps {
  children: ReactNode;
}
export function Main({ children }: MainProps) {
  return (
    <main className="mx-auto my-20 w-full max-w-3xl px-4 has-[#blog-home]:mt-12 has-[#blog-home]:mb-18 has-[#blog-home]:px-5 sm:px-0 sm:has-[#blog-home]:mt-20 sm:has-[#blog-home]:mb-30 sm:has-[#blog-home]:px-6">
      {children}
    </main>
  );
}
