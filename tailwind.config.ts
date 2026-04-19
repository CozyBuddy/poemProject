import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Noto Sans KR', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Noto Serif KR', 'Gowun Batang', 'serif'],
        display: ['Cormorant Garamond', 'Noto Serif KR', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        hand: ['Caveat', 'Nanum Pen Script', 'Gaegu', 'cursive'],
        ko: ['Noto Serif KR', 'Gowun Batang', 'serif'],
      },
    },
  },
  plugins: [],
};
