<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const hero = ref(null)
let gsapCtx = null

onMounted(async () => {
  // User preference for reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return

  const { default: gsap } = await import('gsap')

  if (!hero.value)
    return

  // Scope all GSAP selectors/animations to this hero section
  gsapCtx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
        duration: 0.7,
      },
    })

    tl.from(hero.value, {
      opacity: 0,
      y: 30,
      duration: 0.6,
    })
      .from(
        '.hero .article-info',
        { y: -20, opacity: 0 },
        '-=0.3',
      )
      .from(
        '.hero h1',
        { y: 20, opacity: 0 },
        '-=0.4',
      )
      .from(
        '.hero .btn',
        {
          y: 10,
          opacity: 0,
          clearProps: 'transform', // allow CSS :hover transform to work
        },
        '-=0.4',
      )
      .from(
        '.hero-footer',
        { y: 20, opacity: 0 },
        '-=0.3',
      )

    gsap.to('.hero-footer img', {
      y: -4,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }, hero.value)
})

onUnmounted(() => {
  if (gsapCtx)
    gsapCtx.revert()
})
</script>

<template>
  <section ref="hero" class="hero">
    <article class="hero-content">
      <header>
        <div class="article-info">
          <p>
            <time datetime="2025-06-21">
              15/15 21.06.2025
            </time>
          </p>
          <span>#Technologie</span>
        </div>

        <h1 id="hero-title">
          Cybertruck-Fiasko: Elon Musk kauft seine Autos selbst
        </h1>
      </header>

      <button type="button" class="btn">
        Link-medium
      </button>
    </article>

    <footer aria-label="Author" class="hero-footer">
      <img src="/img/profile-pic1.png" alt="Esma Sakalli">
      <div class="author-info">
        <h3>
          Medium 15/18 Autor:<br>
        </h3>
        <span rel="author">Esma Sakalli</span>
      </div>
    </footer>
  </section>
</template>
