import { ReactNode } from 'react';

interface MainProps {
  children: ReactNode;
}
export function Main({ children }: MainProps) {
  return (
    <main className="mx-auto my-20 w-full max-w-3xl px-4 sm:px-0">
      {children}
    </main>
  );
}
