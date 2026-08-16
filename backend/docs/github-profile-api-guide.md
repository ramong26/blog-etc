# GitHub 프로필·기여 캘린더 API 구현 가이드

## 1. 목표와 응답 원칙

프론트엔드는 백엔드의 다음 API 하나만 호출한다.

```http
GET /github/profile
```

백엔드는 이 요청을 받으면 서로 독립적인 GitHub 외부 API 두 개를 호출한다.

1. GitHub REST API로 공개 프로필을 조회한다.
2. GitHub GraphQL API로 기여 캘린더(잔디)를 조회한다.

두 외부 요청은 서로 의존하지 않는다. 프로필 조회가 실패해도 기여 캘린더가 성공하면 기여 캘린더를 반환하고, 기여 캘린더가 실패해도 프로필이 성공하면 프로필을 반환한다. 둘 중 하나라도 성공하면 백엔드 API는 `200 OK`를 반환한다. 두 요청이 모두 실패했을 때만 백엔드 API를 실패로 처리한다.

```text
프론트엔드
  ↓ GET /github/profile
GithubController
  ↓ GithubService.getProfile()
  ├─ GitHub REST API: 공개 프로필
  └─ GitHub GraphQL API: 기여 캘린더
       ↓ 두 결과를 각각 판정
부분 성공을 허용한 하나의 응답
```

프로필과 기여 캘린더를 GraphQL 한 번으로 합치지 않는 이유는 두 데이터의 성공과 실패를 독립적으로 처리하기 위해서다. 외부 요청 하나가 실패해도 다른 결과까지 버리지 않는 것이 이 API의 핵심 요구사항이다.

## 2. 현재 백엔드 구조를 기준으로 한 수정 대상

현재 NestJS의 기능 모듈 구조를 유지하고 다음 파일 범위에서 구현한다.

```text
backend/
├─ .env.example
├─ src/
│  ├─ app.module.ts
│  └─ github/
│     ├─ github.module.ts
│     ├─ controllers/
│     │  └─ github.controller.ts
│     ├─ interfaces/
│     │  └─ github-profile.interface.ts
│     └─ services/
│        ├─ github.service.ts
│        └─ github.service.spec.ts
└─ test/
   └─ app.e2e-spec.ts
```

추가 GraphQL 클라이언트나 Axios는 설치하지 않는다. 현재 Node.js 런타임의 내장 `fetch`, 기존 `@nestjs/config`, Jest만 사용하면 된다.

> 공식 문서: [Node.js 전역 `fetch`와 `AbortSignal.timeout`](https://nodejs.org/api/globals.html#fetch)

## 3. NestJS 기초: Controller, Service, Module, Decorator, DI

코드를 작성하기 전에 각 클래스가 왜 필요한지 먼저 이해해야 한다.

### 3.1 `@`로 시작하는 Decorator란 무엇인가

`@Controller()`, `@Get()`, `@Injectable()`, `@Module()`처럼 `@`로 시작하는 문법을 데코레이터라고 한다. 데코레이터는 클래스나 메서드에 NestJS가 읽을 수 있는 설명 정보인 메타데이터를 붙인다.

예를 들어 일반 TypeScript 클래스만 작성하면 NestJS는 그 클래스가 HTTP 요청을 받는 클래스인지 알 수 없다. `@Controller('github')`를 붙이면 NestJS가 이 클래스를 `/github` 경로를 담당하는 컨트롤러로 인식한다.

```ts
@Controller('github')
export class GithubController {}
```

> 공식 문서: [NestJS Controllers와 데코레이터 기반 라우팅](https://docs.nestjs.com/controllers)

### 3.2 Controller가 필요한 이유

Controller는 외부에서 들어오는 HTTP 요청의 입구다. URL과 HTTP 메서드를 Service 메서드에 연결한다.

```ts
@Controller('github')
export class GithubController {
    constructor(private readonly githubService: GithubService) {}

    @Get('profile')
    getProfile() {
        return this.githubService.getProfile();
    }
}
```

경로는 두 데코레이터를 합쳐서 결정된다.

```text
@Controller('github') + @Get('profile')
= GET /github/profile
```

Controller에는 GitHub URL, 토큰, `fetch`, 응답 변환 로직을 넣지 않는다. Controller는 요청을 받고 Service에 일을 맡긴 뒤 결과를 반환하는 역할만 담당한다. 이렇게 해야 외부 API 호출 로직을 HTTP 처리와 분리해서 단위 테스트할 수 있다.

> 공식 문서: [NestJS Controllers](https://docs.nestjs.com/controllers)

### 3.3 Service와 `@Injectable()`이 필요한 이유

Service는 실제 작업을 담당한다. 이 기능에서는 환경 변수 읽기, GitHub API 호출, 외부 응답 검증, 결과 합치기와 오류 판단이 Service의 책임이다.

```ts
@Injectable()
export class GithubService {}
```

`@Injectable()`은 이 클래스를 NestJS의 DI 컨테이너가 생성하고 관리할 수 있는 provider로 표시한다.

> 공식 문서: [NestJS Providers](https://docs.nestjs.com/providers)

### 3.4 DI와 constructor 주입이란 무엇인가

DI는 Dependency Injection, 즉 의존성 주입이다. 클래스가 필요한 객체를 직접 `new`로 만들지 않고 NestJS가 생성해서 전달하는 방식이다.

```ts
constructor(private readonly githubService: GithubService) {}
```

위 코드는 다음 두 가지를 동시에 수행한다.

1. `GithubController`가 `GithubService`를 필요로 한다고 NestJS에 알린다.
2. 전달받은 서비스를 `this.githubService` 필드에 저장한다.

따라서 다음처럼 직접 생성하지 않는다.

```ts
// 사용하지 않는 방식
const githubService = new GithubService(...);
```

`GithubService`에서 `ConfigService`를 받을 때도 같은 원리다.

```ts
constructor(private readonly configService: ConfigService) {}
```

클래스 타입으로 주입하는 현재 구조에서는 별도의 `@Inject()`가 필요하지 않다. 문자열이나 `Symbol` 같은 사용자 정의 토큰으로 provider를 등록할 때 `@Inject(TOKEN)`을 사용한다.

> 공식 문서: [NestJS Dependency Injection과 Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers)

### 3.5 Module과 `@Module()`이 필요한 이유

Module은 서로 관련된 Controller와 Service를 NestJS에 등록하는 묶음이다.

```ts
@Module({
    controllers: [GithubController],
    providers: [GithubService],
})
export class GithubModule {}
```

- `controllers`: HTTP 요청을 받을 클래스
- `providers`: NestJS가 생성하고 주입할 Service 등의 클래스
- `imports`: 이 모듈이 사용할 다른 모듈
- `exports`: 다른 모듈에서도 사용할 provider

Controller나 Service 파일을 만들기만 해서는 NestJS가 사용하지 않는다. 해당 Module의 배열에 등록하고, 기능 Module을 루트 `AppModule`의 `imports`에 연결해야 한다.

> 공식 문서: [NestJS Modules](https://docs.nestjs.com/modules)

## 4. 코드 작성 1단계: 응답 계약과 외부 응답 타입 정의

먼저 `github-profile.interface.ts`에서 백엔드가 프론트엔드에 반환할 모양을 정한다. 부분 성공을 안정적으로 처리하기 위해 실패한 데이터는 필드 자체를 생략하지 않고 `null`로 반환한다. 그러면 프론트엔드는 필드 존재 여부가 아니라 값만 확인하면 된다.

```ts
export interface GithubProfile {
    username: string;
    name: string | null;
    avatarUrl: string;
    profileUrl: string;
    bio: string | null;
}

export interface GithubContributionDay {
    date: string;
    count: number;
    color: string;
}

export interface GithubContributionWeek {
    days: GithubContributionDay[];
}

export interface GithubContributions {
    totalContributions: number;
    weeks: GithubContributionWeek[];
}

export type GithubDataSource = 'profile' | 'contributions';

export interface GithubPartialError {
    source: GithubDataSource;
    code: 'NOT_FOUND' | 'UNAUTHORIZED' | 'RATE_LIMITED' | 'TIMEOUT' | 'UPSTREAM_ERROR';
    message: string;
}

export interface GithubProfileRes {
    profile: GithubProfile | null;
    contributions: GithubContributions | null;
    errors: GithubPartialError[];
}
```

두 API가 모두 성공한 응답은 다음과 같다.

```json
{
    "profile": {
        "username": "ramong26",
        "name": "사용자 이름",
        "avatarUrl": "https://avatars.githubusercontent.com/...",
        "profileUrl": "https://github.com/ramong26",
        "bio": "소개"
    },
    "contributions": {
        "totalContributions": 421,
        "weeks": [
            {
                "days": [
                    {
                        "date": "2026-08-10",
                        "count": 3,
                        "color": "#40c463"
                    }
                ]
            }
        ]
    },
    "errors": []
}
```

프로필만 성공한 부분 성공 응답은 다음과 같다.

```json
{
    "profile": {
        "username": "ramong26",
        "name": "사용자 이름",
        "avatarUrl": "https://avatars.githubusercontent.com/...",
        "profileUrl": "https://github.com/ramong26",
        "bio": null
    },
    "contributions": null,
    "errors": [
        {
            "source": "contributions",
            "code": "TIMEOUT",
            "message": "GitHub 기여 정보를 불러오지 못했습니다."
        }
    ]
}
```

`errors`에는 토큰, GitHub 원본 응답 전체, 내부 쿼리, 상세 네트워크 오류를 포함하지 않는다.

## 5. 코드 작성 2단계: GitHub 토큰 발급과 환경 변수 연결

### 5.1 필요한 환경 변수

필요한 값은 두 개다.

```env
GITHUB_USERNAME=
GITHUB_TOKEN=
```

- `GITHUB_USERNAME`: 조회할 GitHub 사용자명
- `GITHUB_TOKEN`: 백엔드가 GitHub API에 인증할 Personal Access Token

프로필 이미지와 프로필 URL은 REST API 응답에서 가져오므로 환경 변수로 관리하지 않는다.

`backend/.env.example`에는 키 이름만 기록한다.

```env
### github ###
GITHUB_USERNAME=
GITHUB_TOKEN=
```

로컬 실행용 `backend/.env`에는 실제 값을 기록한다.

```env
GITHUB_USERNAME=ramong26
GITHUB_TOKEN=github_pat_xxxxxxxxx
```

프론트엔드에는 `GITHUB_TOKEN`을 만들거나 전달하지 않는다. `NEXT_PUBLIC_GITHUB_TOKEN`처럼 공개 환경 변수 이름을 사용해서도 안 된다. GitHub 외부 API는 반드시 NestJS 백엔드에서 호출한다.

> 공식 문서: [NestJS 환경 변수와 `ConfigService`](https://docs.nestjs.com/techniques/configuration)

### 5.2 Fine-grained Personal Access Token 발급 순서

개인 블로그에서 본인 데이터를 읽는 용도라면 fine-grained personal access token을 우선 사용한다.

1. GitHub에 로그인한다.
2. 우측 상단 프로필 사진에서 `Settings`로 이동한다.
3. `Developer settings`를 선택한다.
4. `Personal access tokens`에서 `Fine-grained tokens`를 선택한다.
5. `Generate new token`을 선택한다.
6. 토큰 이름을 입력한다. 예: `blog-github-profile`.
7. 만료일을 설정한다. 무기한보다 갱신 가능한 만료일을 권장한다.
8. Resource owner는 자신의 계정을 선택한다.
9. 공개 프로필과 공개 기여만 조회한다면 불필요한 쓰기 권한을 추가하지 않는다.
10. 토큰을 생성한 직후 값을 복사해 `backend/.env`의 `GITHUB_TOKEN`에 저장한다.

GitHub GraphQL API는 인증이 필요하다. REST 사용자 공개 조회는 인증 없이도 가능하지만, 동일한 토큰으로 인증하면 더 높은 요청 제한을 사용할 수 있으므로 두 요청 모두 백엔드 토큰을 사용하는 편이 단순하다. 비공개 저장소의 기여 정보까지 의도적으로 노출하려는 경우에만 해당 저장소 읽기 권한을 추가하고, 공개 화면에 포함해도 되는 데이터인지 먼저 확인한다.

> 공식 문서: [GitHub fine-grained personal access token 생성](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token)
>
> 공식 문서: [GitHub GraphQL 인증과 요청 생성](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql)
>
> 공식 문서: [GitHub REST API 인증](https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api)

### 5.3 서버 시작 시 환경 변수 검증

환경 변수 누락을 첫 요청 때 발견하지 말고 서버 시작 단계에서 발견해야 한다. 추가 검증 패키지를 설치하지 않고 `ConfigModule.forRoot({ validate })`의 동기 검증 함수를 사용할 수 있다.

검증할 조건은 다음과 같다.

```text
GITHUB_USERNAME이 문자열인가
GITHUB_USERNAME.trim()이 빈 문자열이 아닌가
GITHUB_TOKEN이 문자열인가
GITHUB_TOKEN.trim()이 빈 문자열이 아닌가
```

검증 함수가 예외를 던지면 NestJS 부트스트랩이 중단되어 잘못 설정된 서버가 요청을 받지 않는다. 오류 메시지에는 토큰 값을 넣지 않는다.

> 공식 문서: [NestJS 환경 변수 검증](https://docs.nestjs.com/techniques/configuration#custom-validate-function)

## 6. 코드 작성 3단계: REST API로 공개 프로필 조회

`GithubService` 안에 프로필만 담당하는 비공개 메서드를 작성한다.

```ts
private async fetchProfile(
    username: string,
    token: string,
): Promise<GithubProfile> {
    // REST 요청, 상태 확인, 응답 검증, 변환
}
```

호출할 외부 API는 다음과 같다.

```http
GET https://api.github.com/users/{username}
```

요청 형태는 다음 흐름으로 작성한다.

```ts
const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2026-03-10',
    },
    signal: AbortSignal.timeout(5000),
});
```

`encodeURIComponent(username)`은 사용자명을 URL 경로에 안전하게 넣기 위해 사용한다. 응답에서 최소한 다음 필드를 확인한 뒤 변환한다.

| GitHub REST 필드 | 검증 타입        | 백엔드 응답 필드 |
| ---------------- | ---------------- | ---------------- |
| `login`          | `string`         | `username`       |
| `name`           | `string \| null` | `name`           |
| `avatar_url`     | `string`         | `avatarUrl`      |
| `html_url`       | `string`         | `profileUrl`     |
| `bio`            | `string \| null` | `bio`            |

외부 응답은 먼저 `unknown`으로 받고 실제 필드 타입을 검사한다. `as GithubRestUser`만 사용하면 런타임 검증이 되지 않는다.

> 공식 문서: [GitHub REST API - Get a user](https://docs.github.com/en/rest/users/users#get-a-user)
>
> 공식 문서: [Node.js `fetch`와 `AbortSignal.timeout`](https://nodejs.org/api/globals.html#class-abortsignal)

## 7. 코드 작성 4단계: GraphQL API로 기여 캘린더 조회

`GithubService` 안에 기여 캘린더만 담당하는 비공개 메서드를 작성한다.

```ts
private async fetchContributions(
    username: string,
    token: string,
): Promise<GithubContributions> {
    // GraphQL 요청, errors 확인, 응답 검증, 변환
}
```

GraphQL 쿼리는 프로필 필드를 중복 요청하지 않고 기여 데이터만 요청한다.

```graphql
query GetGithubContributions($username: String!) {
    user(login: $username) {
        contributionsCollection {
            contributionCalendar {
                totalContributions
                weeks {
                    contributionDays {
                        date
                        contributionCount
                        color
                    }
                }
            }
        }
    }
}
```

요청은 `POST https://api.github.com/graphql`로 보낸다.

```ts
const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        query,
        variables: { username },
    }),
    signal: AbortSignal.timeout(5000),
});
```

GraphQL은 HTTP `200`이어도 `errors` 배열을 반환할 수 있으므로 다음 순서로 확인한다.

1. `response.ok` 확인
2. JSON 파싱
3. `errors` 배열 존재 여부 확인
4. `data.user`가 `null`인지 확인
5. `totalContributions`, `weeks`, `contributionDays`와 각 날짜 필드의 실제 타입 확인
6. `contributionCount`를 프론트 응답의 `count`로 변환

> 공식 문서: [GitHub GraphQL 요청, 인증과 variables](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql)
>
> 공식 문서: [GitHub GraphQL Users Reference](https://docs.github.com/en/graphql/reference/users)

## 8. 코드 작성 5단계: 두 외부 요청 병렬 실행과 부분 성공 결합

공개 메서드 `getProfile()`에서 두 비공개 메서드를 동시에 실행한다.

```ts
async getProfile(): Promise<GithubProfileRes> {
    const username = this.configService.getOrThrow<string>('GITHUB_USERNAME');
    const token = this.configService.getOrThrow<string>('GITHUB_TOKEN');

    const [profileResult, contributionsResult] = await Promise.allSettled([
        this.fetchProfile(username, token),
        this.fetchContributions(username, token),
    ]);

    // 성공한 값과 실패 정보를 각각 분리해 응답 구성
}
```

`Promise.all()`은 하나가 실패하는 순간 전체가 실패한다. 이 요구사항에는 두 Promise가 성공 또는 실패로 끝날 때까지 각각의 결과를 보존하는 `Promise.allSettled()`가 맞다.

각 결과는 `status`로 판별한다.

```ts
const profile = profileResult.status === 'fulfilled' ? profileResult.value : null;
const contributions = contributionsResult.status === 'fulfilled' ? contributionsResult.value : null;
```

실패 결과는 클라이언트용 안전한 오류로 변환해 `errors`에 넣는다. `reason`을 그대로 반환하면 내부 오류나 GitHub 응답이 노출될 수 있으므로 금지한다.

```text
profile 성공 + contributions 성공 → 200, errors=[]
profile 성공 + contributions 실패 → 200, profile만 데이터, contributions=null
profile 실패 + contributions 성공 → 200, contributions만 데이터, profile=null
profile 실패 + contributions 실패 → 5xx 예외
```

> 참고 문서: [`Promise.allSettled()` 동작과 결과 구조](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

## 9. 코드 작성 6단계: 오류를 외부 API별로 분류

각 `fetchProfile()`과 `fetchContributions()`는 오류 원인을 구분해서 던져야 한다. `getProfile()`은 `Promise.allSettled()` 결과를 보고 한쪽 실패는 응답의 `errors`로 바꾸고, 양쪽 실패만 HTTP 예외로 바꾼다.

### 9.1 외부 API 단위 오류 분류

| 외부 API 상황                                | 내부 분류        | 한쪽만 실패했을 때 `errors[].code` |
| -------------------------------------------- | ---------------- | ---------------------------------- |
| 사용자를 찾을 수 없음                        | `NOT_FOUND`      | `NOT_FOUND`                        |
| 토큰 누락·만료·권한 부족                     | `UNAUTHORIZED`   | `UNAUTHORIZED`                     |
| `x-ratelimit-remaining`이 `0` 또는 제한 오류 | `RATE_LIMITED`   | `RATE_LIMITED`                     |
| 5초 타임아웃                                 | `TIMEOUT`        | `TIMEOUT`                          |
| 네트워크 실패, GitHub 5xx, 잘못된 JSON       | `UPSTREAM_ERROR` | `UPSTREAM_ERROR`                   |
| 필수 필드 타입 불일치                        | `UPSTREAM_ERROR` | `UPSTREAM_ERROR`                   |

`fetch`는 HTTP 4xx나 5xx만으로 Promise를 reject하지 않으므로 `response.ok`를 직접 확인한다. 타임아웃은 `AbortSignal.timeout(5000)`로 제한하고 일반 네트워크 실패와 구분한다.

GraphQL 기본 요청 제한은 HTTP `200`과 `errors`로 올 수 있으므로 HTTP 상태만 검사하면 안 된다. `x-ratelimit-remaining`, `retry-after`, GraphQL `errors`를 같이 확인한다.

> 공식 문서: [GitHub GraphQL 요청 제한과 응답 헤더](https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api)
>
> 공식 문서: [GitHub REST API 요청 제한](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

### 9.2 최종 백엔드 HTTP 상태

하나라도 성공하면 `200 OK`를 반환한다. 부분 실패 여부는 HTTP 상태가 아니라 `profile`, `contributions`, `errors`로 표현한다.

둘 다 실패하면 다음 우선순위로 하나의 HTTP 예외를 반환한다.

| 두 요청이 모두 실패한 상황 | 권장 NestJS 예외              | HTTP 상태 |
| -------------------------- | ----------------------------- | --------- |
| 요청 제한이 포함됨         | `ServiceUnavailableException` | `503`     |
| 두 요청이 모두 타임아웃    | `GatewayTimeoutException`     | `504`     |
| 그 외 외부 API 전체 실패   | `BadGatewayException`         | `502`     |

사용자명 자체가 잘못되어 두 API에서 모두 사용자를 찾지 못한 경우에는 `NotFoundException`으로 `404`를 반환한다.

한쪽이 실패했는데 다른 쪽이 성공한 경우에는 NestJS HTTP 예외를 바로 던지면 안 된다. 바로 던지면 성공한 데이터도 잃기 때문이다. 외부 API 메서드에서는 오류를 분류하고, 최종 HTTP 응답 여부는 `getProfile()`이 두 결과를 본 뒤 결정한다.

> 공식 문서: [NestJS 기본 HTTP 예외](https://docs.nestjs.com/exception-filters#built-in-http-exceptions)

## 10. 코드 작성 7단계: Controller로 `GET /github/profile` 노출

Controller는 다음 동작만 수행한다.

```ts
@Controller('github')
export class GithubController {
    constructor(private readonly githubService: GithubService) {}

    @Get('profile')
    getProfile(): Promise<GithubProfileRes> {
        return this.githubService.getProfile();
    }
}
```

여기서 `getProfile()`이 `async`가 아니어도 Service의 Promise를 그대로 반환할 수 있다. NestJS가 Promise 완료를 기다린 뒤 JSON 응답을 보낸다. Controller에서 다시 `try/catch`하거나 `response.json()`을 호출할 필요가 없다.

> 공식 문서: [NestJS Controllers와 비동기 응답](https://docs.nestjs.com/controllers#asynchronicity)

## 11. 코드 작성 8단계: Module과 AppModule 연결 확인

`GithubModule`에는 Controller와 Service가 각각 올바른 배열에 있어야 한다.

```ts
@Module({
    controllers: [GithubController],
    providers: [GithubService],
})
export class GithubModule {}
```

루트 `AppModule`은 `GithubModule`을 `imports`에 포함해야 한다. `ConfigModule`을 `isGlobal: true`로 설정하면 `GithubModule`에서 `ConfigModule`을 다시 import하지 않아도 `ConfigService`를 주입받을 수 있다.

> 공식 문서: [NestJS Modules](https://docs.nestjs.com/modules)
>
> 공식 문서: [NestJS 전역 ConfigModule](https://docs.nestjs.com/techniques/configuration#use-module-globally)

## 12. 코드 작성 9단계: 프론트엔드 연결

프론트엔드가 브라우저에서 다음 경로를 호출하도록 통일한다.

```ts
fetch('/api/github/profile');
```

현재 프론트엔드의 `next.config.ts`에는 rewrite가 필요하다. 개념적인 연결은 다음과 같다.

```text
브라우저 GET /api/github/profile
  ↓ Next.js rewrite
NestJS GET {API_BASE_URL}/github/profile
```

개발 환경 예시는 다음과 같다.

```env
# frontend/.env.local
API_BASE_URL=http://localhost:8000
```

`next.config.ts`의 rewrite는 서버에서 읽는 `API_BASE_URL`을 사용한다.

```ts
async rewrites() {
    return [
        {
            source: '/api/:path*',
            destination: `${process.env.API_BASE_URL}/:path*`,
        },
    ];
}
```

백엔드 주소는 브라우저에 공개할 필요가 없으므로 rewrite 설정에는 `NEXT_PUBLIC_`이 없는 `API_BASE_URL`을 우선 사용한다. 배포 환경에도 프론트엔드 서버가 접근할 수 있는 NestJS 주소를 `API_BASE_URL`로 등록한다.

rewrite를 사용하지 않고 브라우저가 `NEXT_PUBLIC_API_BASE_URL`로 백엔드를 직접 호출하는 방식도 가능하지만, 그 경우 브라우저 CORS와 운영 백엔드 URL 노출을 직접 관리해야 한다. 기존 `/api/...` 호출 패턴에는 rewrite가 더 일관적이다.

> 공식 문서: [Next.js rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites)

## 13. 코드 작성 10단계: 테스트와 검증 순서

### 13.1 Service 단위 테스트

실제 GitHub API를 호출하지 않고 `global.fetch`를 mock해서 다음 경우를 검증한다.

1. 두 API 모두 성공하면 두 데이터와 빈 `errors`를 반환한다.
2. REST 프로필만 성공하면 `profile`은 값, `contributions`는 `null`이다.
3. GraphQL 잔디만 성공하면 `profile`은 `null`, `contributions`는 값이다.
4. GraphQL HTTP 상태가 `200`이어도 `errors`가 있으면 실패로 분류한다.
5. `contributionCount`가 `count`로 변환된다.
6. 외부 응답의 필수 필드 타입이 틀리면 `UPSTREAM_ERROR`로 분류한다.
7. 두 요청이 모두 실패하면 적절한 NestJS HTTP 예외를 던진다.
8. 타임아웃과 요청 제한을 각각 구분한다.

`Promise.allSettled()` 때문에 두 요청의 `fetch` 호출 순서를 테스트가 암묵적으로 가정하지 않도록 URL을 기준으로 mock 응답을 구분한다.

> 공식 문서: [Jest Mock Functions](https://jestjs.io/docs/mock-functions)

### 13.2 Controller e2e 테스트

최소 e2e 테스트는 다음을 확인한다.

```text
GET /github/profile 요청
→ 404가 아닌 실제 Controller에 연결됨
→ Service 결과가 JSON으로 반환됨
```

e2e 테스트에서도 GitHub 외부 API를 실제 호출하지 않는다. 외부 API 상태에 따라 테스트가 불안정해지고 토큰이 필요한 테스트가 되기 때문이다.

> 공식 문서: [NestJS Testing](https://docs.nestjs.com/fundamentals/testing)

### 13.3 실행 확인 순서

```bash
pnpm --filter backend lint
pnpm --filter backend test
pnpm --filter backend test:e2e
pnpm --filter backend build
pnpm --filter backend start:dev
```

로컬 서버 실행 후 확인한다.

```http
GET http://localhost:8000/github/profile
```

그다음 프론트 rewrite를 설정하고 다음 경로를 확인한다.

```http
GET http://localhost:3000/api/github/profile
```

## 14. 구현 순서 요약

1. `github-profile.interface.ts`에 프로필, 기여, 부분 오류, 최종 응답 타입을 정의한다.
2. `.env.example`과 로컬 `.env`를 `GITHUB_USERNAME`, `GITHUB_TOKEN`으로 통일한다.
3. GitHub fine-grained personal access token을 발급하고 백엔드 `.env`에만 저장한다.
4. 서버 시작 시 두 환경 변수를 검증한다.
5. `GithubService.fetchProfile()`에 GitHub REST 사용자 조회를 구현한다.
6. `GithubService.fetchContributions()`에 GitHub GraphQL 기여 조회를 구현한다.
7. 두 외부 응답을 `unknown`에서 실제 타입 검사한 뒤 내부 응답으로 변환한다.
8. `GithubService.getProfile()`에서 `Promise.allSettled()`로 두 요청을 병렬 실행한다.
9. 한쪽 실패는 `errors`로 변환하고, 양쪽 실패만 NestJS HTTP 예외로 처리한다.
10. `GithubController`가 `GET /github/profile`을 Service에 연결하게 한다.
11. `GithubModule`과 `AppModule`의 등록 관계를 확인한다.
12. Service 단위 테스트와 Controller e2e 테스트를 작성한다.
13. 백엔드 직접 호출을 확인한다.
14. Next.js rewrite를 추가해 프론트의 `/api/github/profile`과 연결한다.

## 15. 현재 범위에서 제외할 항목

- Axios와 `@nestjs/axios`
- Apollo와 `@nestjs/graphql`
- 방문자 GitHub OAuth 로그인
- GitHub 응답 DB 저장
- 자동 재시도
- 캐시
- 임의 사용자명을 받는 공개 API
- 범용 외부 API 클라이언트 추상화

캐시는 실제 호출량이나 요청 제한 문제가 확인될 때 추가한다. 자동 재시도도 `retry-after` 처리와 운영 요구가 생기기 전에는 추가하지 않는다.
