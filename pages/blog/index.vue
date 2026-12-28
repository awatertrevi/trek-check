<template>
  <div class="mx-auto w-full max-w-5xl px-5 pb-6 pt-6 sm:px-8 sm:pt-10">
    <header class="max-w-2xl">
      <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">Blog</h1>
      <p class="mt-3 text-lg leading-relaxed text-navy-deep/75 sm:text-xl sm:leading-relaxed">
        Alles wat je moet weten over rijbewijzen, aanhangwagens en voertuigcombinaties in Nederland.
      </p>
    </header>

    <div class="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <BlogCard v-for="post in blogPosts" :key="post.slug" :post="post" heading-tag="h2" />
    </div>

    <aside class="cta mt-14">
      <div class="cta-text">
        <h2 class="text-2xl font-extrabold leading-tight sm:text-3xl">Controleer direct je voertuigcombinatie</h2>
        <p class="mt-2 max-w-md text-[15px] leading-relaxed text-white/80 sm:text-base">
          Gebruik de gratis checker om te zien of je auto met aanhangwagen of caravan is toegestaan met jouw rijbewijs.
        </p>
        <NuxtLink to="/" class="cta-button mt-5">Naar de checker</NuxtLink>
      </div>
      <svg class="cta-art" viewBox="0 0 420 130" aria-hidden="true">
        <g transform="translate(8 122)">
          <SceneCar body="#FFFFFF" deep="#0E1E31" glass="#1D395E" />
          <SceneTrailer kind="caravan" body="#5B7EA8" deep="#0E1E31" glass="#1D395E" accent="#FFCF00" transform="translate(196 0)" />
        </g>
      </svg>
    </aside>
  </div>
</template>

<script setup>
// Get blog posts from static JSON file
const { data: posts } = await useAsyncData('blog-posts', () => $fetch('/blog-posts.json'))
const blogPosts = computed(() => posts.value || [])

// SEO meta tags for blog index
useSeoMeta({
  title: 'TrekCheck Blog - Alles over rijbewijzen en aanhangwagens',
  ogTitle: 'TrekCheck Blog - Expert tips over rijbewijzen en aanhangwagens',
  description: 'Ontdek alles over rijbewijzen, aanhangwagens en voertuigcombinaties. Expert tips, regelgeving en praktische gidsen voor Nederlandse automobilisten.',
  ogDescription: 'Expert blog over rijbewijzen, aanhangwagens en voertuigcombinaties in Nederland. Praktische tips en actuele informatie.',
  ogImage: 'https://trek-check.nl/og-image.png',
  twitterCard: 'summary_large_image',
})
</script>

<style scoped>
.cta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow: hidden;
  border-radius: 20px;
  background: #1d395e;
  color: #fff;
}

.cta-text {
  padding: 28px 24px 8px;
}

.cta-art {
  width: min(100%, 420px);
  align-self: flex-end;
  margin-right: 16px;
  border-bottom: 6px solid #0e1e31;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  border-radius: 12px;
  background: #ffcf00;
  padding: 12px 22px 10px;
  font-weight: 800;
  color: #14283f;
  transition: background-color 0.15s ease;
}

.cta-button:hover {
  background: #ffdd45;
}

.cta-button:focus-visible {
  outline-color: #fff;
}

@media (min-width: 768px) {
  .cta {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .cta-text {
    padding: 36px 0 36px 40px;
  }

  .cta-art {
    width: 400px;
    flex: none;
    margin-right: 32px;
  }
}
</style>
