import { pageMetadata } from '@/shared/lib/contentMetadata';

export const metadata = pageMetadata(
  '이력서',
  '개발 경험과 기술 이력을 소개합니다.',
  '/resume',
);

export default function Resume() {
  return (
    <section className="space-y-8">
      <h1 className="text-27 font-semibold text-ink-black"># Resume</h1>
      <p className="border-y border-mist py-8 text-15 text-ash">
        준비 중입니다.
      </p>
    </section>
  );
}
