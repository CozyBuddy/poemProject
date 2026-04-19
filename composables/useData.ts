// ============================================================
// 데이터 레이어 — 목(mock) ↔ 실제 API 전환
// ============================================================
// 기본값: 목 데이터 (USE_MOCK = true)
// DB 연동 후: USE_MOCK = false 로 바꾸거나, 각 페이지에서 useApi() 직접 호출
// ============================================================

export const USE_MOCK = true;

export interface Poem {
  id: string;
  title: string;
  titleEn: string;
  author: string;
  authorHandle: string;
  date: string;
  readMin: number;
  tags: string[];
  theme: string;
  likes: number;
  comments: number;
  saved: boolean;
  lines: string[];
}

export interface Comment {
  id: string;
  poemId: string;
  author: string;
  authorHandle: string;
  text: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  handle: string;
  bio: string;
  posts: number;
  followers: number;
  following: number;
}

// ============================================================
// 목 데이터 (DB 연동 후 삭제 가능)
// ============================================================

export const MOCK_POEMS: Poem[] = [
  { id: 'p1', title: '우산을 접는 저녁', titleEn: 'Folding the Umbrella', author: '서하늘', authorHandle: '@seohaneul', date: '2026.04.12', readMin: 1, tags: ['저녁', '비', '고요'], theme: 'melancholy', likes: 214, comments: 18, saved: false,
    lines: ['비가 그치고 나는 아직', '손잡이에 남은 물방울을 센다.', '하나, 둘, 셋—', '저녁이 지붕 위에서', '조용히 접힌다.'] },
  { id: 'p2', title: 'midnight stationery', titleEn: '자정의 문구점', author: '이도현', authorHandle: '@dohyun', date: '2026.04.11', readMin: 2, tags: ['밤', '도시', 'english'], theme: 'urban', likes: 512, comments: 44, saved: true,
    lines: ['I buy blue envelopes', 'from a sleepless shop,', 'address them to a season', "that hasn't answered yet.", '', '파란 봉투를 샀다.', '아직 답이 없는 계절에게.'] },
  { id: 'p3', title: '귤을 까는 법', titleEn: 'How to Peel a Tangerine', author: '민지우', authorHandle: '@jiu.min', date: '2026.04.10', readMin: 1, tags: ['겨울', '가족', '일상'], theme: 'warm', likes: 88, comments: 7, saved: false,
    lines: ['엄마는 귤을 여섯 조각으로 나누고', '나는 다섯 조각을 먹는다.', '남은 한 조각이', '겨울 내내 식탁 위에서', '오래, 아주 오래 빛난다.'] },
  { id: 'p4', title: '서울역 4번 출구', titleEn: 'Seoul Station Exit 4', author: '한겨울', authorHandle: '@winter.han', date: '2026.04.09', readMin: 2, tags: ['도시', '이별', '새벽'], theme: 'urban', likes: 1023, comments: 112, saved: true,
    lines: ['너는 4번 출구로,', '나는 계단 밑에 남았다.', '전광판이 다음 열차를 알릴 때', '나는 아무 데도', '가지 않기로 한다.'] },
  { id: 'p5', title: 'to the tide', titleEn: '조수에게', author: '박유월', authorHandle: '@yuwol', date: '2026.04.08', readMin: 1, tags: ['바다', '편지', 'english'], theme: 'sea', likes: 340, comments: 25, saved: false,
    lines: ['if you return,', 'return with your small names—', '돌아올 거라면', '작은 이름들과 함께 돌아와요.'] },
  { id: 'p6', title: '유리창 위의 이름', titleEn: 'Names on Glass', author: '조하린', authorHandle: '@harin', date: '2026.04.07', readMin: 1, tags: ['겨울', '기억'], theme: 'quiet', likes: 176, comments: 14, saved: false,
    lines: ['입김으로 쓰고', '손끝으로 지운', '어떤 이름.', '오늘은 그게', '계절의 모든 것.'] },
  { id: 'p7', title: '택배 상자 안의 별', titleEn: 'A Star in the Parcel', author: '강세오', authorHandle: '@seo.kang', date: '2026.04.06', readMin: 1, tags: ['일상', '유머', '밤'], theme: 'warm', likes: 67, comments: 9, saved: false,
    lines: ['테이프를 뜯었더니', '별 하나가 굴러 나왔다.', '주문한 적 없는데', '반품하기엔 너무 밝다.'] },
  { id: 'p8', title: '오후 세 시의 빨래', titleEn: '3 PM Laundry', author: '윤채운', authorHandle: '@chaewoon', date: '2026.04.05', readMin: 1, tags: ['낮', '일상', '고요'], theme: 'warm', likes: 221, comments: 16, saved: true,
    lines: ['바람이', '빨래의 이름을 하나씩 부를 때', '나는 햇빛이', '내 어깨에 내려앉는 것을', '그대로 두었다.'] },
  { id: 'p9', title: 'draft №7', titleEn: '초고 №7', author: '정서은', authorHandle: '@seoeun', date: '2026.04.04', readMin: 1, tags: ['초고', 'english', '실험'], theme: 'experimental', likes: 48, comments: 3, saved: false,
    lines: ['delete / delete / keep', '지우고, 지우고, 남긴다.', '시는 결국', '남겨둔 것의 이름.'] },
];

export const MOCK_TAGS = [
  { key: '저녁', en: 'evening', count: 214 },
  { key: '밤', en: 'night', count: 412 },
  { key: '새벽', en: 'dawn', count: 98 },
  { key: '비', en: 'rain', count: 187 },
  { key: '바다', en: 'sea', count: 132 },
  { key: '겨울', en: 'winter', count: 276 },
  { key: '도시', en: 'city', count: 301 },
  { key: '가족', en: 'family', count: 67 },
  { key: '이별', en: 'farewell', count: 234 },
  { key: '일상', en: 'daily', count: 520 },
  { key: '고요', en: 'quiet', count: 143 },
  { key: 'english', en: 'english', count: 89 },
];

export const MOCK_THEMES = [
  { key: 'melancholy', ko: '멜랑콜리', en: 'Melancholy' },
  { key: 'urban', ko: '도시의 밤', en: 'Urban Night' },
  { key: 'warm', ko: '따뜻한 오후', en: 'Warm Afternoon' },
  { key: 'sea', ko: '바다와 편지', en: 'Sea Letters' },
  { key: 'quiet', ko: '고요', en: 'Quiet' },
  { key: 'experimental', ko: '실험', en: 'Experimental' },
];

export const MOCK_USER: User = {
  id: 'u1',
  name: '김하루',
  handle: '@haru',
  bio: '느린 문장을 모읍니다. Collecting slow sentences.',
  posts: 24,
  followers: 312,
  following: 118,
};

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', poemId: 'p1', author: '유선', authorHandle: '@yuseon', text: '마지막 두 줄 오래 머물렀어요.', createdAt: '2시간 전' },
  { id: 'c2', poemId: 'p1', author: 'Rina', authorHandle: '@rina', text: 'the last two lines stay with me.', createdAt: '어제' },
];

// 하위호환용 alias (기존 컴포넌트 import 유지)
export const POEMS = MOCK_POEMS;
export const TAGS = MOCK_TAGS;
export const THEMES = MOCK_THEMES;
export const CURRENT_USER = MOCK_USER;

export const shortNum = (n: number) =>
  n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);

// ============================================================
// 데이터 훅 — 목/실제 API 자동 분기
// ============================================================
//
// 사용 예:
//   const { data: poems } = await useFeedPoems()
//   const { data: poem } = await usePoem(id)
//
// 내부적으로 USE_MOCK 플래그를 보고 분기합니다.
// ============================================================

export const useFeedPoems = async (params?: { theme?: string; tag?: string; sort?: 'latest' | 'likes' }) => {
  if (USE_MOCK) {
    let items = [...MOCK_POEMS];
    if (params?.theme && params.theme !== 'all') items = items.filter((p) => p.theme === params.theme);
    if (params?.tag) items = items.filter((p) => p.tags.includes(params.tag!));
    if (params?.sort === 'likes') items.sort((a, b) => b.likes - a.likes);
    return { data: ref(items), pending: ref(false), error: ref(null), refresh: async () => {} };
  }
  // 🔁 실제 API: 주석 해제
  // return await useFetch<{ items: Poem[]; total: number }>('/api/poems', { params }) as any;
  return { data: ref([] as Poem[]), pending: ref(false), error: ref(null), refresh: async () => {} };
};

export const usePoem = async (id: string) => {
  if (USE_MOCK) {
    const poem = MOCK_POEMS.find((p) => p.id === id) ?? MOCK_POEMS[0];
    return { data: ref(poem), pending: ref(false), error: ref(null) };
  }
  // 🔁 실제 API: 주석 해제
  // return await useFetch<Poem>(`/api/poems/${id}`) as any;
  return { data: ref(null as Poem | null), pending: ref(false), error: ref(null) };
};

export const usePoemComments = async (poemId: string) => {
  if (USE_MOCK) {
    return { data: ref(MOCK_COMMENTS.filter((c) => c.poemId === poemId)), pending: ref(false), error: ref(null) };
  }
  // 🔁 실제 API: 주석 해제
  // return await useFetch<Comment[]>(`/api/poems/${poemId}/comments`) as any;
  return { data: ref([] as Comment[]), pending: ref(false), error: ref(null) };
};

export const useTags = async () => {
  if (USE_MOCK) return { data: ref(MOCK_TAGS) };
  // return await useFetch('/api/tags') as any;
  return { data: ref(MOCK_TAGS) };
};

export const useThemes = async () => {
  if (USE_MOCK) return { data: ref(MOCK_THEMES) };
  // return await useFetch('/api/themes') as any;
  return { data: ref(MOCK_THEMES) };
};

export const useMe = async () => {
  if (USE_MOCK) return { data: ref(MOCK_USER) };
  // return await useFetch<User>('/api/me') as any;
  return { data: ref(MOCK_USER) };
};

// ============================================================
// 액션 (좋아요 / 저장 / 댓글 / 발행)
// ============================================================

export const likePoem = async (id: string): Promise<void> => {
  if (USE_MOCK) return; // 목 모드에서는 클라이언트 state만 토글
  // 🔁 실제 API:
  // await $fetch(`/api/poems/${id}/like`, { method: 'POST' });
};

export const savePoem = async (id: string): Promise<void> => {
  if (USE_MOCK) return;
  // 🔁 실제 API:
  // await $fetch(`/api/poems/${id}/save`, { method: 'POST' });
};

export const addComment = async (poemId: string, text: string): Promise<Comment> => {
  const c: Comment = {
    id: 'c' + Date.now(),
    poemId,
    author: MOCK_USER.name,
    authorHandle: MOCK_USER.handle,
    text,
    createdAt: '방금',
  };
  if (USE_MOCK) {
    MOCK_COMMENTS.push(c);
    return c;
  }
  // 🔁 실제 API:
  // return await $fetch<Comment>(`/api/poems/${poemId}/comments`, { method: 'POST', body: { text } });
  return c;
};

export const publishPoem = async (body: { title: string; titleEn?: string; lines: string[]; tags?: string[]; theme?: string }): Promise<Poem> => {
  const poem: Poem = {
    id: 'p' + Date.now(),
    title: body.title,
    titleEn: body.titleEn ?? '',
    author: MOCK_USER.name,
    authorHandle: MOCK_USER.handle,
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    readMin: Math.max(1, Math.ceil(body.lines.join(' ').length / 300)),
    tags: body.tags ?? [],
    theme: body.theme ?? 'quiet',
    likes: 0,
    comments: 0,
    saved: false,
    lines: body.lines,
  };
  if (USE_MOCK) {
    MOCK_POEMS.unshift(poem);
    return poem;
  }
  // 🔁 실제 API:
  // return await $fetch<Poem>('/api/poems', { method: 'POST', body });
  return poem;
};

// ============================================================
// 클라이언트 측 좋아요/저장 토글 state (세션 내에서만 유지)
// ============================================================

export const usePoemState = () => {
  const likes = useState<Record<string, boolean>>('likes', () => ({}));
  const saves = useState<Record<string, boolean>>('saves', () => ({}));
  const toggleLike = async (id: string) => {
    likes.value = { ...likes.value, [id]: !likes.value[id] };
    await likePoem(id);
  };
  const toggleSave = async (id: string) => {
    saves.value = { ...saves.value, [id]: !saves.value[id] };
    await savePoem(id);
  };
  return { likes, saves, toggleLike, toggleSave };
};
