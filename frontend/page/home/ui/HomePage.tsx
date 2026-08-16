import { EmailIcon, GithubIcon, LinkedinIcon } from '@/shared/icons';

export function HomePage() {
  return (
    <section className="flex flex-col gap-10">
      <div className="flex gap-6">
        <div className="h-16 w-16 rounded-2xl border border-fog">이미지</div>
        <div className="flex w-full flex-col justify-between">
          <span className="text-heading-sm font-semibold text-ink-black">
            김수연
          </span>
          <div className="flex w-full items-center justify-between">
            <span className="text-subheading font-medium text-ash">개발자</span>
            <div className="flex h-fit items-center gap-2">
              <EmailIcon className="h-4 w-4 text-ash" />
              <div className="text-body text-ash">rlatndus21049@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
      <span className="text-body-sm leading-loose font-light text-ash">
        안녕하세요. 현재 프론트엔드 개발자로 활동하고 있는 김수연이라고합니다.
        <br /> 현재는
        <span className="font-medium text-ink-black">
          {' '}
          Next.js, React, TypeScript
        </span>
        를 주로 사용하고 있습니다. NestJS를 추가로 공부하고 있으며 그 후에
        Python을 공부할 계획입니다. 추후 React Native, Rust 등을 공부해서 필요한
        기능에 따라 맞는 언어를 선택하여 개발할 수 있는 개발자가 되고 싶습니다.
      </span>
      {/*  last played  */}
      <div className="flex gap-4">
        <a
          href="https://github.com/ramong26"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubIcon className="h-[18px] w-[18px] text-ash" />
        </a>
        <a
          href="https://www.linkedin.com/in/ramong26"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedinIcon className="h-[18px] w-[18px] text-ash" />
        </a>
        <a href="mailto:rlatndus21049@gmail.com" aria-label="Email">
          <EmailIcon className="h-[18px] w-[18px] text-ash" />
        </a>
      </div>
      <div>잔디</div>
    </section>
  );
}
