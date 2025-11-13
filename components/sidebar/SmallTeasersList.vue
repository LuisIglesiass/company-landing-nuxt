<script setup>
const {
  items,
} = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="small-teasers">
    <ul role="list">
      <li v-for="item in items" :key="item.id">
        <article>
          <img :src="item.imageSrc" :alt="item.imageAlt">
          <div>
            <p>
              <time :datetime="item.datetime">
                {{ item.timeLabel }}
              </time>
            </p>
            <h5>{{ item.title }}</h5>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>
