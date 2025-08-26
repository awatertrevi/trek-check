---
title: "Kenteken opzoeken: Hoe gebruik je de RDW database effectief?"
description: "De RDW (Rijksdienst voor het Wegverkeer) beheert de officiële database met gegevens van alle voertuigen die in Nederland zijn geregistreerd. Deze database bevat cruciale informatie over gewichten, afmetingen en technische specificaties van auto's en aanhangwagens."
category: "PRAKTISCHE TIPS"
date: "2024-01-05"
readingTime: "4 min leestijd"
author: "Trevi Awater"
---

<template>
  <div class="min-h-screen bg-gray-100">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <div class="mb-8">
        <NuxtLink to="/blog" class="text-blue-600 hover:text-blue-800 text-sm">
          ← Terug naar blog
        </NuxtLink>
        <div class="mt-4">
          <div class="text-sm text-blue-600 font-semibold mb-2">PRAKTISCHE TIPS</div>
          <h1 class="text-4xl font-bold text-gray-800 mb-4">
            Kenteken opzoeken: Hoe gebruik je de RDW database effectief?
          </h1>
          <div class="flex items-center text-sm text-gray-500 mb-4">
            <span>5 januari 2024</span>
            <span class="mx-2">•</span>
            <span>4 min leestijd</span>
            <span class="mx-2">•</span>
            <span>Door Trevi Awater</span>
          </div>
          <p class="text-xl text-gray-600 leading-relaxed">
            De RDW (Rijksdienst voor het Wegverkeer) beheert de officiële database met gegevens van alle voertuigen die in Nederland zijn geregistreerd. Deze database bevat cruciale informatie over gewichten, afmetingen en technische specificaties van auto's en aanhangwagens.
          </p>
        </div>
      </div>

      <!-- Content -->
      <article class="bg-white rounded-lg shadow-md p-8 prose prose-lg max-w-none">
        <h2>Wat is de RDW database?</h2>
        <p>
          De RDW database bevat betrouwbare en actuele voertuiggegevens rechtstreeks uit het kentekenregister. Omdat deze gegevens officieel geregistreerd zijn, hebben ze ook juridische waarde bij controles. Je vindt er informatie die essentieel is voor veiligheid op de weg, zoals correcte gewichten en technische specificaties, en voor het bepalen van je <em>trekrechten</em> of je met jouw rijbewijs een bepaalde auto-aanhanger combinatie mag rijden.
        </p>

        <h3>Waarom is de RDW database belangrijk?</h3>
        <ul>
          <li><strong>Officiële gegevens:</strong> Betrouwbare en actuele voertuiginformatie rechtstreeks van de RDW</li>
          <li><strong>Juridische waarde:</strong> Deze gegevens worden door overheid en politie gebruikt voor handhaving</li>
          <li><strong>Veiligheid:</strong> Inzicht in correcte gewichten en specificaties voor veilig rijden</li>
          <li><strong>Trekrechten:</strong> Helpt bepalen of je auto-aanhanger combinatie is toegestaan met jouw rijbewijs</li>
        </ul>

        <h2>Welke informatie vind je in de RDW database?</h2>
        <p>
          Voor elk voertuig in de database vind je uitgebreide technische gegevens:
        </p>

        <div class="bg-gray-50 p-4 rounded-lg my-6">
          <h4 class="font-semibold mb-2">📋 Belangrijke gegevens in de RDW database:</h4>
          <ul>
            <li><strong>Massa ledig (kg):</strong> Gewicht van het voertuig zonder inzittenden, bagage of brandstof</li>
            <li><strong>Massa rijklaar (kg):</strong> Gewicht met 90% gevulde tank en een bestuurder van 75 kg, inclusief vloeistoffen en standaarduitrusting</li>
            <li><strong>Maximaal toegestane massa (kg):</strong> Maximum gewicht waarmee mag worden gereden, het volledig beladen voertuig</li>
            <li><strong>Trekgewicht ongeremd (kg):</strong> Maximum gewicht voor aanhangwagen zonder eigen rem</li>
            <li><strong>Trekgewicht geremd (kg):</strong> Maximum gewicht voor aanhangwagen met eigen remsysteem</li>
            <li><strong>Handelsbenaming:</strong> Officiële merk en modelnaam van het voertuig</li>
            <li><strong>Datum eerste toelating:</strong> Wanneer het voertuig voor het eerst is geregistreerd</li>
          </ul>
        </div>

        <h2>Hoe zoek je kentekens op?</h2>
        <p>
          Er zijn verschillende manieren om kentekeninformatie op te zoeken in de RDW database:
        </p>

        <h3>1. Officiële RDW website</h3>
        <p>
          Ga naar de officiële RDW website en gebruik de kentekencheck. Je kunt hier gratis basisinformatie opzoeken over elk Nederlands voertuig. Dit is een snelle manier om de belangrijkste gegevens te zien, zoals gewichten en toelatingsdatum.
        </p>

        <h3>2. RDW Open Data API</h3>
        <p>
          Voor ontwikkelaars en geautomatiseerde systemen biedt RDW een gratis Open Data API voor toegang tot de voertuigdatabase. Dit is wat onze TrekCheck tool gebruikt voor betrouwbare real time gegevens rechtstreeks van de RDW.
        </p>

        <h3>3. Via kentekenchecker apps</h3>
        <p>
          Verschillende websites en apps gebruiken de RDW API om gebruiksvriendelijke interfaces te bieden. Let wel op dat je alleen betrouwbare bronnen gebruikt die werkelijk officiële RDW gegevens tonen. Deze diensten zouden dezelfde data moeten tonen als de RDW kentekencheck.
        </p>

        <h2>Kenteken format begrijpen</h2>
        <p>
          Nederlandse kentekenplaten volgen zogenoemde sidecodes. Hieronder staan de recente en actuele sidecodes met hun format. Dit sluit aan op het overzicht van Kentekenkennis.
        </p>

        <div class="overflow-x-auto my-6">
          <table class="min-w-full bg-white border border-gray-300">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-2 border-b text-left">Sidecode</th>
                <th class="px-4 py-2 border-b text-left">Format</th>
                <th class="px-4 py-2 border-b text-left">Voorbeeld</th>
                <th class="px-4 py-2 border-b text-left">Opmerking</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="px-4 py-2 border-b">7</td>
                <td class="px-4 py-2 border-b">99-XXX-9</td>
                <td class="px-4 py-2 border-b">12-ABC-3</td>
                <td class="px-4 py-2 border-b">Historisch modern format</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-4 py-2 border-b">8</td>
                <td class="px-4 py-2 border-b">9-XXX-99</td>
                <td class="px-4 py-2 border-b">1-ABC-23</td>
                <td class="px-4 py-2 border-b">Historisch modern format</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-b">9</td>
                <td class="px-4 py-2 border-b">XX-999-X</td>
                <td class="px-4 py-2 border-b">AB-123-C</td>
                <td class="px-4 py-2 border-b">In gebruik bij diverse categorieën</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-4 py-2 border-b">10</td>
                <td class="px-4 py-2 border-b">X-999-XX</td>
                <td class="px-4 py-2 border-b">A-123-BC</td>
                <td class="px-4 py-2 border-b">Gebruikt voor personenauto’s tot 2024</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-b">11</td>
                <td class="px-4 py-2 border-b">XXX-99-X</td>
                <td class="px-4 py-2 border-b">ABC-12-D</td>
                <td class="px-4 py-2 border-b">Actueel voor personenauto’s sinds 2024</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-4 py-2 border-b">12</td>
                <td class="px-4 py-2 border-b">X-99-XXX</td>
                <td class="px-4 py-2 border-b">A-12-BCD</td>
                <td class="px-4 py-2 border-b">Actueel bij o.a. bedrijfswagens en speciale reeksen</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-b">13</td>
                <td class="px-4 py-2 border-b">9-XX-999</td>
                <td class="px-4 py-2 border-b">1-AB-234</td>
                <td class="px-4 py-2 border-b">Gerelateerd aan bijzondere series</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-4 py-2 border-b">14</td>
                <td class="px-4 py-2 border-b">999-XX-9</td>
                <td class="px-4 py-2 border-b">123-AB-4</td>
                <td class="px-4 py-2 border-b">Gerelateerd aan bijzondere series</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Sidecode 10 had voor personenauto’s het format <em>X-999-XX</em>. Sinds 2024 worden nieuwe personenauto’s uitgegeven in sidecode 11 met het format <em>XXX-99-X</em>. Voor andere voertuigcategorieën lopen soms andere sidecodes parallel, zoals sidecode 12 bij lichte bedrijfsauto’s.
        </p>

        <h2>Praktische tips voor kenteken opzoeken</h2>

        <div class="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
          <h4 class="text-blue-800 font-semibold">💡 Pro tips:</h4>
          <ul class="text-blue-700 mt-2">
            <li>Controleer altijd of je het kenteken juist noteert, vermijd vreemde leestekens</li>
            <li>Let op het verschil tussen het cijfer 0 en de letter O, die lijken op elkaar</li>
            <li>Gebruik geen streepjes bij het invoeren van het kenteken, voer <code>12AB34</code> in plaats van <code>12-AB-34</code> in</li>
            <li>Controleer de datum van de voertuiggegevens, recente wijzigingen kunnen kort na afgifte ontbreken</li>
            <li>Bij twijfel kun je altijd de kentekencard van het voertuig raadplegen</li>
          </ul>
        </div>

        <h2>Wat betekenen de gewichten?</h2>
        <p>
          De verschillende gewichtsbegrippen in de RDW database kunnen verwarrend zijn. Hieronder lichten we ze toe:
        </p>

        <h3>Massa ledig vs. massa rijklaar</h3>
        <ul>
          <li><strong>Massa ledig voertuig:</strong> Het voertuig in lege toestand, dus zonder passagiers, bagage of brandstof.</li>
          <li><strong>Massa rijklaar:</strong> Het voertuig in rijklare toestand met alle benodigde vloeistoffen, bijna volle tank en een standaard bestuurdersgewicht van 75 kg.</li>
          <li><strong>Praktisch gebruik:</strong> Ga uit van de massa rijklaar voor realistische berekeningen, omdat hierin die extra massa al is verdisconteerd.</li>
        </ul>

        <h3>Trekgewichten interpreteren</h3>
        <ul>
          <li><strong>Ongeremd:</strong> Toegestane massa van een kleine aanhangwagen zonder eigen remmen, vaak tot 750 kg.</li>
          <li><strong>Geremd:</strong> Toegestane massa van een aanhangwagen met eigen remsysteem, veel hoger dan ongeremd.</li>
          <li><strong>Belangrijk:</strong> In de praktijk is het geremde trekgewicht meestal het relevante getal, omdat voor zwaardere aanhangwagens een remsysteem verplicht is.</li>
        </ul>

        <h2>Veelgemaakte fouten bij kenteken opzoeken</h2>
        
        <div class="bg-red-50 border-l-4 border-red-400 p-4 my-6">
          <h4 class="text-red-800 font-semibold">⚠️ Vermijd deze fouten:</h4>
          <ul class="text-red-700 mt-2">
            <li>Verkeerde interpretatie van massa ledig vs. maximaal toegestane massa, haal deze niet door elkaar</li>
            <li>Vergeten dat ook bagage, passagiers en accessoires meetellen in het totaalgewicht van het voertuig</li>
            <li>Alleen naar de auto kijken en de aanhangwagen vergeten te controleren, beide zijn belangrijk voor trekcombinaties</li>
            <li>Verwarring tussen ongeremd en geremd trekgewicht, gebruik het juiste getal</li>
            <li>Vertrouwen op verouderde of niet officiële gegevens, gebruik altijd de actuele RDW data als bron</li>
          </ul>
        </div>

        <h2>TrekCheck: Eenvoudige kentekencontrole</h2>
        <p>
          Onze TrekCheck tool maakt het opzoeken van kentekens en het controleren van voertuig combinaties eenvoudig. We gebruiken de officiële RDW Open Data API voor directe resultaten, zodat we meteen kunnen bepalen of jouw auto en aanhangwagen combinatie is toegestaan met jouw rijbewijs.
        </p>

        <div class="bg-green-50 border border-green-200 rounded-lg p-6 my-8">
          <h3 class="text-green-800 font-semibold mb-2">✅ Voordelen van TrekCheck</h3>
          <ul class="text-green-700">
            <li>Officiële RDW gegevens in real time, altijd up to date</li>
            <li>Automatische berekening of jouw combinatie mag, B of BE rijbewijs</li>
            <li>Duidelijke uitleg bij elke controle, zodat je begrijpt waarom iets wel of niet mag</li>
            <li>Geen registratie of betaling vereist, volledig gratis te gebruiken</li>
            <li>Altijd de meest actuele informatie dankzij de RDW koppeling</li>
          </ul>
          <NuxtLink 
            to="/"
            class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors inline-block mt-4"
          >
            Probeer TrekCheck nu gratis
          </NuxtLink>
        </div>

        <h2>Conclusie</h2>
        <p>
          De RDW database is een onmisbaar hulpmiddel voor elke automobilist die met aanhangwagens wil rijden. Door te begrijpen hoe je deze gegevens correct interpreteert, kun je veilig en legaal de weg op. Gebruik tools zoals TrekCheck om het proces te vereenvoudigen en fouten te voorkomen, zo weet je zeker dat je combinatie binnen de regels valt en kun je met een gerust hart op pad.
        </p>
      </article>
    </div>
  </div>
</template>

<script setup>
// SEO meta tags
useSeoMeta({
  title: 'Kenteken opzoeken RDW database: Complete handleiding | TrekCheck',
  ogTitle: 'RDW kenteken opzoeken: Officiële voertuiggegevens controleren',
  description: 'Leer hoe je kentekens opzoekt in de RDW database. Complete gids voor het vinden van gewichten, trekrechten en technische gegevens van voertuigen.',
  ogDescription: 'Complete handleiding voor het opzoeken van kentekens in de RDW database. Vind gewichten, trekrechten en officiële voertuiggegevens.',
  ogImage: 'https://trek-check.nl/caravan.jpg',
  twitterCard: 'summary_large_image',
  keywords: 'kenteken opzoeken, RDW database, voertuiggegevens, trekgewicht controleren, massa voertuig, kenteken checker',
})
</script>

