<template>
  <!-- Side view, nose to the left. Origin: front bumper on the ground. Tow ball at x=196. -->
  <g>
    <rect x="182" y="-19.5" width="12" height="4" rx="2" :fill="deep" />
    <circle cx="196" cy="-18" r="3.4" :fill="deep" />
    <path
      :fill="body"
      d="M8,-12 C3,-12 0,-15 0,-20 L0,-30 C0,-38 5,-43 14,-45 L50,-52 C54,-53 57,-55 60,-58 L78,-74 C81,-77 86,-78 91,-78 L140,-78 C152,-78 160,-74 165,-66 L178,-44 C181,-39 184,-34 184,-28 L184,-20 C184,-15 181,-12 176,-12 L162.4,-12 A21,21 0 1 0 121.6,-12 L60.4,-12 A21,21 0 1 0 19.6,-12 Z"
    />
    <path :fill="glass" d="M67,-53 L81,-68.5 Q83,-70.5 86,-70.5 L103,-70.5 Q105,-70.5 105,-68.5 L105,-55 Q105,-53 103,-53 Z" />
    <path :fill="glass" d="M111,-68.5 Q111,-70.5 113,-70.5 L140,-70.5 Q150,-70.5 155,-63 L160.5,-55.5 Q162,-53 159,-53 L113,-53 Q111,-53 111,-55 Z" />
    <rect x="114" y="-46" width="11" height="2.6" rx="1.3" :fill="glass" opacity="0.55" />
    <rect x="0" y="-41" width="7" height="6.5" rx="2.5" fill="#FFD95A" />
    <rect x="178.5" y="-39" width="5.5" height="7" rx="2.2" fill="#E2574C" />
    <g v-for="x in [40, 142]" :key="x">
      <circle :cx="x" cy="-17" r="17" :fill="deep" />
      <circle :cx="x" cy="-17" r="7.5" fill="#DCE6F0" />
      <circle :cx="x" cy="-17" r="2.4" :fill="deep" />
    </g>
  </g>
</template>

<script setup>
defineProps({
  body: { type: String, default: '#1D395E' },
  deep: { type: String, default: '#14283F' },
  glass: { type: String, default: '#CFE2F2' },
})
</script>
