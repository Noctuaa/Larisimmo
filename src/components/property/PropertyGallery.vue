<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { ChevronLeft, ChevronRight } from '@lucide/vue';
  import type { Property } from '@/schemas/property';

  const { photos, title } = defineProps<{
    photos: Property['photos'];
    title: string;
  }>();

  const track = ref<HTMLUListElement | null>(null);
  const index = ref(0);

  const goTo = (i: number) => {
    track.value?.scrollTo({
      left: track.value!.offsetWidth * i,
      behavior: 'smooth',
    });
  };

  const next = () => goTo((index.value + 1) % photos.length);
  const prev = () => goTo((index.value - 1 + photos.length) % photos.length);

  const onScroll = () => {
    if (track.value) index.value = Math.round(track.value.scrollLeft / track.value.clientWidth);
  };

  const hasMultiplePhotos = computed(() => photos.length > 1);
</script>

<template>
  <div class="group relative max-md:-mx-(--container-padding)">
    <p
      v-if="hasMultiplePhotos"
      aria-hidden="true"
      class="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white md:top-3 md:bottom-auto">
      {{ index + 1 }} / {{ photos.length }}
    </p>

    <button v-if="hasMultiplePhotos" type="button" aria-label="Photo précédente" class="gallery-arrow left-3" @click="prev">
      <ChevronLeft />
    </button>

    <ul
      ref="track"
      role="list"
      tabindex="0"
      :aria-label="`Photos de ${title}`"
      class="flex snap-x snap-mandatory overflow-x-auto scrollbar-none max-md:rounded-none md:rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      @scroll="onScroll">
      <li v-for="(photo, i) in photos" :key="photo.grande" class="w-full flex-none snap-center snap-always">
        <img
          :src="photo.grande"
          :alt="`Photo ${i + 1} de ${title}`"
          :fetchpriority="i === 0 ? 'high' : 'auto'"
          :loading="i === 0 ? 'eager' : 'lazy'"
          class="aspect-4/3 w-full object-cover md:aspect-video" />
      </li>
    </ul>

    <button v-if="hasMultiplePhotos" type="button" aria-label="Photo suivante" class="gallery-arrow right-3" @click="next">
      <ChevronRight />
    </button>

    <ul
      v-if="hasMultiplePhotos"
      role="list"
      class="gallery-thumbs pointer-events-none absolute inset-x-0 bottom-0 hidden overflow-x-auto rounded-b-2xl bg-white/30 backdrop-blur md:flex">
      <li v-for="(photo, i) in photos" :key="photo.compacte" class="pointer-events-auto flex-none">
        <button
          type="button"
          :aria-label="`Voir la photo ${i + 1}`"
          :aria-current="i === index ? 'true' : undefined"
          class="block overflow-hidden rounded-lg border-2 transition"
          :class="i === index ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'"
          @click="goTo(i)">
          <img :src="photo.compacte" alt="" loading="lazy" class="aspect-4/3 w-20 object-cover" />
        </button>
      </li>
    </ul>
  </div>
</template>
