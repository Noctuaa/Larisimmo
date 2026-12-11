<script setup lang="ts">
import type { Property } from '@/schemas/property';

const { photos, index } = defineProps<{
  photos: Property['photos'];
  index: number;
}>();

const emit = defineEmits<{
  select: [i: number];
}>();

</script>

<template>
  <!-- À placer dans un parent avec la classe « group » : survol et styles lightbox (data-lightbox) en dépendent -->
  <!-- Dans la page, la barre est cachée jusqu'au survol (appareils qui savent survoler), et visible au clavier -->
  <ul role="list" class="pointer-events-none absolute inset-x-0 bottom-0 hidden overflow-x-auto rounded-b-2xl bg-white/30 backdrop-blur md:flex
      transition-opacity duration-300 ease-out [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-has-focus-visible:opacity-100
      group-data-lightbox:static group-data-lightbox:mt-3 group-data-lightbox:justify-center group-data-lightbox:gap-2
      group-data-lightbox:rounded-none group-data-lightbox:bg-transparent group-data-lightbox:opacity-100 group-data-lightbox:backdrop-blur-none">
    <li v-for="(photo, i) in photos" :key="photo.compacte" class="pointer-events-auto flex-none">
      <button type="button" :aria-label="`Voir la photo ${i + 1}`" :aria-current="i === index ? 'true' : undefined"
        class="block overflow-hidden rounded-lg border-2 transition"
        :class="i === index ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'"
        @click="emit('select', i)">
        <img :src="photo.compacte" alt="" loading="lazy" class="aspect-4/3 w-20 object-cover" />
      </button>
    </li>
  </ul>
</template>