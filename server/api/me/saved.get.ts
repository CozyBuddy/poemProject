// GET /api/me/saved — 저장한 시
// 🔁 DB 연동 시: join saves × poems

import { poems } from '../../utils/store';
export default defineEventHandler(() => poems.filter((p) => p.saved));
