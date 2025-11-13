<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

import ArticleDark from '@/components/articles/ArticleDark.vue'
import ArticleWithImage from '@/components/articles/ArticleWithImage.vue'
import Hero from '@/components/home/Hero.vue'
import Footer from '@/components/layout/Footer.vue'
import Schlagzeilen from '@/components/sidebar/Schlagzeilen.vue'
import SmallTeasersList from '@/components/sidebar/SmallTeasersList.vue'

useHead({ title: 'Company Landing' })

// --- Types ---
interface MainArticle {
  id: number
  imageSrc?: string
  imageAlt?: string
  datetime: string
  dateLabel: string
  tag: string
  title: string
  body: string
  linkHref: string
  linkLabel: string
  dark?: boolean
  author?: string
}

interface SchlagzeilenItem {
  id: number
  meta: string
  title: string
  body: string
  open: boolean
}

interface SmallTeaser {
  id: number
  imageSrc: string
  imageAlt: string
  timeLabel: string
  title: string
}

// --- Data ---
const mainArticles: MainArticle[] = [
  {
    id: 1,
    imageSrc: '/img/article-pic1.png',
    imageAlt: 'Article lead image',
    datetime: '2025-06-21',
    dateLabel: '15/15 21.06.2025',
    tag: 'Technologie',
    title:
      '26/35 SemiBold HKCM-Wochenvorschau: Zentrale Wirtschaftsdaten aus Deutschland, Eurozone und Übersee im Fokus',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    linkHref: '#',
    linkLabel: 'Link-17-17-medium',
  },
  {
    id: 2,
    dark: true,
    datetime: '2025-06-21',
    dateLabel: '15/15 21.06.2025',
    tag: 'Technologie',
    title:
      '26/35 SemiBold Keine Gefahr für Taiwan? Trump kündigt Handels-abkommen mit China an',
    body:
      'Donald Trump spielt das Risiko einer chinesischen Invasion Taiwans herunter und verspricht stattdessen ein „starkes Handelsabkommen“ mit Peking.',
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
    title: '26/35 SemiBold HKCM-Wochenvorschau: Zentrale Wirtschaftsdaten aus Deutschland, Eurozone und Übersee im Fokus',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    linkHref: '#',
    linkLabel: 'Link-17-17-medium',
  },
]

const schlagzeilenItems: SchlagzeilenItem[] = [
  {
    id: 1,
    meta: '14/35 Regular 21.06.2025',
    title:
      '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 2,
    meta: '14/35 Regular 21.06.2025',
    title:
      '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 3,
    meta: '14/35 Regular 21.06.2025',
    title:
      '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
  {
    id: 4,
    meta: '14/35 Regular 21.06.2025',
    title:
      '18/28 SemiBold Europas Starlink: Airbus, Thales und Leonardo schmieden Weltraum',
    body:
      'In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, Inflations- und Konjunkturdaten aus den wichtigsten Volkswirtschaften im Fokus. Nachdem am gestrigen Montag bereits wichtige chinesische BIP-Zahlen veröffentlicht wurden, folgen in den kommenden Tagen kanadische Verbraucherpreise, deutsche Einkaufsmanagerindizes und US-Inflationsdaten.',
    open: true,
  },
]

const smallTeasers: SmallTeaser[] = [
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

// Keep GSAP context to clean up scroll triggers on unmount
let gsapCtx: any = null

onMounted(async () => {
  // Respect user motion preferences
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return

  const { default: gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  gsapCtx = gsap.context(() => {
    // Fade + slide in whole grid
    gsap.from('.content-grid', {
      y: 60,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.content-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })

    // Stagger cards on the left
    gsap.from('.main-articles > *', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.content-grid',
        start: 'top 80%',
      },
    })

    // Stagger blocks on the right
    gsap.from('.right-rail > *', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.content-grid',
        start: 'top 80%',
      },
    })
  })
})

onUnmounted(() => {
  if (gsapCtx)
    gsapCtx.revert()
})
</script>

<template>
  <a href="#main" class="skip-link">Skip to main content</a>

  <main id="main">
    <Hero />

    <section class="content-grid">
      <!-- Left column: main articles -->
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

      <!-- Right column: sidebar -->
      <div class="right-rail">
        <Schlagzeilen :items="schlagzeilenItems" />
        <SmallTeasersList :items="smallTeasers" />
      </div>
    </section>

    <Footer />
  </main>
</template>
