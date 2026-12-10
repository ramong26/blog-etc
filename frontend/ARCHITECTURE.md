# ARCHITECTURE

## 핵심 원칙

게시글·노트·프로젝트의 원본은 Git으로 관리하는 로컬 MDX입니다. Next.js App Router가 콘텐츠와 홈의 GitHub 프로필을 렌더링합니다.

```text
MDX content ──> Next.js 정적 렌더링 ──> 게시글 열람
GitHub GraphQL ──> Next.js 서버 ──> 홈의 프로필과 기여 내역
```

GitHub 기여 내역은 24시간 캐시합니다. 조회 실패 시 홈에는 프로필 링크를 표시합니다.

## 폴더 역할

```text
frontend/
├─ app/(main)/       # Home, Posts, Notes, Projects, Resume 라우트
├─ page/
│  ├─ home/         # 홈 UI와 GitHub 조회·검증
│  ├─ posts/        # 목록·상세 UI, 분야 모델, content/의 글 원본
│  ├─ notes/        # 목록·상세 UI와 노트 원본
│  └─ projects/     # 목록·상세 UI와 프로젝트 원본
├─ widgets/         # 헤더, 푸터, 콘텐츠 영역
└─ shared/          # 여러 페이지가 실제로 쓰는 UI, MDX 처리, 유틸과 스타일
```

| 화면 | 변경할 위치 |
| --- | --- |
| [Home](page/home/) | 최근 콘텐츠의 제목·개수는 [content-sections.ts](page/home/model/content-sections.ts), 화면은 `ui/` |
| [Posts](page/posts/) | 목록과 분야 선택은 `PostsPage.tsx`, 상세는 `PostDetailPage.tsx`, 분야 값 변환은 [getPostCategory.ts](page/posts/model/getPostCategory.ts) |
| [Notes](page/notes/) | 노트 목록은 `NotesPage.tsx`, 상세는 `NoteDetailPage.tsx` |
| [Projects](page/projects/) | 프로젝트 목록은 `ProjectsPage.tsx`, 상세는 `ProjectDetailPage.tsx` |

- 각 `page/<화면>/`은 하나의 기능 단위입니다. `index.ts`는 대표 화면 하나를 공개하고, 상세 라우트는 같은 페이지의 상세 UI 파일을 직접 가져옵니다.
- MDX 원본은 [각 페이지의 `content/` 폴더](MDX.md)에 둡니다. 목록·상세 레이아웃, 빈 상태, Posts의 분야 필터는 페이지가 소유합니다.
- 클라이언트에서도 쓸 수 있는 공용 UI는 [shared/ui/index.ts](shared/ui/index.ts)에서 가져옵니다. 서버 전용 [MDX 조회](shared/lib/getMdxContent.ts)와 [본문 렌더링](shared/ui/MdxBody.tsx)은 서버 컴포넌트에서 해당 파일을 직접 가져옵니다.
- [홈의 GitHub 조회](page/home/model/getGithubProfile.ts)는 캐시와 요청을 담당하고, [GitHub 검증](page/home/model/github-validation.ts)은 응답 데이터를 확인합니다.

## 콘텐츠 모델

MDX frontmatter의 최소 필드:

```yaml
title: string
description: string
date: YYYY-MM-DD
tags: string[]
category: frontend | backend | experiments | etc # Posts에서만 사용
draft: boolean
```

- URL은 파일명 기반의 안정적인 slug를 사용합니다.
- Posts에서 분야가 비어 있거나 등록되지 않은 값이면 ETC에 표시합니다.
- 초안은 공개 목록과 상세에서 제외합니다.
- frontmatter 검증 실패는 빌드에서 발견되어야 합니다.
- 콘텐츠 본문은 데이터베이스에 중복 저장하지 않습니다.

## 렌더링 원칙

- 게시글 목록과 상세는 서버 컴포넌트를 기본으로 합니다.
- 브라우저 상태나 사용자 이벤트가 필요할 때만 클라이언트 컴포넌트를 사용합니다.
- 이미지에는 대체 텍스트와 크기를 제공합니다.
- 코드 블록은 가로 스크롤과 복사 가능한 텍스트를 유지합니다.
- 모바일 너비에서 고정 사이드바와 가로 넘침을 만들지 않습니다.

## 데이터와 상태

- Home과 Posts 목록은 서버에서 읽은 메타데이터를 TanStack Query 캐시에 전달합니다. Notes와 Projects 목록, MDX 상세 본문은 서버에서 렌더링합니다.
- 개발 중 파일 변경은 페이지를 다시 요청할 때 반영하며, 정적 배포에는 재빌드가 필요합니다. 콘텐츠 종류별 오류를 독립적으로 표시합니다.
- 여러 화면이 실제로 공유하는 클라이언트 상태에만 Zustand를 사용합니다.
- 로딩, 오류, 빈 상태는 네트워크 데이터가 있는 화면에 함께 구현합니다.

## SEO와 접근성

- 페이지별 title, description, canonical, Open Graph를 제공합니다.
- sitemap과 robots.txt에 공개 콘텐츠만 포함합니다.
- heading 순서를 유지하고 키보드로 모든 링크와 버튼을 사용할 수 있어야 합니다.
- 색상만으로 상태를 전달하지 않습니다.

## 검증

- `pnpm --filter blog-etc lint`
- `pnpm --filter blog-etc build`
- 모바일과 데스크톱에서 홈, 목록, 상세, 404 확인
- 외부 링크, 이미지, 코드 블록, 긴 제목 확인
