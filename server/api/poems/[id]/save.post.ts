// POST /api/poems/:id/save — 북마크 토글
//
// 🔁 DB 연동 시:
//   const user = await requireAuth(event)
//   toggle row in `saves` table (poem_id, user_id)

import { poems } from '../../../utils/store';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  const poem = poems.find((p) => p.id === id);
  if (!poem) throw createError({ statusCode: 404 });
  poem.saved = !poem.saved;
  return { id: poem.id, saved: poem.saved };
});
