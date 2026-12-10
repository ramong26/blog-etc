import { ProjectDetailPage } from '@/page/projects/ui/ProjectDetailPage';

interface ProjectsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectsDetailPage({
  params,
}: ProjectsDetailPageProps) {
  const { slug } = await params;
  return <ProjectDetailPage slug={slug} />;
}
