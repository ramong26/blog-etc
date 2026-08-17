const recentPosts = [
  {
    title: '서버 컴포넌트를 어디까지 믿어도 될까',
    description:
      '렌더링 경계를 나누며 배운 데이터 흐름과 판단 기준을 정리했습니다.',
    date: '2026. 08. 15',
    tags: ['Next.js', 'React'],
    image: 'linear-gradient(135deg, #171717 0%, #282834 52%, #0081c0 130%)',
  },
  {
    title: '좋은 API 클라이언트의 작은 조건들',
    description:
      '에러 처리부터 쿼리 키까지, 오래 쓰기 편한 요청 구조를 돌아봅니다.',
    date: '2026. 08. 09',
    tags: ['TypeScript', 'API'],
    image: 'linear-gradient(145deg, #f9faf7 0%, #dee2de 48%, #41a1cf 140%)',
  },
  {
    title: '개인 프로젝트를 끝까지 다듬는 법',
    description: '기능 완성 이후의 디자인 QA와 작은 개선을 기록했습니다.',
    date: '2026. 07. 28',
    tags: ['Design', 'Essay'],
    image: 'linear-gradient(145deg, #444141 0%, #646464 55%, #b4b8b4 100%)',
  },
] as const;

export default function RecentPostCard() {
  return (
    <section className="flex flex-col gap-4" aria-labelledby="posts-title">
      <h2 id="posts-title" className="text-body font-semibold text-ash">
        # Recent Posts
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {recentPosts.map((post, index) => (
          <article
            key={post.title}
            className="group h-80 overflow-hidden rounded-xl border border-mist bg-paper shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.05)]"
          >
            <div
              role="img"
              aria-label={`${post.title} 대표 이미지`}
              className="relative h-3/5 overflow-hidden border-b border-mist bg-linen"
              style={{ backgroundImage: post.image }}
            >
              <span className="absolute top-4 left-4 text-caption-sm tracking-[0.18em] text-paper uppercase">
                Journal {String(index + 1).padStart(2, '0')}
              </span>
              <span className="absolute right-4 bottom-3 font-serif text-heading font-normal text-paper transition-transform duration-300 group-hover:-translate-y-1">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex h-2/5 flex-col justify-between p-4">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3 text-caption-sm text-ash">
                  <time>{post.date}</time>
                  <ul className="flex gap-1.5" aria-label="태그">
                    {post.tags.map((tag) => (
                      <li key={tag}>#{tag}</li>
                    ))}
                  </ul>
                </div>
                <h3 className="line-clamp-1 text-body font-semibold text-graphite transition-colors group-hover:text-signal-blue">
                  {post.title}
                </h3>
              </div>
              <p className="line-clamp-2 text-caption leading-relaxed text-ash">
                {post.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
