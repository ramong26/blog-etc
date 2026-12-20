# 프론트엔드 에이전트 지침

이 문서는 `frontend/` 하위 작업에 적용합니다.

## 읽기 순서

1. [루트 AGENTS.md](../AGENTS.md)에서 저장소 공통 규칙을 확인합니다.
2. [ARCHITECTURE.md](ARCHITECTURE.md)에서 라우트, 화면 소유 위치와 데이터 진입점을 찾습니다. 관련 코드와 실제 사용처를 확인한 뒤 남은 범위 결정만 사용자에게 묻습니다.
3. 아래 표에서 작업에 해당하는 문서를 확인합니다.

| 문서 | 확인할 내용 |
| --- | --- |
| [프로젝트 README](../README.md) | 블로그의 목표와 공개 범위 |
| [프론트엔드 README](README.md) | Next.js 실행, 빌드와 GitHub 환경 변수 |
| [DESIGN.md](DESIGN.md) | 색상, 타이포그래피, 간격을 포함한 디자인 기준 |
| [MDX 작성 안내](MDX.md) | 페이지별 원본 위치, 파일 이름, frontmatter와 Posts 분야. 글 작성·수정 전 [검색과 글 구성](MDX.md#검색과-글-구성) 확인 |
| [RULES.md](RULES.md) | 브랜치, 커밋, 리뷰와 병합 규칙 |
| [PR 템플릿](../.github/PULL_REQUEST_TEMPLATE.md) | PR 설명에 넣을 항목 |

## 폴더별 책임

| 경로 | 책임 |
| --- | --- |
| [app/](app/) | Next.js App Router 진입점, 레이아웃, Provider, 서버 데이터 전달 |
| [page/home/](page/home/) | 홈 화면, 최근 콘텐츠 목록과 섹션 설정, GitHub 모델과 조회 |
| [page/posts/](page/posts/) | Posts 목록·필터·상세, 분야 설정과 값 변환, 글 원본 |
| [page/notes/](page/notes/) | Notes 목록·상세와 노트 원본 |
| [page/projects/](page/projects/) | Projects 목록·상세와 프로젝트 원본 |
| [widgets/](widgets/) | 헤더, 푸터, 페이지 폭을 담당하는 레이아웃 블록 |
| [shared/](shared/) | 실제로 여러 화면이 쓰는 UI, MDX 처리, 아이콘, 스타일과 유틸리티 |
| [shared/ui/](shared/ui/) | 공용 컴포넌트와 공개 진입점 `index.ts`, 서버에서 쓰는 MDX 본문 |

## 변경 규칙

- `page/<이름>/`을 기능 단위로 사용합니다. 화면의 컴포넌트는 `ui/`, 타입과 데이터는 `model/`, 화면 전용 훅과 상수는 필요할 때 `hooks/`와 `constants/`에 둡니다.
- 페이지 안에서는 같은 페이지 파일과 `shared/`를 사용합니다. 여러 페이지가 함께 쓰게 된 코드는 호출부를 확인한 뒤 `shared/`로 옮깁니다.
- `page/<이름>/index.ts`는 `ui/`의 대표 화면 컴포넌트 하나를 공개합니다. 상세 라우트는 같은 페이지의 상세 컴포넌트 파일을 직접 가져옵니다. 모델·타입·훅·상수도 쓰는 곳에서 실제 파일을 직접 가져옵니다.
- 각 페이지가 자신의 목록, 상세, 필터와 MDX 원본을 소유합니다. 여러 페이지가 쓰는 MDX 파일 조회와 렌더링은 `shared/`의 해당 파일을 직접 가져옵니다.
- [shared/ui/index.ts](shared/ui/index.ts)는 클라이언트에서도 쓸 수 있는 공용 UI의 공개 진입점입니다. 서버 전용 [MdxBody.tsx](shared/ui/MdxBody.tsx)는 상세 화면에서 직접 가져옵니다.
- 구조를 정할 때는 이 문서와 [ARCHITECTURE.md](ARCHITECTURE.md)에 기록된 현재 레포의 배치를 기준으로 삼습니다. 스킬의 폴더 예시는 실제 책임을 확인하는 데 사용합니다.
- 서버 컴포넌트를 기본으로 두고, 브라우저 상태와 이벤트를 처리하는 파일에만 `'use client'`를 붙입니다. 서버·클라이언트 사이에는 직렬화할 수 있는 props를 전달합니다.
- GitHub 토큰은 서버 환경에 둡니다. 조회와 응답 검증은 `page/home/model/`에 둡니다.
- 컴포넌트 props와 페이지 params는 이름 있는 interface로 선언합니다. 화면 전용 상태는 해당 화면에 두고, 여러 화면이 실제로 공유하는 클라이언트 상태에만 Zustand를 사용합니다.
- 기본 UI는 기존 `shared/ui` 또는 shadcn/ui부터 확인합니다. 아이콘은 기존 아이콘과 프로젝트에 설치된 라이브러리를 우선 확인합니다.
- 컴포넌트 스타일은 `className`에 Tailwind CSS 유틸리티를 쓰는 것을 기본으로 합니다. 레이아웃, 여백, 타이포그래피, 색상, 반응형 스타일과 `hover:`, `focus-visible:`, `data-*` 상태는 기존 토큰과 유틸리티를 우선 사용합니다.
- CSS 모듈은 커스텀 `@keyframes`이나 외부 라이브러리가 계산한 값에 의존하는 애니메이션처럼 유틸리티로 읽기 쉽게 표현하기 어려운 규칙에 한해 사용합니다. 같은 컴포넌트에서도 일상적인 스타일은 `className`에 둡니다.
- 글자 크기는 `font.css`의 `text-12`처럼 크기가 드러나는 토큰을 사용하고, 해당 토큰에 정의된 행간과 자간을 우선합니다. 비슷한 크기는 기존 토큰을 재사용하고 차이가 약 3px 이상일 때 필요한 토큰을 추가합니다.

## 작업 종료 전 확인

- 루트에서 `pnpm --filter blog-etc lint`와 `pnpm --filter blog-etc build`를 실행합니다. 빌드에는 타입 검사도 포함됩니다.
- 변경된 라우트의 목록, 상세, 빈 상태, 오류를 확인합니다. 화면 상호작용을 바꿨다면 키보드와 좁은 화면에서도 확인합니다.
- 이동한 파일의 호출부와 문서 링크를 확인합니다. 새 문서는 이 파일의 읽기 순서 표에 연결합니다.
