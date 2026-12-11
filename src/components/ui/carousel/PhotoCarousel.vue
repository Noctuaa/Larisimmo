<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import type { Property } from '@/schemas/property';
import PhotoCarouselThumbs from '@/components/ui/carousel/PhotoCarouselThumbs.vue';

// fullscreen : le carrousel est affiché dans la lightbox (plus de clic pour ouvrir, photo entière)
const { photos, title, fullscreen = false } = defineProps<{
   photos: Property['photos'];
   title: string;
   fullscreen?: boolean;
}>();

const track = ref<HTMLUListElement | null>(null);
const index = ref(0);

// Le parent (PropertyGallery) déplace le carrousel avec Teleport : le navigateur remet alors sa bande à zéro.
// On la replace sur la photo courante, sans animation. « post » = après le déplacement dans le DOM.
watch(() => fullscreen, () => {
   track.value?.scrollTo({ left: track.value.offsetWidth * index.value, behavior: 'instant' });
}, { flush: 'post' },
);

const goTo = (i: number) => {
   track.value?.scrollTo({ left: track.value!.offsetWidth * i, behavior: 'smooth', });
};

const next = () => goTo((index.value + 1) % photos.length);
const prev = () => goTo((index.value - 1 + photos.length) % photos.length);

const onScroll = () => {
   if (track.value) index.value = Math.round(track.value.scrollLeft / track.value.clientWidth);
};

const hasMultiplePhotos = computed(() => photos.length > 1);
</script>

<template>
   <div class="group relative" :data-lightbox="fullscreen || undefined">
      <div class="relative">
         <button v-if="hasMultiplePhotos" type="button" aria-label="Photo précédente" class="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full
            bg-white/90 text-gray-700 shadow hover:bg-white [@media(hover:none)]:hidden"
            @click="prev">
            <ChevronLeft />
         </button>
         <button v-if="hasMultiplePhotos" type="button" aria-label="Photo suivante" class="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full
            bg-white/90 text-gray-700 shadow hover:bg-white [@media(hover:none)]:hidden"
            @click="next">
            <ChevronRight />
         </button>

         <p v-if="hasMultiplePhotos" aria-hidden="true" class="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white md:top-3 md:bottom-auto
            group-data-lightbox:right-auto group-data-lightbox:left-1/2 group-data-lightbox:-translate-x-1/2">
            {{ index + 1 }} / {{ photos.length }}
         </p>

         <ul ref="track" role="list" tabindex="0" :aria-label="`Photos de ${title}`"
            class="flex snap-x snap-mandatory overflow-x-auto scrollbar-none max-md:rounded-none md:rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            @scroll="onScroll">
            <li v-for="(photo, i) in photos" :key="photo.grande" class="w-full flex-none snap-center snap-always">
               <!-- Dans la page : un bouton qui ouvre la lightbox. Dans la lightbox : un simple <div>. -->
               <component :is="fullscreen ? 'div' : 'button'"
                  v-bind="fullscreen ? {} : { type: 'button', command: 'show-modal', commandfor: 'lightbox' }"
                  class="block w-full max-md:pointer-events-none">
                  <img :src="photo.grande" :alt="`Photo ${i + 1} de ${title}`"
                     :fetchpriority="i === 0 ? 'high' : 'auto'" :loading="i === 0 ? 'eager' : 'lazy'"
                     class="aspect-4/3 w-full object-cover md:aspect-video
                     group-data-lightbox:aspect-auto group-data-lightbox:h-[min(65dvh,46rem,60vw)] group-data-lightbox:w-auto
                     group-data-lightbox:max-w-full group-data-lightbox:mx-auto group-data-lightbox:object-contain group-data-lightbox:rounded-2xl" />
               </component>
            </li>
         </ul>
      </div>
      <PhotoCarouselThumbs v-if="hasMultiplePhotos" :photos="photos" :index="index" @select="goTo" />
   </div>
</template>
