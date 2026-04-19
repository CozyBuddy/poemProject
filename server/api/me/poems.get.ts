// GET /api/me/poems — 내가 쓴 시
// 🔁 DB 연동 시: db.poem.findMany({ where: { authorId: user.id } })

import { poems, currentUser } from '../../utils/store';
export default defineEventHandler(() =>
  poems.filter((p) => p.authorHandle === currentUser.handle)
);
