<script setup lang="ts">
import { ref } from 'vue';
import { X } from '@lucide/vue';
import PhotoCarousel from '@/components/ui/carousel/PhotoCarousel.vue';
import type { Property } from '@/schemas/property';

const { photos, title } = defineProps<{
  photos: Property['photos'];
  title: string;
}>();

// Vrai quand la lightbox (le <dialog>) est ouverte. L'ouverture se fait en HTML (command="show-modal"),
// ici on ne fait qu'écouter l'état pour déplacer le carrousel.
const open = ref(false);
</script>

<template>
  <!-- Un seul carrousel : dans la page quand le dialog est fermé, téléporté dans le dialog quand il est ouvert -->
  <div class="max-md:-mx-(--container-padding)">
    <Teleport defer to="#lightbox-body" :disabled="!open">
      <PhotoCarousel :photos="photos" :title="title" :fullscreen="open" />
    </Teleport>
  </div>

  <dialog closedby="any" id="lightbox"
    class="m-auto w-full max-w-6xl bg-transparent p-0 text-white backdrop:bg-black/90"
    @toggle="open = ($event as ToggleEvent).newState === 'open'" @close="open = false">
    <div id="lightbox-body" class="w-full max-w-6xl px-4"></div>
    <button type="button" commandfor="lightbox" command="close" aria-label="Fermer"
      class="fixed top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-white">
      <X />
    </button>
  </dialog>
</template>
