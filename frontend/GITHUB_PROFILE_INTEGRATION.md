# GitHub 기능별 담당 영역 및 아키텍처

## 1. 결론

### 1.1 GitHub 연동 댓글 작성

**결론: NestJS 백엔드 담당**

다른 사용자가 GitHub 계정으로 로그인하고 사이트 안에서 댓글을 작성하려면 GitHub OAuth, 사용자별 토큰, 서버 세션, 쓰기 권한 검증이 필요하다.

관련 공식 문서:

- [GitHub OAuth App 사용자 인증](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps)
- [GitHub OAuth App 보안 모범 사례](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/best-practices-for-creating-an-oauth-app)
- [NestJS 인증](https://docs.nestjs.com/security/authentication)

### 1.2 내 GitHub 프로필 조회

**결론: 프론트엔드의 Next.js 서버 담당**

프로필을 읽어서 보여주기만 하고 수정·삭제하지 않으므로 별도 NestJS API를 만들 필요가 없다. 단, 브라우저가 아니라 Next.js 서버 컴포넌트에서 GitHub API를 호출한다.

관련 공식 문서:

- [GitHub GraphQL User 스키마](https://docs.github.com/en/graphql/reference/users)
- [GitHub GraphQL 인증과 호출 방법](https://docs.github.com/en/graphql/guides/using-graphql-clients)
- [Next.js 서버 컴포넌트 데이터 가져오기](https://nextjs.org/docs/app/getting-started/fetching-data)

### 1.3 홈 히어로 GitHub 잔디

**결론: 프론트엔드의 Next.js 서버 담당**

홈 히어로 한 곳에서 최근 1년 잔디를 보여주고 하루 단위로 갱신하면 되므로 Next.js ISR과 서버 캐시만으로 충분하다.

관련 공식 문서:

- [GitHub ContributionCalendar 스키마](https://docs.github.com/en/graphql/reference/users#contributioncalendar)
- [Next.js ISR](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- [Next.js fetch 재검증 옵션](https://nextjs.org/docs/app/api-reference/functions/fetch)

## 2. 각 결론에 대한 근거

### 2.1 GitHub 연동 댓글을 NestJS에서 처리하는 이유

#### 요구되는 서버 기능

다른 사용자가 자신의 GitHub 계정으로 댓글을 작성하려면 다음 흐름이 필요하다.

```text
사용자
  ↓ GitHub 로그인
Next.js 댓글 UI
  ↓ OAuth 요청
NestJS
  ↓ GitHub authorization code 교환
GitHub OAuth API
  ↓ 사용자별 access token
NestJS 세션
  ↓ 댓글 작성 요청
GitHub Discussion 또는 Issue
```

GitHub OAuth의 authorization code는 서버에서 client secret과 함께 access token으로 교환해야 한다. Client secret과 access token은 브라우저에 노출하면 안 된다.

- [GitHub OAuth Web Application Flow](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#web-application-flow)
- [GitHub API 자격증명 보안](https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure)

NestJS가 담당할 기능은 다음과 같다.

- OAuth 로그인 시작 및 callback 처리
- authorization code와 access token 교환
- GitHub 사용자 식별
- 서비스 세션 발급 및 검증
- 사용자별 GitHub 토큰 보호
- 댓글 작성 권한 검사
- CSRF 방어
- 요청 횟수 제한과 스팸 방지
- 차단·신고·감사 로그
- 토큰 만료 및 재인증 처리
- GitHub API 댓글 작성 요청

NestJS의 Guard와 인증 계층을 사용해 댓글 API를 보호한다.

- [NestJS Guards](https://docs.nestjs.com/guards)
- [NestJS 세션](https://docs.nestjs.com/techniques/session)
- [NestJS Rate Limiting](https://docs.nestjs.com/security/rate-limiting)
- [NestJS CSRF 보호](https://docs.nestjs.com/security/csrf)

#### 댓글 저장 위치에 따른 API

GitHub Issue 댓글을 사용하면 REST API로 조회·작성할 수 있다.

- [GitHub Issue Comments REST API](https://docs.github.com/en/rest/issues/comments)

GitHub Discussions를 사용하면 GraphQL API로 Discussion과 댓글을 다룰 수 있다.

- [GitHub GraphQL Discussion 스키마](https://docs.github.com/en/graphql/reference/objects#discussion)
- [GitHub GraphQL AddDiscussionCommentInput](https://docs.github.com/en/graphql/reference/input-objects#adddiscussioncommentinput)

Issue와 Discussion 중 어느 방식을 사용할지는 실제 댓글 기능 설계 시 결정한다. 인증과 보안 책임이 NestJS에 있다는 결론은 동일하다.

#### 금지할 구조

블로그 운영자의 Personal Access Token 하나로 모든 방문자의 댓글을 대신 작성하지 않는다.

이 구조에는 다음 문제가 있다.

- 모든 댓글 작성자가 블로그 운영자로 표시된다.
- 방문자가 토큰 권한을 악용할 수 있다.
- 사용자별 차단과 감사가 어렵다.
- 토큰 하나가 노출되면 전체 댓글 권한이 위험해진다.

각 사용자가 자신의 GitHub 계정으로 인증하고 자신의 권한으로 댓글을 작성하도록 구성한다.

- [GitHub OAuth App 권한 범위](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps)
- [GitHub 최소 권한 원칙](https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure#use-the-minimum-permissions-necessary)

### 2.2 GitHub 프로필을 Next.js 서버에서 가져오는 이유

프로필은 다음과 같은 읽기 전용 데이터다.

- 사용자 이름
- 로그인 ID
- 프로필 이미지
- 소개
- GitHub 프로필 URL
- 공개 저장소·팔로워 등의 공개 통계

GitHub GraphQL `User` 타입에서 필요한 필드만 선택할 수 있다.

- [GitHub GraphQL User 필드](https://docs.github.com/en/graphql/reference/users)
- [GitHub GraphQL 쿼리 작성법](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql)

권장 데이터 흐름:

```text
GitHub GraphQL API
  ↓ GITHUB_TOKEN
Next.js Server Component
  ↓ 24시간 Data Cache
프로필 UI
```

Next.js 서버 컴포넌트에서 호출하면 다음 장점이 있다.

- GitHub 토큰이 브라우저에 노출되지 않는다.
- 클라이언트 JavaScript가 추가되지 않는다.
- Next.js `fetch` 캐시를 바로 사용할 수 있다.
- 정적 HTML 생성과 ISR을 적용할 수 있다.
- 여러 페이지에서 동일한 요청 캐시를 재사용할 수 있다.
- NestJS 프록시 API와 추가 네트워크 요청이 필요 없다.

관련 공식 문서:

- [Next.js 서버 컴포넌트](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js 서버 데이터 가져오기](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Next.js fetch 캐시](https://nextjs.org/docs/app/api-reference/functions/fetch)

여러 페이지에서 프로필을 사용하더라도 NestJS가 반드시 필요한 것은 아니다. 공통 조회 함수를 `entities/github-profile`에 두고 Next.js Data Cache를 공유하면 된다.

NestJS로 이전을 검토할 조건:

- 여러 GitHub 계정을 서비스 회원과 연결한다.
- 프로필 스냅샷을 DB에 장기간 저장한다.
- 여러 클라이언트가 동일한 프로필 API를 사용한다.
- GitHub 데이터와 자체 DB 데이터를 결합한다.
- 검색·집계·관리자 기능이 추가된다.

현재 요구사항에는 해당하지 않는다.

### 2.3 GitHub 잔디를 Next.js 서버에서 가져오는 이유

GitHub GraphQL은 `contributionsCollection.contributionCalendar`를 통해 최근 기여 달력을 제공한다.

가져올 필드:

```graphql
contributionsCollection {
  contributionCalendar {
    totalContributions
    weeks {
      contributionDays {
        date
        weekday
        contributionCount
        contributionLevel
        color
      }
    }
  }
}
```

필드의 공식 정의:

- [GitHub ContributionsCollection](https://docs.github.com/en/graphql/reference/users#contributionscollection)
- [GitHub ContributionCalendar](https://docs.github.com/en/graphql/reference/users#contributioncalendar)
- [GitHub ContributionCalendarDay](https://docs.github.com/en/graphql/reference/users#contributioncalendarday)
- [GitHub ContributionLevel](https://docs.github.com/en/graphql/reference/enums#contributionlevel)

권장 데이터 흐름:

```text
GitHub GraphQL API
  ↓ 프로필과 동일한 GraphQL 요청
Next.js Data Cache
  ↓ revalidate: 86400
HomePage 히어로
```

NestJS가 필요 없는 이유:

- 홈 히어로 한 곳에서만 사용한다.
- 사용자가 잔디 데이터를 수정하거나 삭제하지 않는다.
- 하루 한 번 정도만 갱신하면 된다.
- DB 저장이나 장기 통계가 필요 없다.
- 프로필과 잔디를 GraphQL 요청 하나로 가져올 수 있다.
- Next.js가 정적 결과와 마지막 정상 캐시를 제공할 수 있다.

Next.js ISR은 정확히 매일 자정에 실행되는 예약 작업이 아니다. 24시간이 지난 뒤 들어온 다음 요청에서 기존 캐시를 제공하면서 백그라운드로 새 결과를 생성한다.

- [Next.js ISR 동작 방식](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- [Next.js `next.revalidate`](https://nextjs.org/docs/app/api-reference/functions/fetch#optionsnextrevalidate)

GitHub 원본 색상은 각 날짜의 `color`를 그대로 사용한다. 로컬에서 기여 횟수를 다시 5단계로 계산하지 않는다.

비공개 기여를 포함하려면 GitHub 프로필에서 익명 기여 공개를 활성화해야 한다. 비공개 저장소 이름이나 상세 활동은 노출되지 않는다.

- [GitHub 비공개 기여 표시 설정](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements)
- [GitHub 프로필 기여 기준](https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference)

NestJS로 이전을 검토할 조건:

- 여러 사용자의 잔디를 제공한다.
- 여러 해의 데이터를 DB에 저장한다.
- 일·주·월·연도 통계를 자체 계산한다.
- GitHub 웹훅이나 스케줄러로 데이터를 수집한다.
- GitHub 장애 중에도 자체 저장 데이터를 제공해야 한다.

## 3. 전체 파일 구조 및 아키텍처

### 현재 요구사항 기준 구조

```text
frontend/
├─ app/
│  └─ (main)/
│     └─ home/
│        └─ page.tsx
├─ entities/
│  └─ github-profile/
│     ├─ api/
│     │  └─ github-profile-api.ts
│     ├─ model/
│     │  └─ github-profile.types.ts
│     └─ index.ts
├─ widgets/
│  └─ github-contribution-calendar/
│     ├─ ui/
│     │  └─ GitHubContributionCalendar.tsx
│     └─ index.ts
├─ page/
│  └─ home/
│     └─ ui/
│        └─ HomePage.tsx
├─ next.config.ts
└─ .env.local
```

각 계층의 책임:

- `entities/github-profile/api`: GitHub GraphQL 서버 요청
- `entities/github-profile/model`: GraphQL 응답 및 UI 데이터 타입
- `widgets/github-contribution-calendar`: 잔디 그래프 표현
- `page/home`: 프로필과 잔디를 홈 히어로에 조합
- `app/(main)/home/page.tsx`: 하루 단위 ISR 설정
- `next.config.ts`: GitHub 프로필 이미지 호스트 허용
- `.env.local`: 서버 전용 GitHub 사용자명과 토큰

#### 프로필·잔디 요청 구조

```text
Home Route
  ↓
GitHub Profile Entity
  ↓ GraphQL 한 번
GitHub
  ↓
Profile + Contribution Calendar
  ↓
HomePage
  ├─ Profile UI
  └─ Contribution Calendar Widget
```

### 향후 GitHub 댓글 구조

```text
frontend/
└─ features/
   └─ github-comment/
      ├─ api/
      ├─ model/
      └─ ui/

backend/src/
└─ github-auth/
   ├─ controllers/
   │  ├─ github-auth.controller.ts
   │  └─ github-comment.controller.ts
   ├─ services/
   │  ├─ github-oauth.service.ts
   │  └─ github-comment.service.ts
   ├─ guards/
   │  └─ github-session.guard.ts
   ├─ dtos/
   └─ github-auth.module.ts
```

역할 구분:

```text
Next.js
  ├─ GitHub 로그인·로그아웃 UI
  ├─ 댓글 입력 폼
  ├─ 댓글 목록
  └─ NestJS API 호출

NestJS
  ├─ OAuth callback
  ├─ GitHub 토큰 교환
  ├─ 사용자 세션
  ├─ 쓰기 권한 검증
  ├─ 스팸·요청 제한
  └─ GitHub 댓글 API 호출
```

## 4. 추가 정보

### 필요한 환경변수

프로필과 잔디용 Next.js 서버 환경변수:

```dotenv
GITHUB_USERNAME=ramong26
GITHUB_TOKEN=
```

향후 댓글 OAuth용 NestJS 환경변수:

```dotenv
GITHUB_OAUTH_CLIENT_ID=
GITHUB_OAUTH_CLIENT_SECRET=
GITHUB_OAUTH_CALLBACK_URL=
SESSION_SECRET=
```

보안 기준:

- `GITHUB_TOKEN`에 `NEXT_PUBLIC_`을 붙이지 않는다.
- OAuth client secret과 사용자 토큰은 NestJS에만 저장한다.
- 실제 토큰을 Git, Markdown, 로그에 기록하지 않는다.
- 토큰에는 만료일과 최소 권한을 설정한다.

관련 공식 문서:

- [GitHub Personal Access Token 관리](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
- [GitHub 토큰 보안](https://docs.github.com/en/rest/authentication/keeping-your-api-credentials-secure)
- [Next.js 환경변수](https://nextjs.org/docs/app/guides/environment-variables)

### 추가 라이브러리

프로필과 잔디에는 추가 GraphQL 라이브러리를 설치하지 않는다.

- Next.js 내장 `fetch`로 GitHub GraphQL API 호출
- Next.js Data Cache와 ISR 사용
- `next/image`로 프로필 이미지 표시
- 최소 TypeScript 타입 직접 정의

Apollo Client, urql, TanStack Query는 하루 단위 서버 데이터에 필요하지 않다.

댓글 OAuth는 실제 구현 시 NestJS 인증 방식에 맞춰 Passport 또는 세션 관련 패키지를 검토한다.

- [NestJS Passport](https://docs.nestjs.com/recipes/passport)
- [NestJS 세션](https://docs.nestjs.com/techniques/session)

### 문서 및 작업 범위

- 이 문서는 담당 영역과 향후 구현 방향을 결정하기 위한 아키텍처 문서다.
- 실제 프로필·잔디·댓글 코드는 이 문서 추가 작업에 포함하지 않는다.
- 실제 환경변수와 토큰은 이 문서에 기록하지 않는다.
- 프로필과 잔디는 Next.js 서버 담당으로 확정한다.
- 다른 사용자의 GitHub 연동 댓글 작성은 NestJS 담당으로 확정한다.
- 댓글 저장 대상으로 GitHub Issue와 Discussion 중 무엇을 사용할지는 댓글 구현 단계에서 별도로 결정한다.

RULE_CHECK
