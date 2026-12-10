<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import type { Property } from '@/schemas/property';

// fullscreen : le carrousel est affiché dans la lightbox (plus de clic pour ouvrir, photo entière)
const {
   photos,
   title,
   fullscreen = false,
} = defineProps<{
   photos: Property['photos'];
   title: string;
   fullscreen?: boolean;
}>();

const track = ref<HTMLUListElement | null>(null);
const index = ref(0);

// Quand le carrousel change d'endroit (Teleport), le navigateur remet sa bande à zéro :
// on la replace sur la photo courante, sans animation. « post » = après le déplacement dans le DOM.
watch(
   () => fullscreen,
   () => {
      track.value?.scrollTo({ left: track.value.offsetWidth * index.value, behavior: 'instant' });
   },
   { flush: 'post' },
);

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
   <div class="group relative" :data-lightbox="fullscreen || undefined">

      <div class="relative">
         <button v-if="hasMultiplePhotos" type="button" aria-label="Photo précédente" class="gallery-arrow left-3"
            @click="prev">
            <ChevronLeft />
         </button>
         <button v-if="hasMultiplePhotos" type="button" aria-label="Photo suivante" class="gallery-arrow right-3"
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
                     group-data-lightbox:aspect-auto group-data-lightbox:h-[min(65dvh,46rem)] group-data-lightbox:w-auto
                     group-data-lightbox:max-w-full group-data-lightbox:mx-auto group-data-lightbox:object-contain group-data-lightbox:rounded-2xl" />
               </component>
            </li>
         </ul>
      </div>



      <!-- Gallery de toute les photos -->
      <ul v-if="hasMultiplePhotos" role="list" class="gallery-thumbs pointer-events-none absolute inset-x-0 bottom-0 hidden overflow-x-auto rounded-b-2xl bg-white/30 backdrop-blur md:flex 
      group-data-lightbox:static group-data-lightbox:mt-3 group-data-lightbox:justify-center group-data-lightbox:gap-2 group-data-lightbox:rounded-none group-data-lightbox:bg-transparent 
      group-data-lightbox:opacity-100 group-data-lightbox:backdrop-blur-none">
         <li v-for="(photo, i) in photos" :key="photo.compacte" class="pointer-events-auto flex-none">
            <button type="button" :aria-label="`Voir la photo ${i + 1}`"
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
