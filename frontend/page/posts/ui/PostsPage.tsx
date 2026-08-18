import { PostCardItem } from '@/widgets/post-list';
import { Button } from '@/shared/ui';

import { POST_PAGE_FILTER_MOCK } from '../model/post-page-filter.mock';

export function PostsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h1 className="font-ppmondwest text-heading-lg font-normal text-graphite">
            POSTS
          </h1>
          <span className="font-af text-subheading text-ash">
            개발을 하면서 배우는 것들에 대해 기록합니다.
          </span>
        </div>
        <div className="flex gap-4 border-b-2 border-twilight pb-6">
          {POST_PAGE_FILTER_MOCK.map((filter) => (
            <Button key={filter.id} className="rounded px-4 py-2">
              {filter.name}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-10">
        <PostCardItem />
      </div>
      <div>
        <Button className="rounded px-4 py-2">Load More</Button>
      </div>
    </div>
  );
}
