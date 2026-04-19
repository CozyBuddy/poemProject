<template>
  <main class="max-w-[1240px] mx-auto px-6 lg:px-10 py-14">
    <div class="mb-12">
      <div class="text-[11px] tracking-[0.3em] uppercase mb-3" :style="{ color: 'var(--muted)' }">Explore · 탐색</div>
      <h1 class="font-serif text-[52px] leading-[1.05] tracking-tight" :style="{ color: 'var(--fg)' }">
        오늘의 <em class="italic">테마</em>를 고르세요.
      </h1>
    </div>

    <div class="flex flex-wrap gap-2 mb-12">
      <button
        class="px-4 h-9 rounded-full border text-[13px]"
        :class="theme === 'all' ? '' : 'opacity-70'"
        :style="{
          borderColor: 'var(--fg)',
          backgroundColor: theme === 'all' ? 'var(--fg)' : 'transparent',
          color: theme === 'all' ? 'var(--bg)' : 'var(--fg)',
        }"
        @click="theme = 'all'"
      >
        전체
      </button>
      <button
        v-for="t in themes"
        :key="t.key"
        class="px-4 h-9 rounded-full border text-[13px] transition"
        :style="{
          borderColor: 'var(--border)',
          backgroundColor: theme === t.key ? 'var(--fg)' : 'transparent',
          color: theme === t.key ? 'var(--bg)' : 'var(--fg)',
        }"
        @click="theme = t.key"
      >
        {{ t.ko }} <span class="opacity-60 ml-1 italic text-[11px]">{{ t.en }}</span>
      </button>
    </div>

    <div class="grid lg:grid-cols-[260px_1fr] gap-16">
      <aside>
        <div class="text-[11px] tracking-[0.3em] uppercase mb-4" :style="{ color: 'var(--muted)' }">Tags</div>
        <div class="space-y-2">
          <div v-for="t in tags" :key="t.key" class="flex items-baseline justify-between text-[14px]">
            <button class="font-serif hover:underline" :style="{ color: 'var(--fg)' }">
              #{{ t.key }} <span class="italic text-[11px]" :style="{ color: 'var(--muted)' }">{{ t.en }}</span>
            </button>
            <span class="text-[11px] num-display" :style="{ color: 'var(--muted)' }">{{ t.count }}</span>
          </div>
        </div>
      </aside>

      <div class="space-y-3">
        <NuxtLink
          v-for="(p, i) in byTheme"
          :key="p.id"
          :to="`/poem/${p.id}`"
          class="w-full border p-6 flex items-baseline justify-between gap-6 text-left hover:bg-[color:var(--surface)] transition"
          :style="{ borderColor: 'var(--border)' }"
        >
          <div>
            <div class="text-[11px] tracking-[0.2em] uppercase mb-1" :style="{ color: 'var(--muted)' }">
              № {{ (i + 1).toString().padStart(2, '0') }}
            </div>
            <h3 class="font-serif text-[22px]" :style="{ color: 'var(--fg)' }">{{ p.title }}</h3>
            <div class="text-[12px] mt-1" :style="{ color: 'var(--muted)' }">{{ p.author }} · {{ p.date }}</div>
          </div>
          <div class="shrink-0 text-right">
            <div class="text-[11px]" :style="{ color: 'var(--muted)' }">{{ p.likes }} 공감</div>
            <div class="flex gap-1 justify-end mt-1">
              <Pill v-for="t in p.tags.slice(0, 2)" :key="t">#{{ t }}</Pill>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const theme = ref('all');

// 🔁 태그/테마/시 로드 — 목 모드
const { data: tags } = await useTags();
const { data: themes } = await useThemes();
const { data: allPoems } = await useFeedPoems();

const byTheme = computed(() =>
  theme.value === 'all'
    ? (allPoems.value ?? [])
    : (allPoems.value ?? []).filter((p: any) => p.theme === theme.value)
);
</script>
