<script setup>
/** Foto stok dari static/photos. n = '01'..'11'. Rasio asli dipakai untuk width/height (cegah CLS). */
import { computed } from 'vue';
import { asset } from '../utils/paths.js';

const SIZES = { '02': [1280, 853], '07': [1280, 960], '10': [853, 1280] };
const props = defineProps({
	n: { type: String, required: true },
	alt: { type: String, required: true },
	sizes: { type: String, default: '(min-width: 1024px) 40vw, 90vw' },
	eager: { type: Boolean, default: false },
	ratio: { type: String, default: undefined }
});
const dim = computed(() => SIZES[props.n] ?? [1280, 853]);
const base = computed(() => asset(`/photos/foto-${props.n}`));
</script>

<template>
	<img
		class="photo block size-full object-cover"
		:src="`${base}.webp`"
		:srcset="`${base}-800.webp 800w, ${base}.webp ${dim[0]}w`"
		:sizes="sizes"
		:width="dim[0]"
		:height="dim[1]"
		:alt="alt"
		:loading="eager ? 'eager' : 'lazy'"
		:fetchpriority="eager ? 'high' : undefined"
		decoding="async"
		:style="ratio ? { aspectRatio: ratio } : undefined"
	/>
</template>
