// POST /api/poems/:id/comments — 댓글 작성
// Body: { text: string }
//
// 🔁 DB 연동 시:
//   const user = await requireAuth(event)
//   return db.comment.create({ data: { poemId: id, authorId: user.id, text } })

import { comments, poems, currentUser, type Comment } from '../../../utils/store';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const body = await readBody(event);
  if (!body?.text) throw createError({ statusCode: 400, statusMessage: '내용이 필요합니다.' });
  const poem = poems.find((p) => p.id === id);
  if (!poem) throw createError({ statusCode: 404 });

  const c: Comment = {
    id: 'c' + (comments.length + 1),
    poemId: id!,
    author: currentUser.name,
    authorHandle: currentUser.handle,
    text: body.text,
    createdAt: new Date().toISOString(),
  };
  comments.push(c);
  poem.comments += 1;
  return c;
});
