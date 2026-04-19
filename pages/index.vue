<template>
  <main class="max-w-[1240px] mx-auto px-6 lg:px-10 pt-12 pb-20">
    <!-- Hero -->
    <section class="mb-16 grid lg:grid-cols-[1fr_260px] gap-8 items-end">
      <div class="min-w-0">
        <div class="text-[11px] tracking-[0.3em] uppercase mb-4" :style="{ color: 'var(--muted)' }">
          This week · 2026년 4월 3주차
        </div>
        <h1
          class="font-serif text-[38px] md:text-[52px] lg:text-[64px] leading-[1.08] tracking-tight"
          :style="{ color: 'var(--fg)', wordBreak: 'keep-all' }"
        >
          작게 쓰고, <em class="italic">오래 읽는</em><br />
          느린 <em class="italic">문장들의</em> 저녁.
        </h1>
        <p class="mt-8 text-[15px] max-w-xl leading-relaxed" :style="{ color: 'var(--muted)' }">
          시작성은 시를 쓰고 감상하는 조용한 커뮤니티입니다.<br />
          한 편의 시가 지나가도록, 한 번의 저녁을 함께 보냅니다.
        </p>
      </div>
      <div class="hidden lg:block">
        <div class="border px-6 py-5" :style="{ borderColor: 'var(--border)' }">
          <div class="text-[11px] tracking-[0.3em] uppercase mb-3" :style="{ color: 'var(--muted)' }">Editor's pick</div>
          <div class="font-serif italic text-2xl leading-snug mb-1" :style="{ color: 'var(--fg)' }">『우산을 접는 저녁』</div>
          <div class="text-[12px]" :style="{ color: 'var(--muted)' }">서하늘 · 1분 감상</div>
        </div>
      </div>
    </section>

    <!-- Filter row -->
    <div class="flex items-center justify-between mb-10 flex-wrap gap-4">
      <div class="flex items-center gap-6 text-[13px]">
        <button
          v-for="f in filters"
          :key="f"
          class="pb-1 border-b-2 transition"
          :class="filter === f ? '' : 'border-transparent opacity-60 hover:opacity-100'"
          :style="{ borderColor: filter === f ? 'var(--fg)' : 'transparent', color: 'var(--fg)' }"
          @click="filter = f"
        >
          {{ f }}
        </button>
      </div>
      <div class="flex items-center gap-3 text-[12px]" :style="{ color: 'var(--muted)' }">
        <button @click="sort = 'latest'" :class="sort === 'latest' ? 'underline underline-offset-4' : ''">최신순</button>
        <span>·</span>
        <button @click="sort = 'likes'" :class="sort === 'likes' ? 'underline underline-offset-4' : ''">공감순</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
      <PoemCard v-for="(p, i) in poems" :key="p.id" :poem="p" :featured="i === 0" />
    </div>
  </main>
</template>

<script setup lang="ts">
const filter = ref('전체');
const sort = ref<'latest' | 'likes'>('latest');
const filters = ['전체', '오늘', '이번 주', '팔로잉', '영문'];

// 🔁 데이터 로딩 — 현재 목 모드 (composables/useData.ts의 USE_MOCK = true)
// DB 연동 후에는 USE_MOCK = false 로 바꾸면 이 호출이 자동으로 실제 API를 때립니다.
const { data: poems } = await useFeedPoems({ sort: sort.value });

// 필터/정렬 변경 시 재조회가 필요하면:
// watch([filter, sort], async () => {
//   const res = await useFeedPoems({ sort: sort.value });
//   poems.value = res.data.value as any;
// });
</script>
