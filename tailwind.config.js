/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // Taken from the logo and from Dutch road furniture
        navy: { DEFAULT: '#1D395E', deep: '#14283F', soft: '#5B6F8A' },
        sign: { DEFAULT: '#1F5FA9', dark: '#184B87', tint: '#E3EEF9' },
        sky: { DEFAULT: '#D6E8F6', pale: '#EFF6FB' },
        polder: { light: '#C6E2AE', DEFAULT: '#9CCB80', dark: '#5F9A52' },
        plate: '#FFCF00',
        licence: { DEFAULT: '#F6C3D7', pale: '#FDECF3', dark: '#B4476F' },
        go: { DEFAULT: '#37A761', dark: '#23774A', tint: '#E6F5EC' },
        stop: { DEFAULT: '#D23B30', dark: '#A52A21', tint: '#FCEBE9' },
        paper: '#F4F7FA',
        // The blog posts use Tailwind's blue utilities; keep them on the sign blue.
        blue: { 50: '#EEF4FB', 100: '#DCE9F7', 200: '#BDD5EF', 400: '#5C92CF', 500: '#2F72BD', 600: '#1F5FA9', 700: '#184B87', 800: '#163E6E' },
      },
      fontFamily: {
        sans: ['Overpass', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        plate: ['"Overpass Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      boxShadow: {
        deck: '0 1px 0 rgba(29, 57, 94, 0.06), 0 18px 40px -18px rgba(29, 57, 94, 0.35)',
        card: '0 1px 0 rgba(29, 57, 94, 0.05), 0 10px 24px -16px rgba(29, 57, 94, 0.3)',
      },
    },
  },
  plugins: [],
}
