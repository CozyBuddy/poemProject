// GET /api/poems/:id — 시 단건
//
// 🔁 DB 연동 시:
//   const poem = await db.poem.findUnique({ where: { id } })
//   if (!poem) throw createError({ statusCode: 404 })

import { poems } from '../../utils/store';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  const poem = poems.find((p) => p.id === id);
  if (!poem) throw createError({ statusCode: 404, statusMessage: '시를 찾을 수 없습니다.' });
  return poem;
});
