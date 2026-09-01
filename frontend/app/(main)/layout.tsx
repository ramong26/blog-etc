import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
import { Main } from '@/widgets/main';

import QueryProvider from '../provider/MainProvider';

interface MainLayoutProps {
  children: React.ReactNode;
}
export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <QueryProvider>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </QueryProvider>
  );
}
