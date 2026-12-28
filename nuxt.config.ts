// https://nuxt.com/docs/api/configuration/nuxt-config
import { readdirSync } from 'fs'
import { join } from 'path'

// Function to dynamically get blog post routes
function getBlogRoutes() {
  try {
    const blogDir = join(process.cwd(), 'pages/blog')
    const files = readdirSync(blogDir)
    
    return files
      .filter(file => file.endsWith('.vue') && file !== 'index.vue')
      .map(file => `/blog/${file.replace('.vue', '')}`)
  } catch (error) {
    console.warn('Could not read blog directory:', error)
    return []
  }
}

export default defineNuxtConfig({
  devtools: { enabled: false },
  
  // Site configuration for sitemap
  site: {
    url: 'https://trek-check.nl',
    name: 'TrekCheck'
  },
  
  // Modules
  modules: [
    '@nuxtjs/sitemap'
  ],
  
  // Sitemap configuration for v7+
  sitemap: {
    urls: async () => {
      const blogRoutes = getBlogRoutes()
      const currentDate = new Date().toISOString().split('T')[0]
      
      // Create sitemap entries
      const urls = [
        {
          loc: '/',
          changefreq: 'monthly',
          priority: 1.0,
          lastmod: currentDate
        },
        {
          loc: '/blog',
          changefreq: 'weekly', 
          priority: 0.8,
          lastmod: currentDate
        }
      ]
      
      // Add blog post routes
      blogRoutes.forEach(route => {
        urls.push({
          loc: route,
          changefreq: 'monthly',
          priority: 0.7,
          lastmod: currentDate
        })
      })
      
      return urls
    }
  },
  
  // SEO and Performance optimizations for GitHub Pages
  nitro: {
    prerender: {
      routes: [
        '/',
        '/blog',
        ...getBlogRoutes()
      ]
    }
  },
  
  // GitHub Pages specific optimizations
  ssr: false,
  
  // Enable experimental features for better SEO
  experimental: {
    payloadExtraction: false // Better for SEO as it reduces JS payload
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',

      title: 'TrekCheck - Controleer of je de combinatie mag rijden met jouw rijbewijs',
        meta: [
            // General SEO
            { name: 'keywords', content: 'rijbewijs controle, auto aanhangwagen combinatie, caravan rijbewijs, aanhangwagen gewicht controle, BE rijbewijs, trekgewicht checker, RDW kenteken, rijbewijs Nederland, aanhangwagen regels' },
            { name: 'author', content: 'Trevi Awater' },
            { name: 'description', content: 'Gratis online tool om te controleren of je auto/aanhangwagen combinatie mag rijden met jouw rijbewijs. Gebruikt officiële RDW data voor betrouwbare resultaten.' },
            { name: 'robots', content: 'index, follow' },
            { name: 'language', content: 'nl-NL' },
            { name: 'geo.region', content: 'NL' },
            { name: 'geo.placename', content: 'Nederland' },
            
            // Structured data hints
            { name: 'application-name', content: 'TrekCheck' },
            { name: 'subject', content: 'Rijbewijs en voertuig combinatie controle' },
            { name: 'rating', content: 'general' },
            { name: 'distribution', content: 'global' },
        
            // PWA
            { name: 'msapplication-TileColor', content: '#1D395E' },
            { name: 'theme-color', content: '#CFE4F5' },

            // Enhanced Open Graph
            { property: 'og:title', content: 'TrekCheck - Gratis Rijbewijs & Aanhangwagen Combinatie Checker' },
            { property: 'og:description', content: 'Controleer direct of je auto/aanhangwagen combinatie toegestaan is met jouw rijbewijs. Gebruikt officiële RDW kenteken data.' },
            { property: 'og:url', content: 'https://trek-check.nl' },
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: 'TrekCheck' },
            { property: 'og:locale', content: 'nl_NL' },
            { property: 'og:image', content: 'https://trek-check.nl/og-image.png' },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            { property: 'og:image:alt', content: 'TrekCheck: een auto met caravan in een Hollands polderlandschap, onder de vraag of je deze aanhangwagen mag trekken met jouw rijbewijs' },

            // Enhanced Twitter Cards
            { property: 'twitter:card', content: 'summary_large_image' },
            { property: 'twitter:title', content: 'TrekCheck - Gratis Rijbewijs & Aanhangwagen Checker' },
            { property: 'twitter:description', content: 'Controleer direct of je auto/aanhangwagen combinatie toegestaan is met jouw rijbewijs. Gebruikt officiële RDW data.' },
            { property: 'twitter:url', content: 'https://trek-check.nl' },
            { property: 'twitter:image', content: 'https://trek-check.nl/og-image.png' },
            { property: 'twitter:site', content: '@trekcheck' },
            { property: 'twitter:creator', content: '@awatertrevi' },
        ],
        // Icons are generated from public/favicon.svg by scripts/generate-icons.sh
        link: [
            { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
            { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
            { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
            { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-icon-180x180.png' },
            { rel: 'manifest', href: '/site.webmanifest' },
        ],
        script: [
            // JSON-LD Structured Data
            {
                type: 'application/ld+json',
                children: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebApplication",
                    "name": "TrekCheck",
                    "description": "Gratis online tool om te controleren of je auto/aanhangwagen combinatie mag rijden met jouw rijbewijs",
                    "url": "https://trek-check.nl",
                    "applicationCategory": "UtilityApplication",
                    "operatingSystem": "Web Browser",
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "EUR"
                    },
                    "author": {
                        "@type": "Person",
                        "name": "Trevi Awater",
                        "url": "https://github.com/awatertrevi"
                    },
                    "publisher": {
                        "@type": "Person",
                        "name": "Trevi Awater"
                    },
                    "inLanguage": "nl-NL",
                    "potentialAction": {
                        "@type": "UseAction",
                        "target": "https://trek-check.nl",
                        "description": "Controleer rijbewijs combinatie"
                    }
                })
            }
        ],
    },
  },

  css: ['~/assets/css/main.css'],
  
  // Performance optimizations for GitHub Pages
  vite: {
    build: {
      target: 'esnext',
      minify: 'esbuild'
    }
  },
  
  // Image optimization
  image: {
    // Enable image optimization
    quality: 80,
    format: ['webp', 'png', 'jpg']
  },
  
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})
