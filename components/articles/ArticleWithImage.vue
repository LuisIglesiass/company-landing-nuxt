<script setup>
const {
  imageSrc,
  imageAlt,
  datetime,
  dateLabel,
  tag,
  title,
  body,
  linkHref,
  linkLabel,
} = defineProps({
  imageSrc: { type: String, required: true },
  imageAlt: { type: String, default: '' },
  datetime: { type: String, required: true },
  dateLabel: { type: String, required: true },
  tag: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  linkHref: { type: String, default: '#' },
  linkLabel: { type: String, default: 'Link-17-17-medium' },
})
</script>

<template>
  <article class="article">
    <figure>
      <img :src="imageSrc" :alt="imageAlt" class="rounded">
    </figure>

    <header>
      <div class="article-info">
        <p><time :datetime="datetime">{{ dateLabel }}</time></p>
        <span>#{{ tag }}</span>
      </div>
      <h3>{{ title }}</h3>
    </header>

    <p>{{ body }}</p>

    <p>
      <a :href="linkHref" class="link link-arrow">
        {{ linkLabel }}
      </a>
    </p>
  </article>
</template>
