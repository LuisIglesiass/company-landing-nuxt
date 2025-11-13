<script setup>
const {
  title,
  linkHref,
  linkLabel,
  items,
} = defineProps({
  title: { type: String, default: 'Schlagzeilen' },
  linkHref: { type: String, default: '#' },
  linkLabel: { type: String, default: 'Link-17-17-medium' },
  items: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <aside class="schlagzeilen" aria-labelledby="schlagzeilen-heading">
    <header>
      <h2 id="schlagzeilen-heading">
        {{ title }}
      </h2>
      <a :href="linkHref" class="link link-arrow">{{ linkLabel }}</a>
    </header>

    <ul role="list" class="schlagzeilen-list">
      <li v-for="item in items" :key="item.id">
        <article class="headline-card">
          <details>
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
