// ============================================================
// 서버 인메모리 스토어 (DB 연동 전까지 사용)
// ============================================================
// 🔁 DB 연동 시: 이 파일을 prisma/drizzle/supabase 클라이언트로 교체
//    예) export const db = new PrismaClient()
//    각 api 핸들러는 이 모듈 대신 실제 DB 모듈을 import
// ============================================================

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
  body?: string;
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

export const poems: Poem[] = [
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

export const tags = [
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

export const themes = [
  { key: 'melancholy', ko: '멜랑콜리', en: 'Melancholy' },
  { key: 'urban', ko: '도시의 밤', en: 'Urban Night' },
  { key: 'warm', ko: '따뜻한 오후', en: 'Warm Afternoon' },
  { key: 'sea', ko: '바다와 편지', en: 'Sea Letters' },
  { key: 'quiet', ko: '고요', en: 'Quiet' },
  { key: 'experimental', ko: '실험', en: 'Experimental' },
];

export const comments: Comment[] = [
  { id: 'c1', poemId: 'p1', author: '유선', authorHandle: '@yuseon', text: '마지막 두 줄 오래 머물렀어요.', createdAt: '2026-04-12T18:00:00Z' },
  { id: 'c2', poemId: 'p1', author: 'Rina', authorHandle: '@rina', text: 'the last two lines stay with me.', createdAt: '2026-04-13T09:20:00Z' },
];

export const currentUser: User = {
  id: 'u1',
  name: '김하루',
  handle: '@haru',
  bio: '느린 문장을 모읍니다. Collecting slow sentences.',
  posts: 24,
  followers: 312,
  following: 118,
};
