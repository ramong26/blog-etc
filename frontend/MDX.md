# 콘텐츠 작성 방법

화면에 해당하는 폴더에 `.mdx` 파일을 추가합니다.

| 콘텐츠 | 저장 위치 | 상세 주소 |
| --- | --- | --- |
| Posts | `page/posts/content/` | `/posts/<파일 이름>` |
| Notes | `page/notes/content/` | `/notes/<파일 이름>` |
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
