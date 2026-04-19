<template>
  <main class="max-w-[1000px] mx-auto px-6 lg:px-10 py-16">
    <header v-if="user" class="flex items-end justify-between gap-8 flex-wrap mb-16">
      <div class="flex items-end gap-6">
        <div class="w-24 h-24 rounded-full border" :style="{ borderColor: 'var(--border)' }" />
        <div>
          <h1 class="font-serif text-[42px] leading-none" :style="{ color: 'var(--fg)' }">{{ user.name }}</h1>
          <div class="text-[13px] mt-2" :style="{ color: 'var(--muted)' }">{{ user.handle }}</div>
          <p class="font-serif italic text-[15px] mt-3 max-w-md" :style="{ color: 'var(--fg)' }">{{ user.bio }}</p>
        </div>
      </div>
      <div class="flex items-center gap-8 text-[12px] num-display" :style="{ color: 'var(--muted)' }">
        <div><div class="text-[22px]" :style="{ color: 'var(--fg)' }">{{ user.posts }}</div>시</div>
        <div><div class="text-[22px]" :style="{ color: 'var(--fg)' }">{{ user.followers }}</div>팔로워</div>
        <div><div class="text-[22px]" :style="{ color: 'var(--fg)' }">{{ user.following }}</div>팔로잉</div>
      </div>
    </header>

    <div class="border-t flex items-center gap-8 mb-10 pt-4" :style="{ borderColor: 'var(--border)' }">
      <button
        v-for="t in tabs"
        :key="t.k"
        class="text-[13px] py-2 border-b-2 -mb-[2px] transition"
        :class="tab === t.k ? '' : 'border-transparent opacity-60 hover:opacity-100'"
        :style="{ borderColor: tab === t.k ? 'var(--fg)' : 'transparent', color: 'var(--fg)' }"
        @click="tab = t.k"
      >
        {{ t.l }} <span class="ml-1 text-[11px]" :style="{ color: 'var(--muted)' }">{{ t.n }}</span>
      </button>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <article
        v-for="p in myPoems"
        :key="p.id"
        class="border p-8"
        :style="{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }"
      >
        <div class="text-[11px] tracking-[0.2em] uppercase mb-4" :style="{ color: 'var(--muted)' }">{{ p.date }}</div>
        <h3 class="font-serif text-[26px] mb-4" :style="{ color: 'var(--fg)' }">{{ p.title }}</h3>
        <div class="font-serif text-[14px] space-y-1" :style="{ color: 'var(--fg)' }">
          <div v-for="(l, i) in p.lines.slice(0, 3)" :key="i">{{ l }}</div>
        </div>
        <div class="flex items-center gap-4 mt-4 text-[11px]" :style="{ color: 'var(--muted)' }">
          <span class="inline-flex items-center gap-1"><Icon name="heart" className="w-3 h-3" /> {{ p.likes }}</span>
          <span class="inline-flex items-center gap-1"><Icon name="comment" className="w-3 h-3" /> {{ p.comments }}</span>
        </div>
      </article>
    </div>
  </main>
</template>

<script setup lang="ts">
const tab = ref('posts');

// 🔁 유저/내 시 로드 — 목 모드
const { data: user } = await useMe();
const { data: allPoems } = await useFeedPoems();
const myPoems = computed(() =>
  (allPoems.value ?? []).filter((p: any) => p.authorHandle === user.value?.handle).slice(0, 6)
);

const tabs = computed(() => [
  { k: 'posts', l: '내 시', n: user.value?.posts ?? 0 },
  { k: 'saved', l: '저장함', n: 24 },
  { k: 'drafts', l: '초고', n: 3 },
]);
</script>
