<template>
  <svg :class="className" viewBox="0 0 24 24" :fill="svgFill" stroke="currentColor" stroke-width="1.5">
    <!-- heart -->
    <path v-if="name === 'heart'" d="M12 20s-7-4.5-9.5-9.2C.8 7.3 3 4 6.3 4c1.9 0 3.5 1 4.7 2.6.2.3.5.3.7 0C13 5 14.6 4 16.5 4 19.8 4 22 7.3 20.2 10.8 17.7 15.5 12 20 12 20z" />
    <!-- bookmark -->
    <path v-if="name === 'bookmark'" d="M6 3h12v18l-6-4-6 4V3z" />
    <!-- comment -->
    <path v-if="name === 'comment'" d="M4 5h16v11H9l-5 4V5z" />
    <!-- share -->
    <path v-if="name === 'share'" d="M4 12v7h16v-7M12 3v13M7 8l5-5 5 5"/>
    <!-- pen -->
    <path v-if="name === 'pen'" d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>
    <!-- search -->
    <template v-if="name === 'search'">
      <circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>
    </template>
    <!-- bell -->
    <path v-if="name === 'bell'" d="M6 16V10a6 6 0 1112 0v6l2 2H4l2-2zM10 20a2 2 0 004 0"/>
    <!-- plus -->
    <path v-if="name === 'plus'" d="M12 5v14M5 12h14"/>
    <!-- arrow-left -->
    <path v-if="name === 'arrow-left'" d="M20 12H4M10 6l-6 6 6 6"/>
    <!-- arrow-right -->
    <path v-if="name === 'arrow-right'" d="M4 12h16M14 6l6 6-6 6"/>
  </svg>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: 'heart' | 'bookmark' | 'comment' | 'share' | 'pen' | 'search' | 'bell' | 'plus' | 'arrow-left' | 'arrow-right';
  filled?: boolean;
  className?: string;
}>();

const svgFill = computed(() => (props.filled ? 'currentColor' : 'none'));
</script>
