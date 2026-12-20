# 콘텐츠 작성 방법

## 검색과 글 구성

Posts, Notes, Projects는 같은 [메타데이터 함수](shared/lib/contentMetadata.ts)를 사용합니다. 기존 MDX의 제목과 설명을 그대로 사용하며 추가 필드는 필요 없습니다. 공개 주소가 정해지면 빌드 전에 서버 환경 변수 `SITE_URL`에 프로토콜을 포함한 사이트 원점을 설정합니다. 이 값으로 대표 주소와 로컬 공유 이미지의 절대 주소를 만듭니다. 미설정 시 대표 주소와 상대 경로 공유 이미지는 생략합니다. 루트는 /home으로 이동합니다.

사람과 AI가 글을 작성하거나 검토할 때 아래 순서로 확인합니다. 실제 적용 예시는 [첫 번째 글](page/posts/content/mdx-example.mdx)입니다. 짧은 노트에는 필요한 항목만 씁니다.

1. 독자가 묻는 질문을 정하고 제목에 대상을 명시합니다. `description`에는 해결할 문제와 범위를 한두 문장으로 씁니다. [게시글 라우트](app/%28main%29/posts/%5Bid%5D/page.tsx)가 제목과 설명을 검색 및 공유용 메타데이터에 반영합니다.
2. 첫 문단에서 답과 적용 조건을 먼저 밝힙니다. 화면에서 제목을 표시하므로 본문에 H1을 반복하지 않습니다.
3. 문제와 환경 → 재현·해결 단계 → 검증 결과와 한계 → 관련 글과 원문 순으로 전개합니다. 실제로 확인한 결과와 예상치를 구분합니다.
4. 초안은 `draft: true`로 둡니다. 공개 전에 링크, 비밀 정보, 코드 실행 조건과 근거를 확인하고 공개 의사가 확인된 글만 전환합니다.

### Ahrefs의 일곱 가지 관점을 적용하는 법

| 관점 | 검토 질문 |
| --- | --- |
| 주제 전문성 | 직접 수행한 실험과 관련 프로젝트 글로 근거를 보여 주는가? |
| 질문 분해 | 설치 조건, 사용법, 실패 원인처럼 함께 묻는 질문을 한 글에서 찾을 수 있는가? |
| 문단 구성 | 소제목 아래만 읽어도 대상과 결론을 알 수 있는가? |
| 사용자 행동 | 독자가 예제를 실행하고 결과를 확인하거나 다음 글로 이동할 수 있는가? |
| 의미 검색 | 약어와 정식 명칭을 처음에 설명했는가? |
| 결과 변동 | 여러 질문과 기간으로 노출을 확인하고 단일 결과를 일반화하지 않았는가? |
| 개인화 | 초보자와 숙련자, 운영체제별로 달라지는 조건을 구분했는가? |

### 참고 자료

- [Ahrefs 원문](https://ahrefs.com/blog/everything-old-in-seo-is-new-again/)에서 일곱 개념의 배경과 예시를 읽습니다. [GeekNews 한국어 소개](https://news.hada.io/topic?id=39278)도 참고할 수 있습니다.
- [Google AI 검색 가이드](https://developers.google.com/search/docs/appearance/ai-features?hl=ko)에서 색인과 노출 조건을 확인합니다. 특정 문서 형식으로 인용이 보장되지는 않습니다.
- [Next.js generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)에서 페이지별 제목과 설명 동작을 확인합니다.

## 파일과 작성 형식

화면에 해당하는 폴더에 `.mdx` 파일을 추가합니다.

| 콘텐츠   | 저장 위치                | 상세 주소               |
| -------- | ------------------------ | ----------------------- |
| Posts    | `page/posts/content/`    | `/posts/<파일 이름>`    |
| Notes    | `page/notes/content/`    | `/notes/<파일 이름>`    |
| Projects | `page/projects/content/` | `/projects/<파일 이름>` |

콘텐츠를 처음 추가할 때 해당 화면의 `content/` 폴더를 만듭니다. 파일 이름에서 `.mdx`를 뺀 값이 상세 주소에 사용됩니다. `draft: true`는 공개 목록과 상세에서 제외합니다. MDX는 저장소에 추가한 신뢰할 수 있는 파일만 사용합니다.

```mdx
---
title: 글 제목
description: 짧은 설명
date: 2026-12-01
tags: [React, TypeScript]
category: frontend
draft: false
---

본문을 작성합니다.
```

Posts의 `category`는 `frontend`, `backend`, `experiments`, `etc` 중 하나를 사용합니다. 기존 글처럼 분야가 비어 있거나 등록된 값과 맞지 않으면 ETC에 표시합니다. `tags`에는 글에서 다루는 기술이나 세부 주제를 적습니다. Notes와 Projects에는 분야 입력이 필요 없습니다.

Posts와 Projects에는 선택적으로 `image`에 대표 이미지 경로를 지정할 수 있습니다. `frontend/public/`에 저장한 이미지의 `/images/example.png` 같은 경로 또는 `https://`나 `http://` URL을 사용합니다. Projects는 아래 선택 필드도 지원합니다.

```yaml
image: /images/project.png
github: https://github.com/example/project
website: https://example.com
period: 2026.07.25 – 2026.08.09
projectType: 개인 프로젝트
role: 기획 · 디자인 · 프론트엔드 개발
```

`github`과 `website`는 `http://` 또는 `https://` URL을 사용합니다. 선택 필드를 생략하면 해당 정보는 표시하지 않습니다.
