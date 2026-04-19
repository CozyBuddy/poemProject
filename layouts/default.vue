<template>
  <div class="min-h-screen w-full">
    <!-- Top bar -->
    <header
      class="sticky top-0 z-40 backdrop-blur-sm border-b"
      :style="{ borderColor: 'var(--border)', backgroundColor: 'color-mix(in oklab, var(--bg) 85%, transparent)' }"
    >
      <div class="max-w-[1240px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <div class="flex items-center gap-10">
          <NuxtLink to="/" class="flex items-baseline gap-2">
            <span class="font-serif italic text-[26px] leading-none" :style="{ color: 'var(--fg)' }">Sijakseong</span>
            <span class="text-[11px] tracking-[0.3em] uppercase" :style="{ color: 'var(--muted)' }">시작성</span>
          </NuxtLink>
          <nav class="hidden md:flex items-center gap-8 text-[13px]">
            <NuxtLink
              v-for="n in navItems"
              :key="n.to"
              :to="n.to"
              class="tracking-wide transition"
              :class="isActive(n.to) ? 'underline underline-offset-[6px]' : 'opacity-60 hover:opacity-100'"
              :style="{ color: 'var(--fg)' }"
            >
              {{ n.label }}
            </NuxtLink>
          </nav>
        </div>
        <div class="flex items-center gap-3">
          <div
            class="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12px] shrink-0"
            :style="{ borderColor: 'var(--border)' }"
          >
            <Icon name="search" className="w-3.5 h-3.5" />
            <span :style="{ color: 'var(--muted)' }">시, 사람, 태그</span>
          </div>
          <NuxtLink
            to="/write"
            class="inline-flex items-center gap-2 px-4 h-9 text-[12px] tracking-wide border rounded-full hover:opacity-80 whitespace-nowrap shrink-0"
            :style="{ borderColor: 'var(--fg)', color: 'var(--fg)' }"
          >
            <Icon name="pen" className="w-3.5 h-3.5" /> 시 쓰기
          </NuxtLink>
          <button
            class="inline-flex items-center justify-center w-8 h-8 rounded-full"
            :style="{ color: 'var(--muted)' }"
            title="알림"
          >
            <Icon name="bell" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>

    <slot />

    <!-- Footer -->
    <footer class="mt-24 border-t" :style="{ borderColor: 'var(--border)' }">
      <div
        class="max-w-[1240px] mx-auto px-6 lg:px-10 py-10 flex flex-wrap justify-between items-end gap-6 text-[12px]"
        :style="{ color: 'var(--muted)' }"
      >
        <div>
          <div class="font-serif italic text-2xl mb-2" :style="{ color: 'var(--fg)' }">Sijakseong</div>
          <div>느린 문장들의 공동체 · A community of slow sentences</div>
        </div>
        <div class="flex gap-8">
          <span>About</span><span>Guidelines</span><span>Contact</span><span>© 2026</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const navItems = [
  { to: '/', label: '피드' },
  { to: '/explore', label: '탐색' },
  { to: '/write', label: '쓰기' },
  { to: '/profile', label: '나' },
];
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to));
</script>
