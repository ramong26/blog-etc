# Frontend

`blog-etc`의 Next.js 웹 애플리케이션입니다. 게시글·노트·프로젝트는 로컬 MDX로 제공합니다.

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

### GitHub 프로필

`.env.example`의 `GITHUB_USERNAME`과 `GITHUB_TOKEN`을 로컬의 `.env.local` 또는 배포 서비스의 Next.js 서버 환경에 설정합니다. 토큰은 서버에서 GitHub GraphQL을 조회할 때 사용합니다.

기여 내역은 24시간 캐시하며, 만료 후 첫 방문에서 갱신합니다. 토큰이 없거나 조회에 실패해도 GitHub 프로필 링크와 블로그 콘텐츠는 표시합니다.

## 스크립트

- `pnpm dev`: 개발 서버
- `pnpm build`: 프로덕션 빌드
- `pnpm start`: 빌드 결과 실행
- `pnpm lint`: 정적 분석

## 구현 원칙

- 라우트는 `app/`, 화면 조합은 `page/`에서 관리합니다.
- 페이지별 UI, 모델과 MDX 원본은 해당 `page/` 폴더에 둡니다.
- 공통 화면 블록은 `widgets/`, 여러 페이지가 쓰는 UI와 유틸은 `shared/`에 둡니다.
- 실제로 반복되지 않는 코드는 공통화하지 않습니다.

새 세션에서는 [AGENTS.md](AGENTS.md)에서 작업 위치를 찾습니다. 화면과 데이터의 경계는 [ARCHITECTURE.md](ARCHITECTURE.md), 콘텐츠 작성법은 [MDX 작성 안내](MDX.md), 협업 규칙은 [RULES.md](RULES.md)에서 확인합니다.
