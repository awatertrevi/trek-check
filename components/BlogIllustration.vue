<template>
  <!-- One spot illustration per blog post, picked by slug. Unknown slugs get the combination. -->
  <svg class="blog-illustration" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="180" fill="#D6E8F6" />

    <!-- B next to BE: two driving licences -->
    <g v-if="slug === 'verschil-tussen-b-en-be-rijbewijs'">
      <g v-for="card in licenceCards" :key="card.code" :transform="card.transform">
        <rect x="3" y="5" width="140" height="96" rx="10" fill="#1D395E" opacity="0.12" />
        <rect width="140" height="96" rx="10" fill="#F6C3D7" />
        <rect width="140" height="96" rx="10" fill="none" stroke="#E9A9C3" stroke-width="2" />
        <rect x="10" y="10" width="24" height="17" rx="3" fill="#2D5AA0" />
        <text x="22" y="22.5" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">NL</text>
        <text x="42" y="23" font-size="11" font-weight="800" fill="#B4476F">Rijbewijs</text>
        <rect x="10" y="36" width="40" height="48" rx="5" fill="#FDECF3" />
        <circle cx="30" cy="53" r="8" fill="#E9A9C3" />
        <path d="M16,84 q0,-17 14,-17 q14,0 14,17 Z" fill="#E9A9C3" />
        <rect x="60" y="40" width="52" height="5" rx="2.5" fill="#E9A9C3" />
        <rect x="60" y="52" width="36" height="5" rx="2.5" fill="#E9A9C3" />
        <text x="116" y="84" text-anchor="end" font-size="34" font-weight="800" fill="#14283F">{{ card.code }}</text>
      </g>
    </g>

    <!-- Looking up a plate in the RDW register -->
    <g v-else-if="slug === 'kenteken-opzoeken-rdw-database'">
      <g transform="rotate(-5 160 90)">
        <rect x="71" y="27" width="170" height="126" rx="10" fill="#1D395E" opacity="0.1" />
        <rect x="68" y="22" width="170" height="126" rx="10" fill="#FFFFFF" />
        <rect x="82" y="36" width="60" height="7" rx="3.5" fill="#1F5FA9" />
        <g fill="#D5E0EC">
          <rect x="82" y="104" width="78" height="6" rx="3" />
          <rect x="82" y="118" width="54" height="6" rx="3" />
          <rect x="82" y="132" width="66" height="6" rx="3" />
        </g>
        <g fill="#14283F">
          <rect x="188" y="104" width="36" height="6" rx="3" />
          <rect x="198" y="118" width="26" height="6" rx="3" />
          <rect x="192" y="132" width="32" height="6" rx="3" />
        </g>
      </g>
      <g transform="translate(46 54)">
        <rect x="2" y="4" width="196" height="46" rx="7" fill="#1D395E" opacity="0.15" />
        <rect width="196" height="46" rx="7" fill="#FFCF00" stroke="#1D395E" stroke-width="3" />
        <path d="M1.5,8 a6.5,6.5 0 0 1 6.5,-6.5 h19 v43 h-19 a6.5,6.5 0 0 1 -6.5,-6.5 Z" fill="#2D5AA0" />
        <circle cx="14.5" cy="16" r="5.5" fill="none" stroke="#F7CE09" stroke-width="1.8" stroke-dasharray="1.4 1.5" />
        <text x="14.5" y="37" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">NL</text>
        <text class="plate-text" x="111" y="33" text-anchor="middle" font-size="25" font-weight="700" fill="#14283F" letter-spacing="1.5">12-TRK-3</text>
      </g>
      <g transform="translate(236 110)">
        <path d="M19,19 L44,44" stroke="#14283F" stroke-width="11" stroke-linecap="round" />
        <circle r="27" fill="#FFFFFF" fill-opacity="0.45" stroke="#1D395E" stroke-width="7" />
        <path d="M-15,-6 a17,17 0 0 1 11,-10" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" />
      </g>
    </g>

    <!-- Trailer rules: a trailer under a weight-limit sign -->
    <g v-else-if="slug === 'aanhangwagen-regels-2024-nederland'">
      <path fill="#FFFFFF" opacity="0.8" d="M18,40 a18,18 0 0 1 4,-35.5 a26,26 0 0 1 49,-6 a20,20 0 0 1 33,13 a15,15 0 0 1 -2,28.5 Z" transform="translate(180 26) scale(0.7)" />
      <rect y="142" width="320" height="38" fill="#B4D897" />
      <rect y="142" width="320" height="5" fill="#9CCB80" />
      <g transform="translate(74 148)">
        <rect x="-3" y="-66" width="6" height="66" fill="#8FA3BA" />
        <rect x="-26" y="-58" width="52" height="20" rx="3" fill="#1F5FA9" />
        <rect x="-23.5" y="-55.5" width="47" height="15" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
        <text x="0" y="-43.8" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">2024</text>
        <circle cy="-94" r="30" fill="#FFFFFF" stroke="#D23B30" stroke-width="8" />
        <text x="0" y="-87" text-anchor="middle" font-size="19" font-weight="800" fill="#14283F">3,5 t</text>
      </g>
      <SceneTrailer kind="open" transform="translate(118 148) scale(0.86)" />
    </g>

    <!-- Fallback: the combination -->
    <g v-else>
      <path fill="#FFFFFF" opacity="0.8" d="M18,40 a18,18 0 0 1 4,-35.5 a26,26 0 0 1 49,-6 a20,20 0 0 1 33,13 a15,15 0 0 1 -2,28.5 Z" transform="translate(40 30) scale(0.7)" />
      <rect y="142" width="320" height="38" fill="#B4D897" />
      <rect y="142" width="320" height="5" fill="#9CCB80" />
      <g transform="translate(34 148) scale(0.62)">
        <SceneCar />
        <SceneTrailer kind="caravan" transform="translate(196 0)" />
      </g>
    </g>
  </svg>
</template>

<script setup>
defineProps({
  slug: { type: String, default: '' },
})

const licenceCards = [
  { code: 'B', transform: 'translate(20 24) rotate(-8 70 48)' },
  { code: 'BE', transform: 'translate(152 58) rotate(6 70 48)' },
]
</script>

<style scoped>
.blog-illustration {
  display: block;
  width: 100%;
  height: 100%;
}

.plate-text {
  font-family: 'Overpass Mono', ui-monospace, Menlo, monospace;
}
</style>
