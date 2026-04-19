<template>
  <div :data-palette="palette">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// 전역 팔레트 (라이트/다크/세피아) — 원하면 useState로 공유
const palette = useState<'light' | 'dark' | 'sepia'>('palette', () => 'light');
</script>
