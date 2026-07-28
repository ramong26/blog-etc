# Backend

`blog-etc`의 선택적 상호작용 API입니다. 게시글 본문은 백엔드가 아니라 프론트엔드의 MDX를 원본으로 사용합니다.

## 현재 상태

- NestJS와 PostgreSQL 연결
- health API
- 기존 게시글 목록 조회 API

기존 게시글 API는 MDX 전환 후 유지 여부를 다시 판단합니다. 첫 공개 일정에는 백엔드 기능을 추가하지 않습니다.

## 이후 범위

1. 게시글 slug를 기준으로 한 상호작용 대상 식별
2. 익명 좋아요와 중복 방지
3. 요청 제한과 운영 로그
4. 인증, 신고, 스팸 차단, 관리 기능을 포함한 댓글

댓글은 관리 정책이 준비되기 전에는 공개하지 않습니다.

## 환경변수

```env
DATABASE_URL=
CORS_ORIGINS=http://localhost:3000
PORT=8000
```

실제 값은 `.env`에 두고 키 이름만 `.env.example`에 기록합니다.

## 스크립트

```bash
pnpm start:dev
pnpm build
pnpm lint
pnpm test
pnpm test:e2e
```

## 운영 전 필수 사항

- TypeORM `synchronize` 비활성화와 migration 도입
- 환경변수 검증
- 운영 CORS 제한
- 좋아요와 댓글 요청 제한
- 백업과 복구 절차 기록
