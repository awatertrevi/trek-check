<template>
  <!--
    The combination stands on the bottom-centre of this scene: wheels touch y=270 of 300,
    so whatever sits below can pull itself up by 10% of the scene height and become the ground.
    preserveAspectRatio "slice" keeps the vehicles the same size and crops the landscape sideways.
  -->
  <svg
    class="hero-scene"
    viewBox="0 0 2400 300"
    preserveAspectRatio="xMidYMax slice"
    role="img"
    :aria-label="label"
  >
    <defs>
      <linearGradient id="hs-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#B4D897" />
        <stop offset="0.5" stop-color="#C9E3B3" />
        <stop offset="1" stop-color="#DDEDD0" stop-opacity="0" />
      </linearGradient>
      <g id="hs-cloud">
        <path fill="#FFFFFF" d="M18,40 a18,18 0 0 1 4,-35.5 a26,26 0 0 1 49,-6 a20,20 0 0 1 33,13 a15,15 0 0 1 -2,28.5 Z" />
      </g>
      <g id="hs-poplar">
        <rect x="-1.5" y="-12" width="3" height="12" fill="#7A6652" />
        <ellipse cx="0" cy="-40" rx="8" ry="32" />
      </g>
      <g id="hs-willow">
        <rect x="-3" y="-17" width="6" height="17" rx="1.5" fill="#7A6652" />
        <circle cx="0" cy="-24" r="12" fill="#A9CE84" />
        <path d="M-9,-22 L-13,-10 M0,-20 L0,-8 M9,-22 L13,-10" stroke="#8DBB6B" stroke-width="2" stroke-linecap="round" />
      </g>
      <g id="hs-turbine">
        <path d="M-2,0 L-1,-86 L1,-86 L2,0 Z" fill="#FFFFFF" />
        <g transform="translate(0 -86)">
          <path d="M0,0 L-3,-30 L0,-34 L3,-30 Z" fill="#FFFFFF" />
          <path d="M0,0 L-3,-30 L0,-34 L3,-30 Z" fill="#FFFFFF" transform="rotate(120)" />
          <path d="M0,0 L-3,-30 L0,-34 L3,-30 Z" fill="#FFFFFF" transform="rotate(240)" />
          <circle r="3" fill="#E8F0F7" />
        </g>
      </g>
      <g id="hs-cow">
        <path d="M3,-8 L3,0 M8,-8 L8,0 M19,-8 L19,0 M24,-8 L24,0" stroke="#14283F" stroke-width="2.2" stroke-linecap="round" />
        <rect x="0" y="-19" width="27" height="13" rx="5" fill="#FFFFFF" />
        <path d="M7,-19 h7 q3,6 -2,8 q-6,0 -5,-8 Z M19,-12 q5,-2 8,1 v2 q0,3 -3,3 h-4 q-3,-3 -1,-6 Z" fill="#14283F" />
        <rect x="-8" y="-22" width="10" height="9" rx="3.5" fill="#FFFFFF" />
        <rect x="-9" y="-17" width="5" height="4.5" rx="2" fill="#F3B8C4" />
      </g>
    </defs>

    <!-- Sky -->
    <use href="#hs-cloud" x="250" y="62" />
    <use href="#hs-cloud" x="640" y="24" transform="translate(640 24) scale(0.7) translate(-640 -24)" />
    <use href="#hs-cloud" x="1010" y="52" transform="translate(1010 52) scale(0.62) translate(-1010 -52)" />
    <use href="#hs-cloud" x="1330" y="16" transform="translate(1330 16) scale(0.9) translate(-1330 -16)" />
    <use href="#hs-cloud" x="1760" y="70" transform="translate(1760 70) scale(0.75) translate(-1760 -70)" />
    <use href="#hs-cloud" x="2100" y="30" />

    <!-- Far horizon -->
    <g fill="#A8C9B0">
      <ellipse cx="90" cy="190" rx="70" ry="13" />
      <ellipse cx="470" cy="190" rx="90" ry="11" />
      <ellipse cx="760" cy="190" rx="60" ry="9" />
      <ellipse cx="1140" cy="190" rx="110" ry="10" />
      <ellipse cx="1640" cy="190" rx="80" ry="12" />
      <ellipse cx="1990" cy="190" rx="120" ry="10" />
      <ellipse cx="2330" cy="190" rx="80" ry="13" />
    </g>
    <use href="#hs-turbine" x="300" y="190" />
    <use href="#hs-turbine" x="372" y="190" transform="translate(372 190) scale(0.8) translate(-372 -190)" />
    <use href="#hs-turbine" x="2240" y="190" transform="translate(2240 190) scale(0.85) translate(-2240 -190)" />

    <!-- Church -->
    <g transform="translate(1690 190)">
      <rect x="0" y="-20" width="36" height="20" fill="#8FA3BA" />
      <path d="M-2,-20 L18,-34 L38,-20 Z" fill="#6F86A3" />
      <rect x="-12" y="-44" width="13" height="44" fill="#8FA3BA" />
      <path d="M-13.5,-44 L-5.5,-72 L2.5,-44 Z" fill="#6F86A3" />
    </g>

    <!-- Fields -->
    <rect x="0" y="190" width="2400" height="110" fill="url(#hs-field)" />
    <rect x="0" y="190" width="2400" height="7" fill="#9CCB80" opacity="0.75" />
    <path d="M0,214 H2400" stroke="#A8D0EC" stroke-width="3.5" />
    <path d="M0,238 H2400" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2" />

    <!-- Farm -->
    <g transform="translate(560 192)">
      <circle cx="-22" cy="-20" r="17" fill="#6FA85F" />
      <rect x="-24" y="-8" width="3.5" height="8" fill="#7A6652" />
      <rect x="0" y="-20" width="52" height="20" fill="#FFFFFF" />
      <path d="M-5,-20 L8,-42 L44,-42 L57,-20 Z" fill="#C2664A" />
      <rect x="20" y="-13" width="10" height="13" fill="#5F9A52" />
      <rect x="6" y="-13" width="8" height="7" fill="#CFE2F2" />
      <rect x="37" y="-13" width="8" height="7" fill="#CFE2F2" />
      <circle cx="78" cy="-15" r="13" fill="#86B873" />
      <rect x="76.5" y="-5" width="3" height="5" fill="#7A6652" />
    </g>

    <!-- Windmill -->
    <g>
      <path d="M940,192 L980,192 L971,128 L949,128 Z" fill="#C2775B" />
      <path d="M940,192 L980,192 L978,178 L942,178 Z" fill="#A95F46" />
      <rect x="955" y="176" width="10" height="16" rx="5" fill="#14283F" />
      <rect x="956" y="146" width="8" height="10" rx="1.5" fill="#FBE9A6" />
      <path d="M946,129 Q960,104 974,129 Z" fill="#1D395E" />
      <g class="sails">
        <g v-for="angle in [18, 108, 198, 288]" :key="angle" :transform="`translate(960 117) rotate(${angle})`">
          <path d="M0,0 V-50" stroke="#1D395E" stroke-width="3" stroke-linecap="round" />
          <rect x="1.5" y="-50" width="9" height="36" fill="#FFFFFF" fill-opacity="0.7" stroke="#1D395E" stroke-width="1.6" />
          <path d="M1.5,-38 h9 M1.5,-26 h9" stroke="#1D395E" stroke-width="1.2" />
        </g>
      </g>
      <circle cx="960" cy="117" r="4" fill="#14283F" />
    </g>

    <!-- Poplars -->
    <g>
      <use href="#hs-poplar" x="1420" y="192" fill="#5F9A52" />
      <use href="#hs-poplar" x="1442" y="192" fill="#6FA85F" />
      <use href="#hs-poplar" x="1464" y="192" fill="#5F9A52" />
      <use href="#hs-poplar" x="1486" y="192" fill="#6FA85F" />
      <use href="#hs-poplar" x="1508" y="192" fill="#5F9A52" />
      <use href="#hs-poplar" x="120" y="192" fill="#6FA85F" />
      <use href="#hs-poplar" x="142" y="192" fill="#5F9A52" />
      <use href="#hs-poplar" x="164" y="192" fill="#6FA85F" />
    </g>

    <!-- Pollard willows along the ditch -->
    <use href="#hs-willow" x="1880" y="216" />
    <use href="#hs-willow" x="1930" y="216" />
    <use href="#hs-willow" x="1980" y="216" />
    <use href="#hs-willow" x="2030" y="216" />
    <use href="#hs-willow" x="720" y="216" />
    <use href="#hs-willow" x="770" y="216" />

    <!-- Cows -->
    <use href="#hs-cow" x="850" y="246" />
    <use href="#hs-cow" x="1570" y="240" />
    <use href="#hs-cow" x="1640" y="252" transform="translate(1640 252) scale(-1 1) translate(-1640 -252)" />
    <use href="#hs-cow" x="430" y="244" />
    <use href="#hs-cow" x="2140" y="248" transform="translate(2140 248) scale(-1 1) translate(-2140 -248)" />

    <!-- The combination: 404 wide, centred on x=1200 -->
    <g transform="translate(998 270)">
      <SceneCar />
      <SceneTrailer :kind="trailerKind" transform="translate(196 0)" />
    </g>

    <!-- Verdict, where the logo carries its check mark -->
    <g v-if="verdict" :key="verdict" class="verdict" transform="translate(1194 128)">
      <g class="verdict-pop">
        <circle r="34" fill="#FFFFFF" />
        <path
          v-if="verdict === 'allowed'"
          d="M-16,1 L-5,12 L17,-12"
          fill="none"
          stroke="#37A761"
          stroke-width="9"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          v-else
          d="M-12,-12 L12,12 M12,-12 L-12,12"
          fill="none"
          stroke="#D23B30"
          stroke-width="9"
          stroke-linecap="round"
        />
      </g>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // null | 'allowed' | 'denied'
  verdict: { type: String, default: null },
  // One of TRAILER_KINDS in lib/trailer-kinds.js
  trailerKind: { type: String, default: 'caravan' },
})

const label = computed(() => {
  const trailer = {
    caravan: 'een caravan',
    open: 'een open aanhangwagen',
    closed: 'een gesloten aanhangwagen',
    boat: 'een boottrailer met een sloep',
    horse: 'een paardentrailer',
  }[props.trailerKind] || 'een aanhangwagen'
  const verdict = { allowed: ' Deze combinatie is toegestaan.', denied: ' Deze combinatie is niet toegestaan.' }[props.verdict] || ''
  return `Een auto met ${trailer} in een polderlandschap met een molen.${verdict}`
})
</script>

<style scoped>
.hero-scene {
  display: block;
  width: 100%;
  height: var(--scene-h, 300px);
}

.sails {
  transform-origin: 960px 117px;
  animation: sails-turn 36s linear infinite;
}

.verdict-pop {
  animation: verdict-pop 420ms cubic-bezier(0.2, 1.4, 0.4, 1) both;
}

@keyframes sails-turn {
  to {
    transform: rotate(360deg);
  }
}

@keyframes verdict-pop {
  from {
    transform: scale(0.2);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sails,
  .verdict-pop {
    animation: none;
  }
}
</style>
