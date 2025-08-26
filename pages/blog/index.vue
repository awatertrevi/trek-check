<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <!-- Header with logo -->
    <header class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-6">
        <div class="flex flex-col items-center">
          <NuxtLink to="/" class="flex flex-col items-center hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="TrekCheck - Gratis rijbewijs en aanhangwagen combinatie checker" class="w-32 mb-2">
            <h1 class="text-2xl font-semibold text-gray-800">TrekCheck</h1>
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1">
      <div class="container mx-auto px-4 py-8">
        <!-- Page Header -->
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold text-gray-800 mb-4">Blog</h1>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Alles wat je moet weten over rijbewijzen, aanhangwagens en voertuigcombinaties in Nederland
          </p>
          <div class="mt-6">
            <NuxtLink to="/" class="text-blue-600 hover:text-blue-800 underline">
              ← Terug naar TrekCheck tool
            </NuxtLink>
          </div>
        </div>

      <!-- Blog posts grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <article 
          v-for="post in blogPosts" 
          :key="post.slug"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div class="p-6">
            <div class="text-sm text-blue-600 font-semibold mb-2">{{ post.category }}</div>
            <h2 class="text-xl font-bold text-gray-800 mb-3">
              <NuxtLink :to="post.url" class="hover:text-blue-600">
                {{ post.title }}
              </NuxtLink>
            </h2>
            <p class="text-gray-600 mb-4">
              {{ post.description }}
            </p>
            <div class="flex items-center text-sm text-gray-500">
              <span>{{ post.date }}</span>
              <span class="mx-2">•</span>
              <span>{{ post.readingTime }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Call to action -->
      <div class="bg-white rounded-lg shadow-md p-8 mt-12 text-center border-t-4 border-blue-600">
        <h3 class="text-2xl font-bold text-gray-800 mb-4">
          Controleer direct je voertuigcombinatie
        </h3>
        <p class="text-gray-600 mb-6">
          Gebruik onze gratis tool om te controleren of je auto/aanhangwagen combinatie toegestaan is met jouw rijbewijs.
        </p>
        <NuxtLink 
          to="/"
          class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
        >
          Ga naar TrekCheck Tool
        </NuxtLink>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 mt-auto">
      <div class="container mx-auto px-4 py-8">
        <div class="text-gray-400 text-center text-sm">
          <div class="text-xs">
            <strong>Legal Disclaimer:</strong> Deze applicatie is bedoeld voor informatieve doeleinden. Ik ben niet aansprakelijk voor enige fouten of omissies, of voor de resultaten verkregen uit het gebruik van deze informatie.
          </div>
          <div class="mt-3 text-xs">
            Made with ❤️ by <a href="https://github.com/awatertrevi" class="text-blue-500 hover:text-blue-400" target="_blank" rel="noopener noreferrer">Trevi Awater</a>.  
            Voertuiggegevens door <a href="https://opendata.rdw.nl/" class="text-blue-500 hover:text-blue-400" target="_blank" rel="noopener noreferrer">RDW Open Data</a>.
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Get blog posts from static JSON file
const blogPosts = await $fetch('/blog-posts.json')

// SEO meta tags for blog index
useSeoMeta({
  title: 'TrekCheck Blog - Alles over rijbewijzen en aanhangwagens',
  ogTitle: 'TrekCheck Blog - Expert tips over rijbewijzen en aanhangwagens',
  description: 'Ontdek alles over rijbewijzen, aanhangwagens en voertuigcombinaties. Expert tips, regelgeving en praktische gidsen voor Nederlandse automobilisten.',
  ogDescription: 'Expert blog over rijbewijzen, aanhangwagens en voertuigcombinaties in Nederland. Praktische tips en actuele informatie.',
  ogImage: 'https://trek-check.nl/caravan.jpg',
  twitterCard: 'summary_large_image',
})
</script>
