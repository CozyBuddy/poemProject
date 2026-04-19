// GET /api/poems/:id/comments — 댓글 목록
//
// 🔁 DB 연동 시:
//   return db.comment.findMany({ where: { poemId: id }, orderBy: { createdAt: 'asc' } })

import { comments } from '../../../utils/store';

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');
  return comments.filter((c) => c.poemId === id);
});
