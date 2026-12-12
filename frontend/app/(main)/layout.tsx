import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
import { Main } from '@/widgets/main';
import { GrassBackground } from '@/widgets/main/ui/GrassBackground';

import QueryProvider from '../provider/MainProvider';

interface MainLayoutProps {
  children: React.ReactNode;
}
export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <QueryProvider>
      <Header />
      <div className="relative flex flex-1 flex-col overflow-hidden">
        <GrassBackground />
        <Main>{children}</Main>
      </div>
      <Footer />
    </QueryProvider>
  );
}
