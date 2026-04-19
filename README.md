# 시작성 · Sijakseong (Nuxt 3)

느린 문장들의 공동체 — 시를 쓰고 카드로 읽는 커뮤니티.

## 시작하기

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 프로덕션 빌드
```

Node 18+ 권장.

## 폴더 구조

```
nuxt-app/
├── app.vue                         # 루트 (팔레트 data-attr 주입)
├── nuxt.config.ts                  # Nuxt + Google Fonts
├── tailwind.config.ts              # 폰트 토큰
├── assets/css/main.css             # Tailwind + CSS 변수
├── layouts/default.vue             # 공용 헤더/푸터
├── pages/
│   ├── index.vue                   # 피드
│   ├── write.vue                   # 집중 모드 에디터
│   ├── explore.vue                 # 탐색
│   ├── profile.vue                 # 프로필
│   └── poem/[id].vue               # 시 상세
├── components/
│   ├── Icon.vue
│   ├── Pill.vue
│   └── PoemCard.vue
├── composables/
│   ├── useData.ts                  # 🟡 목/실제 API 분기 (USE_MOCK)
│   └── useApi.ts                   # 🔵 실제 API 클라이언트 래퍼
└── server/
    ├── utils/store.ts              # 인메모리 목 DB
    └── api/
        ├── poems.get.ts            # GET /api/poems
        ├── poems.post.ts           # POST /api/poems (발행)
        ├── poems/[id].get.ts       # GET /api/poems/:id
        ├── poems/[id]/like.post.ts
        ├── poems/[id]/save.post.ts
        ├── poems/[id]/comments.get.ts
        ├── poems/[id]/comments.post.ts
        ├── tags.get.ts
        ├── themes.get.ts
        ├── me.get.ts
        ├── me/poems.get.ts
        └── me/saved.get.ts
```

## 🔌 DB 연동 방법 (목 → 실제)

현재 상태는 **목 데이터 모드**. 모든 페이지는 `composables/useData.ts`의 함수를 통해 데이터를 읽고, 실제 API 호출부는 주석 처리되어 있습니다.

### 1단계: DB 선택 및 스키마

`server/utils/store.ts`를 참고해서 테이블을 만드세요:
- `poems` — id, title, titleEn, authorId, date, lines(JSON), tags(JSON), theme, likes, comments
- `comments` — id, poemId, authorId, text, createdAt
- `users` — id, name, handle, bio
- `likes` / `saves` — (poemId, userId) 조인 테이블

추천 스택: **Prisma + PostgreSQL**, **Drizzle + Supabase**, 혹은 **Supabase 클라이언트 단독**.

### 2단계: `server/utils/store.ts` 를 DB 클라이언트로 교체

```ts
// server/utils/db.ts (신규)
import { PrismaClient } from '@prisma/client';
export const db = new PrismaClient();
```

### 3단계: `server/api/*.ts` 핸들러 내부 교체

각 파일 상단의 `// 🔁 DB 연동 시:` 주석을 참고해서 `poems` 배열 접근 부분을 `db.poem.findMany(...)` 등으로 바꾸세요.

예 — `server/api/poems.get.ts`:
```ts
const rows = await db.poem.findMany({
  where: q.theme ? { theme: String(q.theme) } : {},
  take: Number(q.limit ?? 50),
  skip: Number(q.offset ?? 0),
  orderBy: q.sort === 'likes' ? { likes: 'desc' } : { createdAt: 'desc' },
});
return { items: rows, total: await db.poem.count() };
```

### 4단계: 프론트 플래그 전환 — **파일 한 줄만 수정**

`composables/useData.ts`:
```ts
export const USE_MOCK = false;  // ← true → false
```

그리고 같은 파일의 `useFeedPoems`, `usePoem`, `usePoemComments`, `useTags`, `useThemes`, `useMe`, `likePoem`, `savePoem`, `addComment`, `publishPoem` 각 함수 내부에서 `// 🔁 실제 API:` 주석을 해제하면 끝.

필요 시 `composables/useApi.ts`의 완전한 래퍼를 직접 써도 됩니다.

### 5단계: 인증 (선택)

- `@sidebase/nuxt-auth` 또는 Supabase `useSupabaseUser()` 사용
- `server/api/*.ts` 안에 `const user = await requireAuth(event)` 헬퍼 추가

## 🎨 팔레트 전환

`app.vue`의 `palette` state를 `'light' | 'dark' | 'sepia'`로 교체하면 CSS 변수가 바뀝니다 (`assets/css/main.css`).
헤더에 토글 버튼을 추가하시면 됩니다.

## 📝 다음 단계

1. 실제 DB 연결 (위 4단계 참고)
2. 인증 (로그인/회원가입)
3. Markdown 저장 + IndexedDB 자동 저장
4. 이미지 업로드 (배경 카드용)
5. SEO — 각 시에 `useSeoMeta()` 설정
