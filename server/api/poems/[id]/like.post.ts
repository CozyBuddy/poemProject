// POST /api/poems/:id/like — 공감 토글
//
// 🔁 DB 연동 시:
//   const user = await requireAuth(event)
//   toggle row in `likes` table (poem_id, user_id)
//   update poem.likes counter (or compute via COUNT)

import { poems } from '../../../utils/store';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  const poem = poems.find((p) => p.id === id);
  if (!poem) throw createError({ statusCode: 404 });
  const body: any = {};
  // 데모: 단순 증가. 실제로는 토글 상태 반환
  poem.likes += 1;
  return { id: poem.id, likes: poem.likes, liked: true };
});
