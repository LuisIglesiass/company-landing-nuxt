<script setup>
const props = defineProps({
  datetime: { type: String, required: true },
  dateLabel: { type: String, required: true },
  tag: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  linkHref: { type: String, default: '#' },
  linkLabel: { type: String, default: 'Zum Artikel' },
  author: { type: String, required: true },
  imageAlt: { type: String, default: '' },
})
</script>

<template>
  <article class="dark-article rounded">
    <header>
      <div class="article-info">
        <p>
          <time :datetime="props.datetime">
            {{ props.dateLabel }}
          </time>
        </p>
        <span>#{{ props.tag }}</span>
      </div>

      <h3>{{ props.title }}</h3>
    </header>

    <p>{{ props.body }}</p>

    <div class="article-info">
      <a :href="props.linkHref" class="link link-arrow">
        {{ props.linkLabel }}
      </a>
      <span>Autor: <span rel="author">{{ props.author }}</span></span>
    </div>
  </article>
</template>
