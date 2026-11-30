import { ContentDetail } from '@/shared/ui/ContentPage';

interface ProjectsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectsDetailPage({
  params,
}: ProjectsDetailPageProps) {
  const { slug } = await params;
  return <ContentDetail kind="projects" slug={slug} />;
}
