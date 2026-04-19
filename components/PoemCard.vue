<template>
  <article
    class="group relative border flex flex-col transition hover:-translate-y-0.5"
    :class="featured ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''"
    :style="{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }"
  >
    <NuxtLink :to="`/poem/${poem.id}`" class="text-left block p-8 lg:p-10 flex-1">
      <div
        class="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase mb-8"
        :style="{ color: 'var(--muted)' }"
      >
        <span>№ {{ poem.id.replace('p', '').padStart(3, '0') }}</span>
        <span class="h-px w-6" :style="{ backgroundColor: 'var(--border)' }" />
        <span>{{ poem.date }}</span>
      </div>

      <h2
        class="font-serif text-[28px] leading-tight mb-1"
        :class="featured ? '!text-[46px] leading-[1.05]' : ''"
        :style="{ color: 'var(--fg)' }"
      >
        {{ poem.title }}
      </h2>
      <div class="text-[12px] italic mb-7" :style="{ color: 'var(--muted)' }">{{ poem.titleEn }}</div>

      <div
        class="space-y-1.5 font-serif"
        :class="featured ? 'text-[19px]' : 'text-[16px]'"
        :style="{ color: 'var(--fg)', lineHeight: 1.65 }"
      >
        <div v-for="(l, i) in poem.lines.slice(0, featured ? 5 : 3)" :key="i">{{ l || '\u00A0' }}</div>
        <div v-if="poem.lines.length > (featured ? 5 : 3)" class="italic" :style="{ color: 'var(--muted)' }">⋯</div>
      </div>

      <div class="mt-8 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-full border" :style="{ borderColor: 'var(--border)' }" />
          <div class="text-[12px]">
            <div :style="{ color: 'var(--fg)' }">{{ poem.author }}</div>
            <div :style="{ color: 'var(--muted)' }">{{ poem.authorHandle }}</div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 flex-wrap justify-end">
          <Pill v-for="t in poem.tags.slice(0, 2)" :key="t">#{{ t }}</Pill>
        </div>
      </div>
    </NuxtLink>

    <div
      class="border-t px-6 py-3 flex items-center justify-between text-[12px]"
      :style="{ borderColor: 'var(--border)', color: 'var(--muted)' }"
    >
      <div class="flex items-center gap-4">
        <button
          class="inline-flex items-center gap-1.5 hover:opacity-80"
          :style="{ color: liked ? 'var(--accent)' : 'var(--muted)' }"
          @click.prevent="onLike"
        >
          <Icon name="heart" :filled="liked" className="w-3.5 h-3.5" />
          {{ shortNum(poem.likes + (liked ? 1 : 0)) }}
        </button>
        <span class="inline-flex items-center gap-1.5">
          <Icon name="comment" className="w-3.5 h-3.5" /> {{ poem.comments }}
        </span>
      </div>
      <div class="flex items-center gap-1">
        <button
          class="inline-flex items-center justify-center w-8 h-8 rounded-full"
          :style="{ color: saved ? 'var(--accent)' : 'var(--muted)' }"
          @click.prevent="onSave"
        >
          <Icon name="bookmark" :filled="saved" className="w-4 h-4" />
        </button>
        <button
          class="inline-flex items-center justify-center w-8 h-8 rounded-full"
          :style="{ color: 'var(--muted)' }"
        >
          <Icon name="share" className="w-4 h-4" />
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Poem } from '~/composables/useData';

const props = defineProps<{ poem: Poem; featured?: boolean }>();
const { likes, saves, toggleLike, toggleSave } = usePoemState();

const liked = computed(() => !!likes.value[props.poem.id]);
const saved = computed(() => saves.value[props.poem.id] ?? props.poem.saved);

const onLike = () => toggleLike(props.poem.id);
const onSave = () => toggleSave(props.poem.id);
</script>
