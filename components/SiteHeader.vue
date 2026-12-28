<template>
  <header class="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
    <NuxtLink to="/" class="flex items-center gap-3 rounded-lg" aria-label="TrekCheck, naar de checker">
      <img src="/logo.png" alt="" width="667" height="393" class="h-9 w-auto">
      <span class="text-xl font-extrabold tracking-tight text-navy">TrekCheck</span>
    </NuxtLink>
    <nav aria-label="Hoofdmenu" class="flex items-center gap-1 text-[15px] font-bold">
      <NuxtLink to="/" class="nav-link" exact-active-class="is-active">Checker</NuxtLink>
      <NuxtLink to="/blog" class="nav-link" active-class="is-active">Blog</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.nav-link {
  padding: 7px 12px 5px;
  border-radius: 9px;
  color: #1d395e;
  transition: background-color 0.15s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.7);
}

.nav-link.is-active {
  background: #fff;
  box-shadow: 0 1px 0 rgba(29, 57, 94, 0.08);
}
</style>
