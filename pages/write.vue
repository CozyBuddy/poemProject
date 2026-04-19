<template>
  <main class="relative min-h-[calc(100vh-64px)] flex flex-col">
    <div class="sticky top-16 z-20 border-b" :style="{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }">
      <div
        class="max-w-[780px] mx-auto px-6 h-12 flex items-center justify-between text-[12px]"
        :style="{ color: 'var(--muted)' }"
      >
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="inline-flex items-center gap-1.5 hover:opacity-80">
            <Icon name="arrow-left" className="w-3.5 h-3.5" /> 닫기
          </NuxtLink>
          <span>· 자동 저장 중</span>
        </div>
        <div class="flex items-center gap-4 num-display">
          <span>{{ lineCount }}행</span>
          <span>{{ wordCount }} 단어</span>
          <button
            class="px-3 py-1 border rounded-full disabled:opacity-40"
            :style="{ borderColor: 'var(--fg)', color: 'var(--fg)' }"
            :disabled="!title || !body"
            @click="publish"
          >
            발행하기 →
          </button>
        </div>
      </div>
    </div>

    <div class="flex-1 flex items-start justify-center py-20 px-6">
      <div class="w-full max-w-[680px]">
        <input
          v-model="title"
          placeholder="제목 / Title"
          class="font-serif w-full bg-transparent text-[48px] leading-tight outline-none mb-10 placeholder:opacity-30"
          :style="{ color: 'var(--fg)' }"
        />
        <textarea
          v-model="body"
          placeholder="한 줄씩, 천천히 써 주세요.&#10;Write one slow line at a time."
          rows="18"
          class="font-serif w-full bg-transparent text-[20px] leading-[1.8] outline-none resize-none placeholder:opacity-30"
          :style="{ color: 'var(--fg)' }"
        />

        <div class="h-px my-10" :style="{ backgroundColor: 'var(--border)' }" />

        <div class="flex items-center justify-between text-[12px]" :style="{ color: 'var(--muted)' }">
          <div class="flex items-center gap-4">
            <span>태그 추가</span>
            <Pill>#저녁</Pill>
            <Pill>#비</Pill>
            <button class="inline-flex items-center gap-1">
              <Icon name="plus" className="w-3 h-3" /> 더하기
            </button>
          </div>
          <div>공개 · 누구나 볼 수 있어요</div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const title = ref('');
const body = ref('');
const router = useRouter();

const wordCount = computed(() =>
  body.value.trim() ? body.value.trim().split(/\s+/).length : 0
);
const lineCount = computed(() => body.value.split('\n').filter((l) => l.trim()).length);

const publish = async () => {
  // 🔁 발행 — 목 모드: MOCK_POEMS에 unshift / API 모드: POST /api/poems
  const poem = await publishPoem({
    title: title.value,
    lines: body.value.split('\n'),
    tags: [],
    theme: 'quiet',
  });
  router.push(`/poem/${poem.id}`);
};
</script>
