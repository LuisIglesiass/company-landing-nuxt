<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface SchlagzeilenItem {
  id: number
  meta: string
  title: string
  body: string
  open: boolean
}

const props = defineProps({
  title: { type: String, default: 'Schlagzeilen' },
  linkHref: { type: String, default: '#' },
  linkLabel: { type: String, default: 'Link-17-17-medium' },
  items: {
    type: Array as () => SchlagzeilenItem[],
    default: () => [],
  },
})

const root = ref<HTMLElement | null>(null)

// Keep all listeners to clean them on unmount
const listeners: Array<{ el: HTMLElement, handler: (e: Event) => void }> = []

const TRANSITION = 'height 0.25s ease, opacity 0.2s ease, transform 0.2s ease'

function setBodyInstantState(body: HTMLElement, isOpen: boolean) {
  body.style.overflow = 'hidden'
  body.style.height = isOpen ? 'auto' : '0px'
  body.style.opacity = isOpen ? '1' : '0'
  body.style.transform = isOpen ? 'translateY(0)' : 'translateY(-4px)'
}

function animateOpen(details: HTMLDetailsElement, body: HTMLElement) {
  details.open = true

  // Start from collapsed state
  body.style.overflow = 'hidden'
  body.style.height = '0px'
  body.style.opacity = '0'
  body.style.transform = 'translateY(-4px)'

  // Force layout
  void body.offsetHeight

  const targetHeight = body.scrollHeight

  body.style.transition = TRANSITION
  body.style.height = `${targetHeight}px`
  body.style.opacity = '1'
  body.style.transform = 'translateY(0)'

  const onEnd = () => {
    body.style.height = 'auto'
    body.style.transition = ''
    body.removeEventListener('transitionend', onEnd)
  }

  body.addEventListener('transitionend', onEnd)
}

function animateClose(details: HTMLDetailsElement, body: HTMLElement) {
  body.style.overflow = 'hidden'
  const startHeight = body.scrollHeight

  body.style.height = `${startHeight}px`
  body.style.opacity = '1'
  body.style.transform = 'translateY(0)'

  // Force layout
  void body.offsetHeight

  body.style.transition = TRANSITION
  body.style.height = '0px'
  body.style.opacity = '0'
  body.style.transform = 'translateY(-4px)'

  const onEnd = () => {
    details.open = false
    body.style.transition = ''
    body.removeEventListener('transitionend', onEnd)
  }

  body.addEventListener('transitionend', onEnd)
}

function toggleDetails(details: HTMLDetailsElement, body: HTMLElement) {
  if (details.open)
    animateClose(details, body)
  else
    animateOpen(details, body)
}

onMounted(() => {
  const container = root.value
  if (!container)
    return

  const detailElements = container.querySelectorAll<HTMLDetailsElement>('details')

  detailElements.forEach((details) => {
    const summary = details.querySelector<HTMLElement>('summary')
    const body = details.querySelector<HTMLElement>('.headline-body')

    if (!summary || !body)
      return

    // Set initial visual state (no animation)
    setBodyInstantState(body, details.open)

    const clickHandler = (event: Event) => {
      event.preventDefault()
      toggleDetails(details, body)
    }

    // Click on summary OR body toggles the panel
    summary.addEventListener('click', clickHandler)
    body.addEventListener('click', clickHandler)

    listeners.push({ el: summary, handler: clickHandler })
    listeners.push({ el: body, handler: clickHandler })
  })
})

onUnmounted(() => {
  listeners.forEach(({ el, handler }) => {
    el.removeEventListener('click', handler)
  })
})
</script>

<template>
  <aside
    ref="root"
    class="schlagzeilen"
    aria-labelledby="schlagzeilen-heading"
  >
    <header>
      <h2 id="schlagzeilen-heading">
        {{ props.title }}
      </h2>
      <a :href="props.linkHref" class="link link-arrow">
        {{ props.linkLabel }}
      </a>
    </header>

    <ul role="list" class="schlagzeilen-list">
      <li v-for="item in props.items" :key="item.id">
        <article class="headline-card">
          <details :open="item.open">
            <summary>
              <p class="headline-meta">
                {{ item.meta }}
              </p>
              <h4>{{ item.title }}</h4>
            </summary>
            <div class="headline-body">
              <p>{{ item.body }}</p>
            </div>
          </details>
        </article>
      </li>
    </ul>
  </aside>
</template>
