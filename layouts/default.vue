<template>
  <div class="site flex min-h-screen flex-col">
    <SiteHeader />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
/* Sky above, paper below: every page starts under the same Dutch sky. */
.site {
  background: linear-gradient(to bottom, #cfe4f5 0, #e6f1fa 260px, #f4f7fa 620px);
}
</style>
