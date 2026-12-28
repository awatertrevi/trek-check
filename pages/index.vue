<template>
  <div>
    <section class="hero">
      <div class="mx-auto max-w-3xl px-5 pt-5 text-center sm:px-8 sm:pt-8">
        <h1 class="text-balance text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl sm:leading-[1.06]">
          Mag je deze aanhangwagen trekken met jouw rijbewijs?
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-navy-deep/75 sm:text-lg sm:leading-relaxed">
          Vul de kentekens van je auto en je aanhangwagen of caravan in. TrekCheck haalt de gewichten op bij de RDW en rekent gratis uit of je de combinatie mag rijden.
        </p>
      </div>

      <HeroScene class="scene" :verdict="verdict" :trailer-kind="trailerKind" />

      <!-- The form is the ground the combination stands on. -->
      <div class="deck-wrap px-4 sm:px-8">
        <form class="deck" novalidate @submit.prevent="checkVehicles">
          <div class="grid grid-cols-2 gap-3 sm:gap-6">
            <div>
              <LicensePlate
                v-model="carLicensePlate"
                label="Kenteken auto"
                placeholder="XX-XXX-X"
                :disabled="locked || loading"
              />
              <p v-if="carInfo" class="vehicle-caption">
                <strong>{{ carInfo.handelsbenaming }}</strong>
                max. {{ formatKg(carInfo.gewicht) }}
              </p>
            </div>
            <div>
              <LicensePlate
                v-model="caravanLicensePlate"
                label="Kenteken aanhanger"
                placeholder="XX-XXX-X"
                :disabled="locked || loading"
              />
              <p v-if="trailerInfo" class="vehicle-caption">
                <strong>{{ trailerInfo.handelsbenaming }}</strong>
                max. {{ formatKg(trailerInfo.gewicht) }}
              </p>
            </div>
          </div>

          <LicensePicker
            v-model="selectedLicense"
            class="mt-6"
            label="Jouw rijbewijs"
            :disabled="locked || loading"
            :options="licenses"
          />

          <p v-if="formError" class="form-error" role="alert">
            <svg class="mt-0.5 h-5 w-5 flex-none" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10,1.6 L19,17.6 H1 Z" fill="#D23B30" stroke="#D23B30" stroke-width="1.6" stroke-linejoin="round" />
              <path d="M10,7.4 V11.8" stroke="#fff" stroke-width="2" stroke-linecap="round" />
              <circle cx="10" cy="14.6" r="1.2" fill="#fff" />
            </svg>
            <span>{{ formError }}</span>
          </p>

          <button v-if="!locked" type="submit" class="btn-primary mt-6 w-full" :disabled="loading">
            {{ loading ? 'Gewichten ophalen bij de RDW…' : 'Check combinatie' }}
          </button>

          <div ref="resultPanel" aria-live="polite">
            <div v-if="result !== null" class="result" :class="result ? 'is-allowed' : 'is-denied'">
              <div class="result-verdict">
                <svg class="h-11 w-11 flex-none" viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="22" :fill="result ? '#37A761' : '#D23B30'" />
                  <path
                    v-if="result"
                    d="M12.5,22.5 L19.5,29.5 L32,15.5"
                    fill="none"
                    stroke="#fff"
                    stroke-width="4.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path v-else d="M14.5,14.5 L29.5,29.5 M29.5,14.5 L14.5,29.5" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" />
                </svg>
                <h2 class="text-xl font-extrabold leading-tight text-navy-deep sm:text-2xl">
                  <template v-if="result">Ja, deze combinatie mag je rijden met rijbewijs {{ selectedLicense }}.</template>
                  <template v-else>Nee, deze combinatie mag je niet rijden met rijbewijs {{ selectedLicense }}.</template>
                </h2>
              </div>

              <WeightMeter class="mt-6" :total="totalWeight" :limit="allowedWeight" :licence="selectedLicense" />

              <ul class="mt-6 space-y-2.5">
                <li v-for="line in resultLines" :key="line.text" class="result-line">
                  <svg class="mt-0.5 h-5 w-5 flex-none" viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="10" r="10" :fill="line.ok ? '#E6F5EC' : '#FCEBE9'" />
                    <path
                      v-if="line.ok"
                      d="M5.8,10.4 L8.8,13.4 L14.4,7"
                      fill="none"
                      stroke="#23774A"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path v-else d="M6.8,6.8 L13.2,13.2 M13.2,6.8 L6.8,13.2" fill="none" stroke="#A52A21" stroke-width="2.2" stroke-linecap="round" />
                  </svg>
                  <span><span class="sr-only">{{ line.ok ? 'In orde:' : 'Niet in orde:' }}</span> {{ line.text }}</span>
                </li>
              </ul>

              <button type="button" class="btn-quiet mt-7" @click="resetForm">Opnieuw beginnen</button>
            </div>
          </div>
        </form>
      </div>
    </section>

    <section v-if="blogPosts.length" class="mx-auto mt-20 w-full max-w-5xl px-5 sm:px-8" aria-labelledby="meer-weten">
      <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id="meer-weten" class="text-2xl font-extrabold text-navy sm:text-3xl">Meer weten over rijbewijzen en aanhangers</h2>
        <NuxtLink to="/blog" class="text-link text-[15px]">Alle artikelen</NuxtLink>
      </div>
      <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <BlogCard v-for="post in blogPosts" :key="post.slug" :post="post" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue';
import axios from 'axios';
import licenses from '@/lib/driving-licenses.js';
import { validateVehicleCombination } from '@/lib/vehicle-validation.js';

// SEO meta tags
useSeoMeta({
  title: 'TrekCheck - Controleer of je de combinatie mag rijden met jouw rijbewijs',
  ogTitle: 'TrekCheck - Gratis Rijbewijs & Aanhangwagen Combinatie Checker',
  description: 'Gratis online tool om te controleren of je auto/aanhangwagen combinatie mag rijden met jouw rijbewijs. Gebruikt officiële RDW data voor betrouwbare resultaten.',
  ogDescription: 'Controleer direct of je auto/aanhangwagen combinatie toegestaan is met jouw rijbewijs. Gebruikt officiële RDW kenteken data.',
  ogImage: 'https://trek-check.nl/caravan.jpg',
  twitterCard: 'summary_large_image',
})

const { data: posts } = await useAsyncData('blog-posts', () => $fetch('/blog-posts.json'));
const blogPosts = computed(() => (posts.value || []).slice(0, 3));

const selectedLicense = ref('');
const carLicensePlate = ref('');
const caravanLicensePlate = ref('');
const result = ref(null);
const totalWeight = ref(0);
const allowedWeight = ref(0);
const validationErrors = ref([]);
const validationSuccess = ref([]);
const locked = ref(false); // inputs are frozen while a result is on screen
const loading = ref(false);
const formError = ref('');
const carInfo = ref(null);
const trailerInfo = ref(null);
const trailerKind = ref('caravan');
const resultPanel = ref(null);

const verdict = computed(() => (result.value === null ? null : result.value ? 'allowed' : 'denied'));

// The validation messages carry their own emoji; the page draws its own marks instead.
const stripMark = (message) => message.replace(/^[✅❌]\s*/u, '');
const resultLines = computed(() => [
  ...validationErrors.value.map((text) => ({ ok: false, text: stripMark(text) })),
  ...validationSuccess.value.map((text) => ({ ok: true, text: stripMark(text) })),
]);

const formatKg = (kg) => `${Number(kg).toLocaleString('nl-NL')} kg`;

// RDW "inrichting" decides which trailer the illustration shows.
const trailerKindFor = (vehicle) => {
  const body = (vehicle.inrichting || '').toLowerCase();
  if (body.includes('caravan') || body.includes('kampeer')) return 'caravan';
  if (body.includes('open')) return 'open';
  return 'closed';
};

const fetchVehicleDetails = async (licensePlate) => {
  try {
    const response = await axios.get(`https://opendata.rdw.nl/resource/m9d7-ebf2.json?Kenteken=${licensePlate}`);
    return response.data[0]; // Assumes the first object contains the desired data
  } catch (error) {
    console.error("Error fetching vehicle details:", error);
    return null;
  }
};

const checkVehicles = async () => {
  if (locked.value || loading.value) return;

  if (!selectedLicense.value || !carLicensePlate.value || !caravanLicensePlate.value) {
    formError.value = 'Vul beide kentekens in en kies je rijbewijs.';
    return;
  }

  formError.value = '';
  loading.value = true;

  const [carData, caravanData] = await Promise.all([
    fetchVehicleDetails(carLicensePlate.value.replace(/-/g, '')),
    fetchVehicleDetails(caravanLicensePlate.value.replace(/-/g, '')),
  ]);

  loading.value = false;

  if (carData && caravanData) {
    const licenseInfo = licenses.find(l => l.type === selectedLicense.value);
    const validationResult = validateVehicleCombination(carData, caravanData, licenseInfo);

    // Update reactive values
    result.value = validationResult.isValid;
    totalWeight.value = validationResult.totalWeight;
    allowedWeight.value = validationResult.allowedWeight;
    validationErrors.value = validationResult.errors;
    validationSuccess.value = validationResult.success;
    carInfo.value = validationResult.carInfo;
    trailerInfo.value = validationResult.trailerInfo;
    trailerKind.value = trailerKindFor(caravanData);
    locked.value = true;

    await nextTick();
    resultPanel.value?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    const missing = [
      !carData && carLicensePlate.value,
      !caravanData && caravanLicensePlate.value,
    ].filter(Boolean);
    formError.value = missing.length === 2
      ? `De RDW kent de kentekens ${missing[0]} en ${missing[1]} niet. Controleer of je ze goed hebt overgenomen.`
      : `De RDW kent het kenteken ${missing[0]} niet. Controleer of je het goed hebt overgenomen.`;
  }
};

const resetForm = () => {
  // Reset all form values to initial state
  selectedLicense.value = '';
  carLicensePlate.value = '';
  caravanLicensePlate.value = '';
  result.value = null;
  totalWeight.value = 0;
  allowedWeight.value = 0;
  validationErrors.value = [];
  validationSuccess.value = [];
  carInfo.value = null;
  trailerInfo.value = null;
  trailerKind.value = 'caravan';
  formError.value = '';
  locked.value = false;
};
</script>

<style scoped>
.hero {
  --scene-h: 220px;
}

.scene {
  margin-top: -6px;
}

/*
  Pull the form up so the wheels rest on its top edge: they sit 30 of the scene's 300 units
  above its bottom. The scene scales with its height, or with its width (2400 units) once the
  window is wider than that, hence the 1.25vw.
*/
.deck-wrap {
  position: relative;
  margin-top: calc(-1 * max(var(--scene-h) * 0.1, 1.25vw));
}

.deck {
  max-width: 640px;
  margin: 0 auto;
  padding: 22px 16px 20px;
  border-top: 7px solid #1d395e;
  border-radius: 6px 6px 20px 20px;
  background: #fff;
  box-shadow: 0 1px 0 rgba(29, 57, 94, 0.06), 0 18px 40px -18px rgba(29, 57, 94, 0.35);
}

.vehicle-caption {
  display: flex;
  flex-direction: column;
  margin-top: 8px;
  font-size: 13.5px;
  line-height: 1.35;
  color: #5b6f8a;
  font-variant-numeric: tabular-nums;
}

.vehicle-caption strong {
  color: #14283f;
  font-weight: 700;
}

.form-error {
  display: flex;
  gap: 10px;
  margin-top: 20px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #fcebe9;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  color: #7c1f18;
}

.result {
  margin-top: 26px;
  padding-top: 24px;
  border-top: 2px dashed #d5e0ec;
}

.result-verdict {
  display: flex;
  align-items: center;
  gap: 14px;
}

.result-line {
  display: flex;
  gap: 10px;
  font-size: 15px;
  line-height: 1.45;
  color: #14283f;
}

@media (min-width: 640px) {
  .hero {
    --scene-h: 320px;
  }

  .scene {
    margin-top: -22px;
  }

  .deck {
    padding: 30px 32px 30px;
  }
}

@media (min-width: 1536px) {
  .hero {
    --scene-h: 350px;
  }
}
</style>
