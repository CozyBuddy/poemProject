<template>
  <main v-if="poem" class="max-w-[1240px] mx-auto px-6 lg:px-10 py-16">
    <NuxtLink to="/" class="inline-flex items-center gap-2 text-[12px] mb-16 hover:opacity-80" :style="{ color: 'var(--muted)' }">
      <Icon name="arrow-left" className="w-3.5 h-3.5" /> 피드로 돌아가기
    </NuxtLink>

    <article class="max-w-[620px] mx-auto">
      <div class="text-[11px] tracking-[0.3em] uppercase mb-6" :style="{ color: 'var(--muted)' }">
        № {{ poem.id.replace('p', '').padStart(3, '0') }} · {{ poem.date }}
      </div>
      <h1 class="font-serif text-[58px] leading-[1.05] tracking-tight mb-3" :style="{ color: 'var(--fg)' }">
        {{ poem.title }}
      </h1>
      <div class="text-[14px] italic mb-10" :style="{ color: 'var(--muted)' }">{{ poem.titleEn }}</div>

      <div class="flex items-center gap-3 mb-16">
        <div class="w-10 h-10 rounded-full border" :style="{ borderColor: 'var(--border)' }" />
        <div class="text-[13px]">
          <div :style="{ color: 'var(--fg)' }">{{ poem.author }}</div>
          <div :style="{ color: 'var(--muted)' }">{{ poem.authorHandle }} · {{ poem.readMin }}분 감상</div>
        </div>
        <button class="ml-auto px-4 h-9 rounded-full border text-[12px]" :style="{ borderColor: 'var(--fg)', color: 'var(--fg)' }">팔로우</button>
      </div>

      <div class="font-serif space-y-2 text-[22px] leading-[1.85]" :style="{ color: 'var(--fg)' }">
        <div v-for="(l, i) in poem.lines" :key="i">{{ l || '\u00A0' }}</div>
      </div>

      <div class="h-px my-16" :style="{ backgroundColor: 'var(--border)' }" />

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-6 text-[13px]" :style="{ color: 'var(--muted)' }">
          <button
            class="inline-flex items-center gap-2"
            :style="{ color: liked ? 'var(--accent)' : 'var(--muted)' }"
            @click="toggleLike(poem.id)"
          >
            <Icon name="heart" :filled="liked" className="w-4 h-4" />
            {{ shortNum(poem.likes + (liked ? 1 : 0)) }} 공감
          </button>
          <span class="inline-flex items-center gap-2">
            <Icon name="comment" className="w-4 h-4" /> {{ commentList.length }} 댓글
          </span>
        </div>
        <div class="flex items-center gap-2">
          <button
            class="inline-flex items-center justify-center w-8 h-8 rounded-full"
            :style="{ color: saved ? 'var(--accent)' : 'var(--muted)' }"
            @click="toggleSave(poem.id)"
          >
            <Icon name="bookmark" :filled="saved" className="w-4 h-4" />
          </button>
          <button class="inline-flex items-center justify-center w-8 h-8 rounded-full" :style="{ color: 'var(--muted)' }">
            <Icon name="share" className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div class="flex gap-2 mt-6">
        <Pill v-for="t in poem.tags" :key="t">#{{ t }}</Pill>
      </div>

      <section class="mt-20">
        <div class="text-[11px] tracking-[0.3em] uppercase mb-6" :style="{ color: 'var(--muted)' }">댓글 {{ commentList.length }}</div>
        <div
          v-for="c in commentList"
          :key="c.id"
          class="py-4 border-t flex gap-3"
          :style="{ borderColor: 'var(--border)' }"
        >
          <div class="w-8 h-8 rounded-full border shrink-0" :style="{ borderColor: 'var(--border)' }" />
          <div class="text-[14px]">
            <div class="flex items-center gap-2">
              <span :style="{ color: 'var(--fg)' }">{{ c.author }}</span>
              <span class="text-[11px]" :style="{ color: 'var(--muted)' }">{{ c.createdAt }}</span>
            </div>
            <p class="font-serif mt-1" :style="{ color: 'var(--fg)' }">{{ c.text }}</p>
          </div>
        </div>
        <div class="mt-6 border flex items-center px-4 py-3" :style="{ borderColor: 'var(--border)' }">
          <input
            v-model="newComment"
            placeholder="이 시에 남길 한 줄"
            class="flex-1 bg-transparent outline-none text-[14px]"
            :style="{ color: 'var(--fg)' }"
            @keydown.enter="submitComment"
          />
          <button class="text-[12px] opacity-60 hover:opacity-100" :style="{ color: 'var(--fg)' }" @click="submitComment">
            보내기
          </button>
        </div>
      </section>
    </article>
  </main>
</template>

<script setup lang="ts">
const route = useRoute();
const { likes, saves, toggleLike, toggleSave } = usePoemState();

// 🔁 시 단건 로드 — 현재 목 모드
const { data: poem } = await usePoem(route.params.id as string);

// 🔁 댓글 목록 로드
const { data: commentsData } = await usePoemComments(route.params.id as string);
const commentList = ref(commentsData.value ?? []);

const liked = computed(() => (poem.value ? !!likes.value[poem.value.id] : false));
const saved = computed(() => (poem.value ? saves.value[poem.value.id] ?? poem.value.saved : false));

const newComment = ref('');
const submitComment = async () => {
  if (!newComment.value.trim() || !poem.value) return;
  // 🔁 댓글 작성 — 목 모드에서는 in-memory push, API 모드에서는 POST /api/poems/:id/comments
  const c = await addComment(poem.value.id, newComment.value.trim());
  commentList.value = [...commentList.value, c];
  newComment.value = '';
};
</script>
