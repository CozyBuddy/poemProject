// POST /api/poems — 시 발행
// Body: { title, titleEn?, lines: string[], tags: string[], theme? }
//
// 🔁 DB 연동 시:
//   const user = await requireAuth(event)
//   const poem = await db.poem.create({ data: { ...body, authorId: user.id } })
//   return poem

import { poems, currentUser, type Poem } from '../utils/store';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  if (!body?.title || !Array.isArray(body?.lines)) {
    throw createError({ statusCode: 400, statusMessage: '제목과 본문이 필요합니다.' });
  }

  const poem: Poem = {
    id: 'p' + (poems.length + 1),
    title: body.title,
    titleEn: body.titleEn ?? '',
    author: currentUser.name,
    authorHandle: currentUser.handle,
    date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    readMin: Math.max(1, Math.ceil(body.lines.join(' ').length / 300)),
    tags: body.tags ?? [],
    theme: body.theme ?? 'quiet',
    likes: 0,
    comments: 0,
    saved: false,
    lines: body.lines,
  };
  poems.unshift(poem);
  return poem;
});
