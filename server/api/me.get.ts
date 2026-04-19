// GET /api/me — 현재 유저
// 🔁 DB 연동 시: const user = await requireAuth(event); return user

import { currentUser } from '../utils/store';
export default defineEventHandler(() => currentUser);
