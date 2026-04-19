// GET /api/tags
// 🔁 DB 연동 시: SELECT tag, COUNT(*) FROM poem_tags GROUP BY tag

import { tags } from '../utils/store';
export default defineEventHandler(() => tags);
