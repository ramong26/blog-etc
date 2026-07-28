# Frontend

`blog-etc`의 공개 웹 애플리케이션입니다. 게시글 열람은 백엔드와 독립된 MDX 기반으로 제공합니다.

## 첫 공개 기능

- 반응형 홈
- 게시글 목록과 상세
- MDX 콘텐츠 렌더링
- 기본 SEO와 공유 메타데이터

좋아요, 댓글, 로그인과 관리자 화면은 첫 공개 범위에 포함하지 않습니다.

## 환경

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- pnpm

## 시작하기

```bash
pnpm install
pnpm dev
```

기본 주소: `http://localhost:3000`

## 스크립트

- `pnpm dev`: 개발 서버
- `pnpm build`: 프로덕션 빌드
- `pnpm start`: 빌드 결과 실행
- `pnpm lint`: 정적 분석

## 구현 원칙

- 라우트는 `app/`, 화면 조합은 `page/`에서 관리합니다.
- 공통 화면 블록은 `widgets/`, 도메인 데이터는 `entities/`에 둡니다.
- 재사용되는 UI와 유틸만 `shared/` 또는 `@repo/ui`에 둡니다.
- 콘텐츠 열람 경로는 NestJS 가용 여부에 의존하지 않습니다.
- 실제로 반복되지 않는 코드는 공통화하지 않습니다.

상세 원칙은 `ARCHITECTURE.md`, 협업 규칙은 `RULES.md`와 `AGENTS.md`를 확인합니다.
