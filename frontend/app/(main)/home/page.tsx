import { HomePage } from '@/page/home';

import { getContent } from '@/shared/lib/content';

export default async function Home() {
  const [posts, notes, projects] = await Promise.all([
    getContent('posts'),
    getContent('notes'),
    getContent('projects'),
  ]);
  return (
    <HomePage
      posts={posts.slice(0, 3)}
      notes={notes.slice(0, 4)}
      projects={projects.slice(0, 3)}
    />
  );
}
