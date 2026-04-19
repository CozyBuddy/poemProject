// GET /api/themes
// 🔁 DB 연동 시: 상수로 유지하거나 themes 테이블에서 조회

import { themes } from '../utils/store';
export default defineEventHandler(() => themes);
