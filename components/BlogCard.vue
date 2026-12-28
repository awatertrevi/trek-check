<template>
  <article class="blog-card group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-card">
    <div class="aspect-[16/9] overflow-hidden">
      <BlogIllustration :slug="post.slug" />
    </div>
    <div class="flex flex-1 flex-col p-5">
      <p class="text-[13px] font-bold text-sign">{{ category }}</p>
      <component :is="headingTag" class="mt-1 text-lg font-extrabold leading-snug text-navy">
        <NuxtLink :to="post.url" class="card-link">{{ post.title }}</NuxtLink>
      </component>
      <p class="mt-2 line-clamp-3 text-[15px] leading-relaxed text-navy-soft">{{ post.description }}</p>
      <p class="mt-auto pt-4 text-[13px] text-navy-soft">
        <time :datetime="post.date">{{ dateLabel }}</time>, {{ post.readingTime }}
      </p>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  post: { type: Object, required: true },
  headingTag: { type: String, default: 'h3' },
})

// "RIJBEWIJS GIDS" -> "Rijbewijs gids"
const category = computed(() => {
  const text = props.post.category || ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
})

const dateLabel = computed(() =>
  new Date(props.post.date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })
)
</script>

<style scoped>
.blog-card {
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.blog-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 1px 0 rgba(29, 57, 94, 0.05), 0 18px 30px -18px rgba(29, 57, 94, 0.45);
}

/* The whole card is the link target. */
.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card-link:focus-visible {
  outline: none;
}

.blog-card:has(.card-link:focus-visible) {
  outline: 3px solid #1f5fa9;
  outline-offset: 3px;
}
</style>
