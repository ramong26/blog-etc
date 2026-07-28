# ARCHITECTURE

## 핵심 원칙

첫 공개의 핵심은 글 열람입니다. 콘텐츠는 MDX와 Git을 원본으로 사용하고, 좋아요와 댓글 같은 상호작용만 이후 백엔드 API에 연결합니다.

```text
MDX content ──> Next.js 정적 렌더링 ──> 게시글 열람
NestJS API ──> 좋아요·댓글          ──> 선택적 상호작용
```

백엔드 장애가 게시글 목록과 상세 렌더링을 막아서는 안 됩니다.

## 폴더 역할

현재 저장소 구조를 유지하며 필요한 범위에서만 정리합니다.

```text
frontend/
├─ app/          # App Router 라우트, 레이아웃, 메타데이터
├─ page/         # 라우트별 화면 조합
├─ widgets/      # 여러 페이지에서 쓰는 큰 UI 블록
├─ entities/     # 게시글 등 도메인 타입과 데이터 접근
├─ shared/       # 반복 사용되는 유틸과 상수
└─ content/      # MDX 게시글과 콘텐츠 데이터
```

- 새 계층은 실제 책임이 생길 때만 추가합니다.
- 한 페이지에서만 쓰는 코드는 해당 페이지에 둡니다.
- 공통화보다 변경 범위를 작게 유지하는 것을 우선합니다.

## 콘텐츠 모델

MDX frontmatter의 최소 필드:

```yaml
title: string
description: string
publishedAt: YYYY-MM-DD
updatedAt: YYYY-MM-DD # 선택
tags: string[]
draft: boolean
image: string # 선택
```

- URL은 파일명 기반의 안정적인 slug를 사용합니다.
- 초안은 프로덕션 목록과 sitemap에서 제외합니다.
- frontmatter 검증 실패는 빌드에서 발견되어야 합니다.
- 콘텐츠 본문은 데이터베이스에 중복 저장하지 않습니다.

## 렌더링 원칙

- 게시글 목록과 상세는 서버 컴포넌트를 기본으로 합니다.
- 브라우저 상태나 사용자 이벤트가 필요할 때만 클라이언트 컴포넌트를 사용합니다.
- 이미지에는 대체 텍스트와 크기를 제공합니다.
- 코드 블록은 가로 스크롤과 복사 가능한 텍스트를 유지합니다.
- 모바일 너비에서 고정 사이드바와 가로 넘침을 만들지 않습니다.

## 데이터와 상태

- MDX 콘텐츠에는 TanStack Query를 사용하지 않습니다.
- 서버 API 상태가 생길 때만 TanStack Query를 사용합니다.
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
