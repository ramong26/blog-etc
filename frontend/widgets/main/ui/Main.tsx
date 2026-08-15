import { ReactNode } from 'react';

interface MainProps {
  children: ReactNode;
}
export function Main({ children }: MainProps) {
  return <div className="mx-auto w-full max-w-3xl">{children}</div>;
}
