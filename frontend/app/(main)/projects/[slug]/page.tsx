import type { Metadata } from 'next';

import { ProjectDetailPage } from '@/page/projects/ui/ProjectDetailPage';

import { contentMetadata } from '@/shared/lib/contentMetadata';

interface ProjectsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  return contentMetadata('projects', slug);
}

export default async function ProjectsDetailPage({
  params,
}: ProjectsDetailPageProps) {
  const { slug } = await params;
  return <ProjectDetailPage slug={slug} />;
}
