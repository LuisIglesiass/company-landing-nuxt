<script setup>
import ArticleDark from '@/components/articles/ArticleDark.vue'
import ArticleWithImage from '@/components/articles/ArticleWithImage.vue'
import Hero from '@/components/home/Hero.vue'
import Footer from '@/components/layout/Footer.vue'
import Schlagzeilen from '@/components/sidebar/Schlagzeilen.vue'
import SmallTeasersList from '@/components/sidebar/SmallTeasersList.vue'

useHead({ title: 'Company Landing' })

const mainArticles = [
  {
    id: 1,
    imageSrc: '/img/article-pic1.png',
    imageAlt: 'Article lead image',
    datetime: '2025-06-21',
    dateLabel: '15/15 21.06.2025',
    tag: 'Technologie',
    title: '26/35 SemiBold HKCM-Wochenvorschau: Zentrale Wirtschaftsdaten aus Deutschland, Eurozone und Übersee im Fokus',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    linkHref: '#',
    linkLabel: 'Link-17-17-medium',
  },
  {
    id: 2,
    dark: true,
    datetime: '2025-06-21',
    dateLabel: '15/15 21.06.2025',
    tag: 'Technologie',
    title: '26/35 SemiBold Keine Gefahr für Taiwan? Trump kündigt Handels-abkommen mit China an',
    body: 'Donald Trump spielt das Risiko einer chinesischen Invasion Taiwans herunter und verspricht stattdessen ein „starkes Handelsabkommen“ mit Peking.',
    linkHref: '#',
    linkLabel: 'Zum Artikel',
    author: 'Esma Sakalli',
  },
  {
    id: 3,
    imageSrc: '/img/article-pic2.png',
    imageAlt: 'Article lead image',
    datetime: '2025-06-21',
    dateLabel: '15/15 21.06.2025',
    tag: 'Technologie',
    title: '26/35 SemiBold HKCM-Wochenvorschau …',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    linkHref: '#',
    linkLabel: 'Link-17-17-medium',
  },
]

const schlagzeilenItems = [
  {
    id: 1,
    meta: '14/35 Regular 21.06.2025',
    title: '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 2,
    meta: '14/35 Regular 21.06.2025',
    title: '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 3,
    meta: '14/35 Regular 21.06.2025',
    title: '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 4,
    meta: '14/35 Regular 21.06.2025',
    title: '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body: 'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
]

const smallTeasers = [
  {
    id: 1,
    imageSrc: '/img/small-card-picture.png',
    imageAlt: '',
    timeLabel: 'Vor 31 Minuten',
    title: 'Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop',
  },
  {
    id: 2,
    imageSrc: '/img/small-card-picture.png',
    imageAlt: '',
    timeLabel: 'Vor 31 Minuten',
    title: 'Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop',
  },
  {
    id: 3,
    imageSrc: '/img/small-card-picture.png',
    imageAlt: '',
    timeLabel: 'Vor 31 Minuten',
    title: 'Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop',
  },
  {
    id: 4,
    imageSrc: '/img/small-card-picture.png',
    imageAlt: '',
    timeLabel: 'Vor 31 Minuten',
    title: 'Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop',
  },
  {
    id: 5,
    imageSrc: '/img/small-card-picture.png',
    imageAlt: '',
    timeLabel: 'Vor 31 Minuten',
    title: 'Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop',
  },
]
</script>

<template>
  <a href="#main" class="skip-link">Skip to main content</a>
  <main id="main">
    <!-- HERO -->
    <Hero />

    <!-- MAIN CONTENT AREA -->
    <section class="content-grid">
      <!-- Left Column -->
      <section class="main-articles">
        <template v-for="item in mainArticles" :key="item.id">
          <ArticleWithImage
            v-if="!item.dark"
            v-bind="item"
          />

          <ArticleDark
            v-else
            v-bind="item"
          />
        </template>
      </section>

      <!-- Right Column -->
      <div class="right-rail">
        <Schlagzeilen
          :items="schlagzeilenItems"
        />
        <SmallTeasersList
          :items="smallTeasers"
        />
      </div>
    </section>
    <!-- Footer -->
    <Footer />
  </main>
</template>
