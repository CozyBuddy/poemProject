// ============================================================
// API 클라이언트 래퍼
// ============================================================
// 모든 서버 호출은 이 파일을 통해. 현재는 주석 처리된 상태.
//
// 🔁 실제 API 연동 방법:
//   1) composables/useData.ts 의 USE_MOCK = false 로 변경
//   2) 또는 pages/*.vue 안에서 useMockPoems() → useApiPoems() 로 교체
// ============================================================

import type { Poem, Comment, User } from '~/composables/useData';

export const useApi = () => {
  // ---------- POEMS ----------
  const listPoems = (params?: { theme?: string; tag?: string; sort?: 'latest' | 'likes'; limit?: number; offset?: number }) =>
    $fetch<{ items: Poem[]; total: number }>('/api/poems', { params });

  const getPoem = (id: string) => $fetch<Poem>(`/api/poems/${id}`);

  const createPoem = (body: {
    title: string;
    titleEn?: string;
    lines: string[];
    tags?: string[];
    theme?: string;
  }) => $fetch<Poem>('/api/poems', { method: 'POST', body });

  const likePoem = (id: string) =>
    $fetch<{ id: string; likes: number; liked: boolean }>(`/api/poems/${id}/like`, { method: 'POST' });

  const savePoem = (id: string) =>
    $fetch<{ id: string; saved: boolean }>(`/api/poems/${id}/save`, { method: 'POST' });

  // ---------- COMMENTS ----------
  const listComments = (poemId: string) => $fetch<Comment[]>(`/api/poems/${poemId}/comments`);
  const addComment = (poemId: string, text: string) =>
    $fetch<Comment>(`/api/poems/${poemId}/comments`, { method: 'POST', body: { text } });

  // ---------- TAXONOMY ----------
  const listTags = () => $fetch<{ key: string; en: string; count: number }[]>('/api/tags');
  const listThemes = () => $fetch<{ key: string; ko: string; en: string }[]>('/api/themes');

  // ---------- ME ----------
  const getMe = () => $fetch<User>('/api/me');
  const myPoems = () => $fetch<Poem[]>('/api/me/poems');
  const mySaved = () => $fetch<Poem[]>('/api/me/saved');

  return {
    listPoems, getPoem, createPoem, likePoem, savePoem,
    listComments, addComment,
    listTags, listThemes,
    getMe, myPoems, mySaved,
  };
};
