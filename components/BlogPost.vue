<template>
  <div class="mx-auto w-full max-w-5xl px-5 pb-6 pt-4 sm:px-8">
    <div class="mx-auto max-w-3xl">
      <NuxtLink to="/blog" class="text-link inline-flex items-center gap-1.5 text-sm">
        <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true"><path d="M10,3 L5,8 L10,13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        Alle artikelen
      </NuxtLink>

      <header class="mt-5">
        <p class="text-sm font-bold text-sign">{{ categoryLabel }}</p>
        <h1 class="mt-2 text-balance text-3xl font-extrabold leading-tight text-navy sm:text-[2.6rem] sm:leading-[1.12]">{{ title }}</h1>
        <p class="mt-3 text-sm text-navy-soft">{{ date }}, {{ readingTime }}, door {{ author }}</p>
        <p class="mt-5 text-lg leading-relaxed text-navy-deep/80 sm:text-xl sm:leading-relaxed">{{ intro }}</p>
      </header>

      <div class="mt-8 aspect-[2/1] overflow-hidden rounded-2xl shadow-card">
        <BlogIllustration :slug="slug" />
      </div>

      <article class="prose mt-8 max-w-none rounded-2xl bg-white p-6 shadow-card sm:p-10">
        <slot />
      </article>

      <aside class="mt-8 flex flex-col items-start gap-5 overflow-hidden rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div class="flex-1">
          <h2 class="text-2xl font-extrabold leading-tight">Check je eigen combinatie</h2>
          <p class="mt-2 text-[15px] leading-relaxed text-white/80">
            Vul twee kentekens in en kies je rijbewijs. Je ziet meteen of je de weg op mag.
          </p>
        </div>
        <NuxtLink to="/" class="cta-button">Naar de checker</NuxtLink>
      </aside>
    </div>

    <section v-if="otherPosts.length" class="mt-14" aria-labelledby="meer-lezen">
      <h2 id="meer-lezen" class="text-2xl font-extrabold text-navy">Verder lezen</h2>
      <div class="mt-5 grid gap-6 sm:grid-cols-2">
        <BlogCard v-for="post in otherPosts" :key="post.slug" :post="post" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  slug: { type: String, required: true },
  category: { type: String, default: '' },
  title: { type: String, required: true },
  date: { type: String, default: '' },
  readingTime: { type: String, default: '' },
  author: { type: String, default: 'Trevi Awater' },
  intro: { type: String, default: '' },
})

const categoryLabel = computed(() => props.category.charAt(0).toUpperCase() + props.category.slice(1).toLowerCase())

const { data: posts } = await useAsyncData('blog-posts', () => $fetch('/blog-posts.json'))
const otherPosts = computed(() => (posts.value || []).filter((post) => post.slug !== props.slug).slice(0, 2))
</script>

<style scoped>
.cta-button {
  display: inline-flex;
  align-items: center;
  border-radius: 12px;
  background: #ffcf00;
  padding: 12px 22px 10px;
  font-weight: 800;
  color: #14283f;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.cta-button:hover {
  background: #ffdd45;
}

.cta-button:focus-visible {
  outline-color: #fff;
}
</style>
