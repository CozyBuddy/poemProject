// GET /api/poems  — 시 목록
// Query: ?theme=urban&tag=밤&sort=latest&limit=20&offset=0
//
// 🔁 DB 연동 시:
//   import { db } from '~~/server/utils/db'
//   const rows = await db.poem.findMany({ where, take, skip, orderBy })
//   return { items: rows, total }

import { poems } from '../utils/store';

export default defineEventHandler((event) => {
  const q = getQuery(event);
  let items = [...poems];

  if (q.theme && q.theme !== 'all') items = items.filter((p) => p.theme === q.theme);
  if (q.tag) items = items.filter((p) => p.tags.includes(String(q.tag)));
  if (q.author) items = items.filter((p) => p.authorHandle === q.author);

  if (q.sort === 'likes') items.sort((a, b) => b.likes - a.likes);
  else items.sort((a, b) => b.date.localeCompare(a.date));

  const total = items.length;
  const offset = Number(q.offset ?? 0);
  const limit = Number(q.limit ?? 50);
  items = items.slice(offset, offset + limit);

  return { items, total };
});
