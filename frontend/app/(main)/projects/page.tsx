import { ProjectsPage } from '@/page/projects';

import { pageMetadata } from '@/shared/lib/contentMetadata';

export const metadata = pageMetadata(
  '프로젝트',
  '직접 만든 프로젝트의 기능과 기술 선택, 구현 과정을 소개합니다.',
  '/projects',
);

export default function Page() {
  return <ProjectsPage />;
}
