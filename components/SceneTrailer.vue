<template>
  <!-- Side view. Origin: coupling on the left, wheels on the ground at y=0. -->
  <g>
    <!-- Caravan -->
    <g v-if="kind === 'caravan'">
      <path d="M0,-18 L30,-22" :stroke="deep" stroke-width="4.5" stroke-linecap="round" />
      <path d="M15,-20 L15,-9" :stroke="deep" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="15" cy="-7" r="3.6" :fill="deep" />
      <rect x="110" y="-113" width="24" height="7" rx="3" fill="#DCE6F0" />
      <path
        fill="#FFFFFF"
        d="M24,-42 L24,-78 C24,-96 36,-108 54,-108 L184,-108 C198,-108 208,-98 208,-84 L208,-42 Z"
      />
      <path
        :fill="body"
        d="M24,-44 L208,-44 L208,-36 C208,-29 203,-24 196,-24 L140.3,-24 A20,20 0 0 0 103.7,-24 L40,-24 C30,-24 24,-30 24,-40 Z"
      />
      <rect x="24" y="-52" width="184" height="3.5" :fill="accent" />
      <rect x="38" y="-96" width="36" height="30" rx="8" :fill="glass" />
      <rect x="90" y="-96" width="54" height="30" rx="7" :fill="glass" />
      <path d="M117,-96 L117,-66" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="160" y="-99" width="32" height="50" rx="6" fill="none" stroke="#C6D4E3" stroke-width="2" />
      <rect x="167" y="-92" width="18" height="15" rx="5" :fill="glass" />
      <rect x="164" y="-66" width="2.6" height="8" rx="1.3" fill="#9FB3C8" />
      <rect x="202.5" y="-43" width="5.5" height="8" rx="2.2" fill="#E2574C" />
      <circle cx="122" cy="-16" r="16" :fill="deep" />
      <circle cx="122" cy="-16" r="7" fill="#DCE6F0" />
      <circle cx="122" cy="-16" r="2.3" :fill="deep" />
    </g>

    <!-- Open trailer with a load -->
    <g v-else-if="kind === 'open'">
      <path d="M0,-18 L44,-24" :stroke="deep" stroke-width="4.5" stroke-linecap="round" />
      <path d="M18,-20 L18,-9" :stroke="deep" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="18" cy="-7" r="3.6" :fill="deep" />
      <rect x="62" y="-78" width="34" height="26" rx="3" fill="#C99A62" />
      <path d="M79,-78 L79,-52 M62,-66 L96,-66" stroke="#A97D49" stroke-width="2" />
      <rect x="100" y="-70" width="44" height="18" rx="3" fill="#9CCB80" />
      <rect x="148" y="-84" width="30" height="32" rx="3" fill="#FFCF00" />
      <path d="M148,-70 L178,-70" stroke="#E0B400" stroke-width="2" />
      <path
        :fill="body"
        d="M40,-60 Q40,-64 44,-64 L48,-64 Q52,-64 52,-60 L52,-54 L188,-54 L188,-60 Q188,-64 192,-64 L196,-64 Q200,-64 200,-60 L200,-30 Q200,-24 194,-24 L137.3,-24 A19,19 0 0 0 102.7,-24 L46,-24 Q40,-24 40,-30 Z"
      />
      <path d="M52,-44 L188,-44 M52,-35 L188,-35" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1.6" />
      <rect x="194.5" y="-42" width="5.5" height="8" rx="2.2" fill="#E2574C" />
      <circle cx="120" cy="-15" r="15" :fill="deep" />
      <circle cx="120" cy="-15" r="6.5" fill="#DCE6F0" />
      <circle cx="120" cy="-15" r="2.2" :fill="deep" />
    </g>

    <!-- Boat trailer with a sloop, bow towards the car -->
    <g v-else-if="kind === 'boat'">
      <path d="M0,-18 L44,-27 L198,-27" fill="none" :stroke="deep" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M18,-21 L18,-9" :stroke="deep" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="18" cy="-7" r="3.6" :fill="deep" />
      <path d="M44,-27 L47,-58" :stroke="deep" stroke-width="4" stroke-linecap="round" />
      <rect x="41" y="-64" width="12" height="8" rx="2.5" :fill="deep" />
      <path d="M98,-27 L102,-42 M174,-27 L172,-42" :stroke="deep" stroke-width="3.5" stroke-linecap="round" />
      <path fill="#D23B30" d="M40,-76 L200,-76 L200,-46 Q200,-42 196,-42 L104,-42 Q66,-44 40,-76 Z" />
      <path fill="#FFFFFF" d="M40,-76 L200,-76 L200,-56 L61.5,-56 Q49.9,-63.8 40,-76 Z" />
      <path d="M55,-65 L200,-65" :stroke="accent" stroke-width="3.5" />
      <path d="M56,-76 L56,-83 L98,-83" fill="none" stroke="#C6D4E3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <path :fill="glass" d="M124,-76 L132,-93 L154,-93 L158,-76 Z" />
      <path d="M124,-76 L132,-93 L154,-93" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round" />
      <rect x="196" y="-88" width="16" height="17" rx="5" :fill="deep" />
      <rect x="201" y="-72" width="6" height="34" rx="2" :fill="deep" />
      <path d="M201,-40 L214,-43 L214,-35 Z" :fill="deep" />
      <rect x="186" y="-34" width="8" height="6" rx="2" fill="#E2574C" />
      <circle cx="128" cy="-15" r="15" :fill="deep" />
      <circle cx="128" cy="-15" r="6.5" fill="#DCE6F0" />
      <circle cx="128" cy="-15" r="2.2" :fill="deep" />
      <path d="M106,-18 A23,23 0 0 1 150,-18" fill="none" :stroke="body" stroke-width="4" stroke-linecap="round" />
    </g>

    <!-- Horse trailer, with the horse looking out of the front window -->
    <g v-else-if="kind === 'horse'">
      <path d="M0,-18 L40,-26" :stroke="deep" stroke-width="4.5" stroke-linecap="round" />
      <path d="M17,-20 L17,-9" :stroke="deep" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="17" cy="-7" r="3.6" :fill="deep" />
      <path
        :fill="body"
        d="M36,-42 L36,-90 Q36,-116 62,-118 L190,-118 Q204,-118 204,-104 L204,-36 Q204,-24 192,-24 L140.3,-24 A20,20 0 0 0 103.7,-24 L50,-24 Q36,-24 36,-38 Z"
      />
      <path fill="#FFFFFF" d="M36,-62 L36,-90 Q36,-116 62,-118 L190,-118 Q204,-118 204,-104 L204,-62 Z" />
      <rect x="36" y="-66" width="168" height="3.5" :fill="accent" />
      <rect x="52" y="-106" width="42" height="28" rx="7" :fill="glass" />
      <path fill="#A86F45" d="M94,-78 L80,-78 Q76,-86 69,-88 L60,-90 Q55,-91 56,-95 Q58,-99 64,-99 L72,-100 Q80,-101 85,-98 L94,-92 Z" />
      <path fill="#A86F45" d="M75,-99 L78,-105 L81,-99 Z" />
      <path d="M85,-98 Q91,-94 93,-88" fill="none" stroke="#6E4528" stroke-width="3" stroke-linecap="round" />
      <circle cx="69" cy="-95" r="1.4" :fill="deep" />
      <circle cx="58.5" cy="-93" r="1" fill="#6E4528" />
      <rect x="110" y="-106" width="40" height="7" rx="3.5" fill="#E3EAF2" />
      <rect x="164" y="-110" width="32" height="80" rx="6" fill="none" stroke="#C6D4E3" stroke-width="2" />
      <rect x="198.5" y="-44" width="5.5" height="8" rx="2.2" fill="#E2574C" />
      <circle cx="122" cy="-16" r="16" :fill="deep" />
      <circle cx="122" cy="-16" r="7" fill="#DCE6F0" />
      <circle cx="122" cy="-16" r="2.3" :fill="deep" />
    </g>

    <!-- Closed box trailer, as in the logo -->
    <g v-else>
      <path d="M0,-18 L40,-24" :stroke="deep" stroke-width="4.5" stroke-linecap="round" />
      <path d="M17,-20 L17,-9" :stroke="deep" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="17" cy="-7" r="3.6" :fill="deep" />
      <path
        :fill="body"
        d="M34,-88 Q34,-104 50,-104 L184,-104 Q200,-104 200,-88 L200,-38 Q200,-24 186,-24 L138.3,-24 A20,20 0 0 0 101.7,-24 L48,-24 Q34,-24 34,-38 Z"
      />
      <rect x="34" y="-58" width="166" height="3.5" :fill="accent" />
      <path d="M150,-98 L150,-62" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="2" />
      <rect x="194.5" y="-48" width="5.5" height="8" rx="2.2" fill="#E2574C" />
      <circle cx="120" cy="-16" r="16" :fill="deep" />
      <circle cx="120" cy="-16" r="7" fill="#DCE6F0" />
      <circle cx="120" cy="-16" r="2.3" :fill="deep" />
    </g>
  </g>
</template>

<script setup>
defineProps({
  // One of TRAILER_KINDS in lib/trailer-kinds.js
  kind: { type: String, default: 'caravan' },
  body: { type: String, default: '#1D395E' },
  deep: { type: String, default: '#14283F' },
  glass: { type: String, default: '#CFE2F2' },
  accent: { type: String, default: '#1F5FA9' },
})
</script>
